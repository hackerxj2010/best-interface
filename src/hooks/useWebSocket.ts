import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { ServerMessage } from "../types";

export type ConnectionStatus =
	| "disconnected"
	| "connecting"
	| "connected"
	| "error";

export interface WebSocketAPI {
	status: ConnectionStatus;
	sessionReady: boolean;
	sendMessage: (content: string, requestId?: string) => boolean;
	abort: () => void;
	reconnect: () => void;
}

interface UseWebSocketOptions {
	sessionId: string;
	onMessage?: (msg: ServerMessage) => void;
	onStatusChange?: (status: ConnectionStatus) => void;
}

export function useWebSocket({
	sessionId,
	onMessage,
	onStatusChange,
}: UseWebSocketOptions) {
	const wsRef = useRef<WebSocket | null>(null);
	const reconnectTimer = useRef<ReturnType<typeof setTimeout>>();
	const onMessageRef = useRef(onMessage);
	onMessageRef.current = onMessage;
	const [status, setStatus] = useState<ConnectionStatus>("disconnected");
	const [sessionReady, setSessionReady] = useState(false);

	const updateStatus = useCallback(
		(s: ConnectionStatus) => {
			setStatus(s);
			onStatusChange?.(s);
		},
		[onStatusChange],
	);

	const connect = useCallback(() => {
		if (wsRef.current?.readyState === WebSocket.OPEN) return;

		updateStatus("connecting");

		// Connect through the Vite dev server proxy (same-origin, avoids CORS/cross-origin issues)
		const protocol = window.location.protocol === "https:" ? "wss:" : "ws:";
		const wsUrl = `${protocol}//${window.location.host}/ws`;

		try {
			const ws = new WebSocket(wsUrl);

			ws.onopen = () => {
				updateStatus("connected");
				// Subscribe to the session
				ws.send(
					JSON.stringify({
						type: "subscribe_session",
						sessionId,
					}),
				);
				// Get status
				ws.send(
					JSON.stringify({
						type: "get_status",
						sessionId,
					}),
				);
			};

			ws.onmessage = (event) => {
				try {
					const data = JSON.parse(event.data) as ServerMessage;
					if (data.type === "session_init") {
						setSessionReady(true);
					}
					if (data.type === "status") {
						setSessionReady(true);
					}
					onMessageRef.current?.(data);
				} catch {
					/* ignore malformed */
				}
			};

			ws.onclose = () => {
				updateStatus("disconnected");
				wsRef.current = null;
				// Auto-reconnect after 2s
				reconnectTimer.current = setTimeout(() => {
					connect();
				}, 2000);
			};

			ws.onerror = () => {
				updateStatus("error");
				ws.close();
			};

			wsRef.current = ws;
		} catch {
			updateStatus("error");
			// Retry
			reconnectTimer.current = setTimeout(() => {
				connect();
			}, 3000);
		}
	}, [sessionId, updateStatus]);

	useEffect(() => {
		connect();
		return () => {
			if (reconnectTimer.current) clearTimeout(reconnectTimer.current);
			wsRef.current?.close();
			wsRef.current = null;
		};
	}, [connect]);

	const sendMessage = useCallback(
		(content: string, requestId?: string) => {
			if (wsRef.current?.readyState === WebSocket.OPEN) {
				wsRef.current.send(
					JSON.stringify({
						type: "user_message",
						sessionId,
						content,
						requestId: requestId || crypto.randomUUID(),
					}),
				);
				return true;
			}
			return false;
		},
		[sessionId],
	);

	const abort = useCallback(() => {
		if (wsRef.current?.readyState === WebSocket.OPEN) {
			wsRef.current.send(
				JSON.stringify({
					type: "abort",
					sessionId,
				}),
			);
		}
	}, [sessionId]);

	// Bug 1 fix: stabilize the returned object reference with useMemo
	// so consumers can safely include it in dependency arrays
	const api = useMemo<WebSocketAPI>(
		() => ({ status, sessionReady, sendMessage, abort, reconnect: connect }),
		[status, sessionReady, sendMessage, abort, connect],
	);

	return api;
}
