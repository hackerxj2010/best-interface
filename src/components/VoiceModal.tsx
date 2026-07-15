import { Mic, PhoneOff } from "lucide-react";
import React, { useState, useRef } from "react";
import { useI18n } from "../i18n";
import type { ToastItem } from "../types";
import { Button } from "./Button";

interface Props {
	onClose: () => void;
	pushToast: (m: string, t?: ToastItem["tone"]) => void;
	onSend: (text: string) => void;
}

export function VoiceModal({ onClose, pushToast, onSend }: Props) {
	const [listening, setListening] = useState(false);
	const [transcript, setTranscript] = useState("");
	const recRef = useRef<any>(null);
	const { t } = useI18n();

	const start = () => {
		const w = window as any;
		const SR = w.SpeechRecognition || w.webkitSpeechRecognition;
		if (!SR) {
			pushToast(
				t["toast.noVoice"],
				"error",
			);
			return;
		}
		try {
			const rec = new SR();
			rec.lang = "fr-FR";
			rec.continuous = false;
			rec.interimResults = true;
			rec.onresult = (ev: any) => {
				let t = "";
				for (let i = 0; i < ev.results.length; i++)
					t += ev.results[i][0].transcript;
				setTranscript(t);
			};
			rec.onerror = () => {
				setListening(false);
				pushToast(				t["toast.voiceError"], "error");
			};
			rec.onend = () => setListening(false);
			recRef.current = rec;
			rec.start();
			setListening(true);
		} catch {
			pushToast(
				t["toast.noVoice"],
				"error",
			);
		}
	};

	const stop = () => {
		recRef.current?.stop();
		setListening(false);
	};

	const submit = () => {
		if (transcript.trim()) {
			onSend(transcript.trim());
			onClose();
		}
	};

	return (
		<div
			className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 animate-fade-in"
			onMouseDown={(e) => {
				if (e.target === e.currentTarget) onClose();
			}}
		>
			<div className="rounded-xl border border-(--border) p-6 w-full max-w-xs flex flex-col items-center bg-(--bg-elevated) animate-slide-up shadow-2xl">
				<div className="text-xs mb-4 font-semibold text-(--text-secondary)">						{t["voice.title"]}
				</div>

				<div className="flex items-end gap-1 h-12 mb-4">
					{Array.from({ length: 9 }).map((_, i) => (
						<span
							key={i}
							className="w-1 rounded-full transition-all duration-200 bg-(--accent)"
							style={{
								height: listening ? `${16 + (i % 4) * 8}px` : "6px",
								animation: listening
									? `wave ${0.6 + (i % 3) * 0.15}s ease-in-out infinite`
									: "none",
							}}
						/>
					))}
				</div>

				<p className="text-xs text-center mb-4 min-h-[2em] font-medium text-(--text-primary)">
					{transcript ||
						(listening
							? t["voice.start"]
							: t["voice.description"])}
				</p>

				<div className="flex items-center gap-2">
					<Button
						variant="primary"
						size="sm"
						onClick={listening ? stop : start}
						className="w-10 h-10 p-0 rounded-full"
						style={{ background: listening ? "var(--danger)" : undefined }}
					>
						<Mic size={18} />
					</Button>
					<Button
						variant="secondary"
						size="sm"
						onClick={onClose}
						className="w-10 h-10 p-0 rounded-full"
					>
						<PhoneOff size={16} />
					</Button>
				</div>

				{transcript.trim() && !listening && (
					<Button variant="primary" size="sm" onClick={submit} className="mt-4">
						{t["chat.send"]}
					</Button>
				)}
			</div>
		</div>
	);
}
