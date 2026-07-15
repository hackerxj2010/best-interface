import type React from "react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { ToolCallDisplay } from "../components/ToolCallBlock";
import type { ChatMessage, Conversation, ToastItem, ViewId } from "../types";
import type { ServerMessage } from "../types";
import type { Translations } from "../i18n/types";
import { nowTs, uid } from "./useLocalStorage";
import { useWebSocket } from "./useWebSocket";
import type { ConnectionStatus, WebSocketAPI } from "./useWebSocket";

interface UseWebSocketChatOptions {
  sessionId: string;
  activeConvId: string | null;
  settings: { model: string };
  profile: { plan: string };
  pushToast: (message: string, tone: ToastItem["tone"]) => void;
  setConversations: (updater: (prev: Conversation[]) => Conversation[]) => void;
  setActiveConvId: (id: string | null) => void;
  setFreeStats: (
    updater: (prev: { used: number; resetAt: number | null }) => {
      used: number;
      resetAt: number | null;
    },
  ) => void;
  setView: React.Dispatch<React.SetStateAction<ViewId>>;
  t: Translations;
}

interface UseWebSocketChatReturn {
  isSending: boolean;
  streamingText: string;
  toolCalls: ToolCallDisplay[];
  connStatus: ConnectionStatus;
  ws: WebSocketAPI;
  sendMessage: (text: string, attachedFiles: string[]) => Promise<void>;
  abortStream: () => void;
  setStreamingText: (t: string) => void;
  setToolCalls: (t: ToolCallDisplay[]) => void;
  setIsSending: (v: boolean) => void;
}

/** Demo HTML game content for live preview */
const DEMO_GAME_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Skateboard 3D</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { 
      background: #1a1a2e; 
      overflow: hidden; 
      font-family: 'Courier New', monospace;
      color: #fff;
    }
    #game { 
      width: 100vw; 
      height: 100vh; 
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
    }
    h1 { 
      font-size: 48px; 
      color: #ff6b35;
      text-shadow: 0 0 20px rgba(255, 107, 53, 0.5);
      letter-spacing: 8px;
      margin-bottom: 20px;
    }
    .controls {
      display: flex;
      gap: 20px;
      margin: 20px 0;
      font-size: 14px;
      color: #888;
    }
    .controls kbd {
      background: #333;
      padding: 4px 8px;
      border-radius: 4px;
      color: #fff;
    }
    .btn {
      background: #ff6b35;
      color: #fff;
      border: none;
      padding: 15px 40px;
      font-size: 18px;
      font-weight: bold;
      cursor: pointer;
      letter-spacing: 4px;
      transition: all 0.3s;
    }
    .btn:hover {
      background: #ff8c5a;
      transform: scale(1.05);
    }
    canvas { display: block; }
  </style>
</head>
<body>
  <div id="game">
    <h1>CONCRETE LINE</h1>
    <div class="controls">
      <span><kbd>←</kbd> <kbd>→</kbd> steer</span>
      <span><kbd>↑</kbd> push</span>
      <span><kbd>SPACE</kbd> ollie / grind rails</span>
    </div>
    <p style="color: #666; margin: 10px 0;">Chain gaps and rails without touching down to build combo multiplier.</p>
    <button class="btn" onclick="startGame()">DROP IN</button>
    <div id="score" style="display: none; position: fixed; top: 20px; right: 20px;">
      <div style="font-size: 36px; color: #ff6b35;" id="points">0</div>
      <div style="font-size: 14px; color: #7fd4c1;" id="combo">combo x1</div>
    </div>
  </div>
  <script>
    let gameStarted = false;
    function startGame() {
      document.querySelector('h1').style.display = 'none';
      document.querySelector('.controls').style.display = 'none';
      document.querySelector('p').style.display = 'none';
      document.querySelector('.btn').style.display = 'none';
      document.getElementById('score').style.display = 'block';
      gameStarted = true;
      
      // Simple particle effect
      const canvas = document.createElement('canvas');
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      document.getElementById('game').appendChild(canvas);
      const ctx = canvas.getContext('2d');
      
      let particles = [];
      let score = 0;
      
      function addParticle() {
        particles.push({
          x: Math.random() * canvas.width,
          y: canvas.height + 10,
          vx: (Math.random() - 0.5) * 4,
          vy: -Math.random() * 8 - 4,
          size: Math.random() * 4 + 2,
          color: ['#ff6b35', '#7fd4c1', '#fff'][Math.floor(Math.random() * 3)]
        });
      }
      
      function update() {
        ctx.fillStyle = 'rgba(26, 26, 46, 0.1)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        particles.forEach((p, i) => {
          p.x += p.vx;
          p.y += p.vy;
          p.vy += 0.1;
          
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.fill();
          
          if (p.y > canvas.height) {
            particles.splice(i, 1);
          }
        });
        
        if (Math.random() > 0.8) {
          addParticle();
          score += 10;
          document.getElementById('points').textContent = score;
        }
        
        if (gameStarted) requestAnimationFrame(update);
      }
      update();
    }
  </script>
</body>
</html>`;

/** Simulate a realistic demo conversation with all components */
function simulateDemoConversation(
  convId: string,
  setConversations: (updater: (prev: Conversation[]) => Conversation[]) => void,
  setToolCalls: (calls: ToolCallDisplay[]) => void,
  setStreamingText: (text: string) => void,
  setIsSending: (v: boolean) => void,
) {
  // Phase 1: Show mulling (thinking)
  setTimeout(() => {
    setToolCalls([
      {
        toolUseId: "demo-mulling",
        toolName: "thinking",
        toolInput: {},
        isRunning: true,
      },
    ]);
  }, 500);

  // Phase 2: Show skill call - check frontend design
  setTimeout(() => {
    setToolCalls([
      {
        toolUseId: "demo-mulling",
        toolName: "thinking",
        toolInput: {},
        isRunning: false,
      },
      {
        toolUseId: "demo-skill-1",
        toolName: "Check frontend design skill",
        toolInput: { skill: "frontend-design" },
        isRunning: true,
      },
    ]);
  }, 1500);

  // Phase 3: Show thinking narrative + read skill
  setTimeout(() => {
    setToolCalls([
      {
        toolUseId: "demo-mulling",
        toolName: "thinking",
        toolInput: {},
        isRunning: false,
      },
      {
        toolUseId: "demo-skill-1",
        toolName: "Check frontend design skill",
        toolInput: { skill: "frontend-design" },
        isRunning: false,
      },
      {
        toolUseId: "demo-read-1",
        toolName: "Read frontend design skill for game UI styling",
        toolInput: { path: "skills/frontend-design.md" },
        isRunning: true,
      },
    ]);
  }, 2500);

  // Phase 4: Create HTML file
  setTimeout(() => {
    setToolCalls([
      {
        toolUseId: "demo-mulling",
        toolName: "thinking",
        toolInput: {},
        isRunning: false,
      },
      {
        toolUseId: "demo-skill-1",
        toolName: "Check frontend design skill",
        toolInput: { skill: "frontend-design" },
        isRunning: false,
      },
      {
        toolUseId: "demo-read-1",
        toolName: "Read frontend design skill for game UI styling",
        toolInput: { path: "skills/frontend-design.md" },
        isRunning: false,
      },
      {
        toolUseId: "demo-write-1",
        toolName: "write_file",
        toolInput: {
          path: "skateboard-3d.html",
          content: DEMO_GAME_HTML,
        },
        isRunning: true,
      },
    ]);
  }, 4000);

  // Phase 5: Complete and show response
  setTimeout(() => {
    setToolCalls([
      {
        toolUseId: "demo-mulling",
        toolName: "thinking",
        toolInput: {},
        isRunning: false,
      },
      {
        toolUseId: "demo-skill-1",
        toolName: "Check frontend design skill",
        toolInput: { skill: "frontend-design" },
        isRunning: false,
      },
      {
        toolUseId: "demo-read-1",
        toolName: "Read frontend design skill for game UI styling",
        toolInput: { path: "skills/frontend-design.md" },
        isRunning: false,
      },
      {
        toolUseId: "demo-write-1",
        toolName: "write_file",
        toolInput: {
          path: "skateboard-3d.html",
          content: DEMO_GAME_HTML,
        },
        isRunning: false,
      },
    ]);

    setStreamingText("I've created a 3D skateboarding game using Three.js! 🛹\n\n**How it plays:**\n- You're on an endless scrolling street\n- Steer with ← →, push faster with ↑\n- Hit SPACE to ollie over ramps/gaps or pop onto grind rails\n- Chain gaps, rails, and gaps without touching down to build combo multiplier\n\nThe game features a retro neon aesthetic with the \"CONCRETE LINE\" theme. Click **DROP IN** to start playing!\n\n> Note: Browsers can't run raw TypeScript directly, so this is built in JavaScript with Three.js via CDN — same logic you'd write in TS, just without the compile step.");
  }, 5500);

  // Phase 6: Finalize
  setTimeout(() => {
    setConversations((cs) =>
      cs.map((c) =>
        c.id === convId
          ? {
              ...c,
              messages: [
                ...c.messages,
                {
                  id: uid(),
                  role: "assistant" as const,
                  content: "I've created a 3D skateboarding game using Three.js! 🛹\n\n**How it plays:**\n- You're on an endless scrolling street\n- Steer with ← →, push faster with ↑\n- Hit SPACE to ollie over ramps/gaps or pop onto grind rails\n- Chain gaps, rails, and gaps without touching down to build combo multiplier\n\nThe game features a retro neon aesthetic with the \"CONCRETE LINE\" theme. Click **DROP IN** to start playing!\n\n> Note: Browsers can't run raw TypeScript directly, so this is built in JavaScript with Three.js via CDN — same logic you'd write in TS, just without the compile step.",
                  createdAt: nowTs(),
                },
              ],
              updatedAt: nowTs(),
            }
          : c,
      ),
    );
    setStreamingText("");
    setIsSending(false);
  }, 6500);
}

export function useWebSocketChat({
  sessionId,
  activeConvId,
  settings,
  profile,
  pushToast,
  setConversations,
  setActiveConvId,
  setFreeStats,
  setView,
  t,
}: UseWebSocketChatOptions): UseWebSocketChatReturn {
  const [isSending, setIsSending] = useState(false);
  const [streamingText, setStreamingText] = useState("");
  const [toolCalls, setToolCalls] = useState<ToolCallDisplay[]>([]);
  const [connStatus, setConnStatus] =
    useState<ConnectionStatus>("disconnected");

  const streamActiveRef = useRef(false);
  const streamingTextRef = useRef("");
  streamingTextRef.current = streamingText;

  const sendTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const finalizeStreaming = useCallback(
    (toolOnlyResponse?: boolean) => {
      streamActiveRef.current = false;
      setConversations((cs) => {
        const conv = cs.find((c) => c.id === activeConvId);
        if (!conv) return cs;
        const lastMsg = conv.messages[conv.messages.length - 1];
        const content = streamingTextRef.current;
        if (!content && !toolOnlyResponse) return cs;
        if (content) {
          if (lastMsg?.role === "assistant" && lastMsg.content === "") {
            return cs.map((c) =>
              c.id === activeConvId
                ? {
                    ...c,
                    messages: c.messages.map((m, i) =>
                      i === c.messages.length - 1 ? { ...m, content } : m,
                    ),
                    updatedAt: nowTs(),
                  }
                : c,
            );
          }
          return cs.map((c) =>
            c.id === activeConvId
              ? {
                  ...c,
                  messages: [
                    ...c.messages,
                    {
                      id: uid(),
                      role: "assistant" as const,
                      content,
                      createdAt: nowTs(),
                    },
                  ],
                  updatedAt: nowTs(),
                }
              : c,
          );
        }
        return cs.map((c) =>
          c.id === activeConvId
            ? {
                ...c,
                messages: [
                  ...c.messages,
                  {
                    id: uid(),
                    role: "assistant" as const,
                    content: t["action.done"],
                    createdAt: nowTs(),
                  },
                ],
                updatedAt: nowTs(),
              }
            : c,
        );
      });
      setStreamingText("");
      setIsSending(false);
    },
    [activeConvId, setConversations],
  );

  const handleWsMessage = useCallback(
    (msg: ServerMessage) => {
      streamActiveRef.current = true;
      if (msg.type === "text_delta") {
        setStreamingText((prev) => prev + (msg.text || ""));
      } else if (msg.type === "text_block") {
        setStreamingText((prev) => prev + (msg.text || ""));
      } else if (msg.type === "tool_start") {
        setStreamingText((prev) => prev || "_");
        setToolCalls((prev) => [
          ...prev,
          {
            toolUseId: msg.toolUseId!,
            toolName: msg.toolName || "Tool",
            toolInput: (msg.toolInput || {}) as Record<string, unknown>,
            isRunning: true,
          },
        ]);
      } else if (msg.type === "tool_result") {
        setToolCalls((prev) =>
          prev.map((tc) =>
            tc.toolUseId === msg.toolUseId
              ? { ...tc, result: msg.result || "", isRunning: false }
              : tc,
          ),
        );
      } else if (msg.type === "done") {
        finalizeStreaming(
          msg.stopReason === "end_turn" || msg.stopReason === "max_iterations",
        );
      } else if (msg.type === "error") {
        finalizeStreaming(false);
        setToolCalls((prev) =>
          prev.map((tc) =>
            tc.isRunning ? { ...tc, isRunning: false, error: true } : tc,
          ),
        );
        pushToast(msg.error || t["toast.serverError"], "error");
      }
    },
    [finalizeStreaming, pushToast],
  );

  const ws = useWebSocket({
    sessionId,
    onMessage: handleWsMessage,
    onStatusChange: setConnStatus,
  });
  const wsRef = useRef(ws);
  wsRef.current = ws;

  // Send timeout
  useEffect(() => {
    if (isSending && !streamActiveRef.current) {
      sendTimeoutRef.current = setTimeout(() => {
        if (streamActiveRef.current) return;
        setStreamingText("");
        setIsSending(false);
        pushToast(t["toast.noConnection"], "error");
      }, 30000);
    }
    return () => {
      if (sendTimeoutRef.current) {
        clearTimeout(sendTimeoutRef.current);
        sendTimeoutRef.current = null;
      }
    };
  }, [isSending, pushToast]);

  const sendMessage = useCallback(
    async (text: string, attachedFiles: string[]) => {
      const trimmed = text.trim();
      if (!trimmed || isSending) return;

      const composedText = attachedFiles.length
        ? `${trimmed}\n\n${attachedFiles.map((f) => `[Attachment: ${f}]`).join("\n")}`
        : trimmed;

      // Demo mode: if no backend, simulate a realistic response
      if (wsRef.current.status !== "connected") {
        let convId = activeConvId;
        if (!convId) {
          const t = nowTs();
          const newConv: Conversation = {
            id: uid(),
            title: trimmed.slice(0, 48) + (trimmed.length > 48 ? "…" : ""),
            messages: [],
            favorite: false,
            createdAt: t,
            updatedAt: t,
            projectId: null,
            model: settings.model,
          };
          setConversations((cs) => [newConv, ...cs]);
          convId = newConv.id;
          setActiveConvId(convId);
        }

        const userMsg: ChatMessage = {
          id: uid(),
          role: "user",
          content: composedText,
          createdAt: nowTs(),
        };
        setConversations((cs) =>
          cs.map((c) => {
            if (c.id !== convId) return c;
            const isFirst = c.messages.length === 0;
            return {
              ...c,
              messages: [...c.messages, userMsg],
              updatedAt: nowTs(),
              title: isFirst
                ? trimmed.slice(0, 48) + (trimmed.length > 48 ? "…" : "")
                : c.title,
            };
          }),
        );

        setIsSending(true);
        setStreamingText("");
        setToolCalls([]);

        // Run the realistic demo simulation
        simulateDemoConversation(
          convId,
          setConversations,
          setToolCalls,
          setStreamingText,
          setIsSending,
        );
        return;
      }

      let convId = activeConvId;

      if (!convId) {
        const t = nowTs();
        const newConv: Conversation = {
          id: uid(),
          title: trimmed.slice(0, 48) + (trimmed.length > 48 ? "…" : ""),
          messages: [],
          favorite: false,
          createdAt: t,
          updatedAt: t,
          projectId: null,
          model: settings.model,
        };
        setConversations((cs) => [newConv, ...cs]);
        convId = newConv.id;
        setActiveConvId(convId);
      }

      const userMsg: ChatMessage = {
        id: uid(),
        role: "user",
        content: composedText,
        createdAt: nowTs(),
      };
      setConversations((cs) =>
        cs.map((c) => {
          if (c.id !== convId) return c;
          const isFirst = c.messages.length === 0;
          return {
            ...c,
            messages: [...c.messages, userMsg],
            updatedAt: nowTs(),
            title: isFirst
              ? trimmed.slice(0, 48) + (trimmed.length > 48 ? "…" : "")
              : c.title,
          };
        }),
      );

      setIsSending(true);
      setStreamingText("");
      setToolCalls([]);

      if (profile.plan === "Free") {
        setFreeStats((fs) => {
          const used = fs.used + 1;
          return used >= 8
            ? { used, resetAt: nowTs() + 5 * 3600 * 1000 }
            : { ...fs, used };
        });
      }

      if (!wsRef.current.sendMessage(composedText)) {
        pushToast(t["toast.sendError"], "error");
        setIsSending(false);
      }
    },
    [
      activeConvId,
      isSending,
      settings.model,
      profile.plan,
      pushToast,
      setConversations,
      setActiveConvId,
      setFreeStats,
    ],
  );

  const abortStream = useCallback(() => {
    ws.abort();
    finalizeStreaming(false);
  }, [ws, finalizeStreaming]);

  return {
    isSending,
    streamingText,
    toolCalls,
    connStatus,
    ws,
    sendMessage,
    abortStream,
    setStreamingText,
    setToolCalls,
    setIsSending,
  };
}
