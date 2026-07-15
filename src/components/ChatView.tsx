import { Pencil, Sparkle, Star, Trash2 } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useI18n } from "../i18n";
import type { Conversation } from "../types";
import { surfaceStyles } from "../design-system";
import { Button } from "./Button";
import { DispatchBlock, type DispatchData, type DispatchStep } from "./DispatchBlock";
import type { FileCardData } from "./FileCard";
import { MarkdownRenderer } from "./MarkdownRenderer";
import { MessageBubble } from "./MessageBubble";
import { ThinkingBlock, type ThinkingStep } from "./ThinkingBlock";
import { ToolCallBlock, type ToolCallDisplay } from "./ToolCallBlock";
import { LivePreviewPanel } from "./LivePreviewPanel";
import { ConsoleMessages, type ConsoleEntry } from "./ConsoleMessages";
import { ComposerBox } from "./ComposerBox";
import { Input } from "./Input";
import { ChatSkeleton } from "./Skeleton";

function extractFiles(toolCalls: ToolCallDisplay[]): FileCardData[] {
  const files: FileCardData[] = [];
  for (const tc of toolCalls) {
    const lower = tc.toolName.toLowerCase();
    if (lower.includes("write") || lower.includes("create")) {
      const input = tc.toolInput;
      const path = (input.path as string) || (input.file_path as string) || (input.filePath as string) || "";
      if (path) {
        const parts = path.split("/");
        const fileName = parts[parts.length - 1];
        const ext = fileName.split(".").pop() || "txt";
        const content = (input.content as string) || (input.file_content as string) || "";
        files.push({ fileName, fileType: ext, fileContent: content || undefined });
      }
    }
  }
  return files;
}

function toolCallsToDispatch(toolCalls: ToolCallDisplay[], t: any): DispatchData | null {
  if (toolCalls.length === 0) return null;

  const steps: DispatchStep[] = toolCalls.map((tc) => {
    const lower = tc.toolName.toLowerCase();
    let icon: DispatchStep["icon"] = "file";
    if (lower.includes("bash") || lower.includes("terminal") || lower.includes("shell")) icon = "edit";
    else if (lower.includes("read") || lower.includes("view") || lower.includes("cat")) icon = "thinking";
    else if (lower.includes("write") || lower.includes("edit") || lower.includes("create")) icon = "file";
    else if (lower.includes("search") || lower.includes("grep")) icon = "thinking";

    const input = tc.toolInput;
    let detail = "";
    if (lower.includes("bash") || lower.includes("shell")) detail = (input.command as string) || (input.cmd as string) || "";
    else if (lower.includes("read") || lower.includes("write") || lower.includes("edit") || lower.includes("create")) detail = (input.path as string) || (input.file_path as string) || (input.filePath as string) || "";

    let fileTag: string | undefined;
    if (detail && (lower.includes("write") || lower.includes("create") || lower.includes("edit"))) {
      const parts = detail.split("/");
      fileTag = parts[parts.length - 1];
    }

    return {
      id: tc.toolUseId, icon,
      label: `${tc.toolName}${detail ? ": " + detail : ""}`,
      detail: detail && fileTag ? undefined : detail,
      fileTag,
      status: tc.isRunning ? "running" : tc.error ? "failed" : "completed",
    };
  });

  const allCompleted = steps.every((s) => s.status === "completed" || s.status === "failed");
  const files = extractFiles(toolCalls);

  let header = t["dispatch.action"];
  const hasFileOp = steps.some((s) => s.icon === "file" || s.icon === "thinking");
  const hasBash = steps.some((s) => s.icon === "edit");
  if (hasFileOp && hasBash) header = t["dispatch.fileCreated"];
  else if (hasFileOp) header = t["dispatch.fileOp"];
  else if (hasBash) header = t["dispatch.commandExec"];

  return { header, steps, summaryText: allCompleted ? t["dispatch.terminated"] : undefined, files: files.length > 0 ? files : undefined };
}

interface ComposerProps {
  value: string; onChange: (v: string) => void; onSend: () => void;
  disabled: boolean; isSending: boolean; attachedFiles: string[];
  removeAttachedFile: (n: string) => void;
  textareaRef: React.RefObject<HTMLTextAreaElement>;
  model: string; thinkingMode: string;
  setModel: (m: string) => void; setThinkingMode: (m: string) => void;
  onPickFile: () => void; onDrive: () => void; onTemplate: (text: string) => void;
  isRecording: boolean; onMic: () => void; onVoiceMode: () => void;
  placeholder: string;
}

interface Props {
  conversation: Conversation; isSending: boolean; streamingText?: string; toolCalls?: ToolCallDisplay[];
  composerProps: ComposerProps;
  editingTitleId: string | null; draftTitle: string; setDraftTitle: (s: string) => void;
  setEditingTitleId: (id: string | null) => void;
  onRenameCommit: () => void; onStartRename: () => void;
  onToggleFavorite: () => void; onDeleteConversation: () => void;
  onAbortStream?: () => void;
}

export function ChatView({
  conversation, isSending, streamingText, toolCalls = [], composerProps,
  editingTitleId, draftTitle, setDraftTitle, setEditingTitleId,
  onRenameCommit, onStartRename, onToggleFavorite, onDeleteConversation, onAbortStream,
}: Props) {
  const { t } = useI18n();
  const dispatchData = useMemo(() => toolCallsToDispatch(toolCalls, t), [toolCalls, t]);
  const endRef = useRef<HTMLDivElement>(null);
  const [thinkingSteps, setThinkingSteps] = useState<ThinkingStep[]>([]);
  const [currentThought, setCurrentThought] = useState<string>("");
  const hasStartedRef = useRef(false);

  const [previewFile, setPreviewFile] = useState<FileCardData | null>(null);
  const [consoleEntries, setConsoleEntries] = useState<ConsoleEntry[]>([]);
  const [showRightPanel, setShowRightPanel] = useState(true);
  const [panelWidth, setPanelWidth] = useState(50);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const isDragging = useRef(false);

  const files = useMemo(() => extractFiles(toolCalls), [toolCalls]);

  useEffect(() => {
    const htmlFile = files.find(f => f.fileType.toLowerCase() === "html");
    if (htmlFile && htmlFile.fileContent) { setPreviewFile(htmlFile); setShowRightPanel(true); }
  }, [files]);

  useEffect(() => {
    if (previewFile && previewFile.fileType.toLowerCase() === "html") {
      setConsoleEntries([{ id: "demo-1", type: "warning", message: "You are using the in-browser Babel transformer. Be sure to precompile your scripts for production" }]);
    } else { setConsoleEntries([]); }
  }, [previewFile]);

  const handleDragStart = (e: React.MouseEvent) => {
    isDragging.current = true;
    document.body.style.cursor = "col-resize";
    document.body.style.userSelect = "none";
    const handleDragMove = (e: MouseEvent) => {
      if (!isDragging.current) return;
      const chatPanel = document.getElementById("chat-panel");
      if (chatPanel) {
        const rect = chatPanel.getBoundingClientRect();
        const newWidth = ((e.clientX - rect.left) / rect.width) * 100;
        setPanelWidth(Math.max(30, Math.min(70, newWidth)));
      }
    };
    const handleDragEnd = () => {
      isDragging.current = false;
      document.body.style.cursor = "";
      document.body.style.userSelect = "";
      document.removeEventListener("mousemove", handleDragMove);
      document.removeEventListener("mouseup", handleDragEnd);
    };
    document.addEventListener("mousemove", handleDragMove);
    document.addEventListener("mouseup", handleDragEnd);
  };

  useEffect(() => {
    if (isSending && !streamingText && !hasStartedRef.current) {
      hasStartedRef.current = true;
      setThinkingSteps([{ label: t["chat.analyzing"], status: "thinking", startedAt: Date.now() }]);
      setCurrentThought(t["chat.analyzing"]);
    } else if (isSending && streamingText) {
      setCurrentThought(streamingText);
      setThinkingSteps((prev) => {
        if (prev.length === 1 && prev[0].status === "thinking") {
          return [
            { ...prev[0], status: "completed" as const, completedAt: Date.now() },
            { label: t["chat.composing"], status: "thinking", startedAt: Date.now() },
          ];
        }
        return prev;
      });
    } else if (!isSending && hasStartedRef.current) {
      hasStartedRef.current = false;
      setCurrentThought("");
      setThinkingSteps((prev) =>
        prev.length > 0
          ? prev.map((s) => s.status === "thinking" ? { ...s, status: "completed" as const, completedAt: Date.now() } : s)
          : [],
      );
    }
  }, [isSending, streamingText, t]);

  useEffect(() => {
    if (!isSending && !streamingText) { hasStartedRef.current = false; setThinkingSteps([]); setCurrentThought(""); }
  }, [conversation.id, isSending, streamingText]);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [conversation.messages.length, streamingText, toolCalls.length]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLTextAreaElement || e.target instanceof HTMLInputElement) return;
      if (e.ctrlKey && e.shiftKey && e.key === "P") {
        e.preventDefault();
        setShowRightPanel(prev => {
          const willShow = !prev;
          if (willShow && !previewFile) {
            const htmlFile = files.find(f => f.fileType.toLowerCase() === "html");
            if (htmlFile && htmlFile.fileContent) setPreviewFile(htmlFile);
          }
          return willShow;
        });
      }
      if (e.ctrlKey && e.key === "ArrowLeft" && showRightPanel && !isFullscreen) { e.preventDefault(); setPanelWidth(prev => Math.max(30, prev - 5)); }
      if (e.ctrlKey && e.key === "ArrowRight" && showRightPanel && !isFullscreen) { e.preventDefault(); setPanelWidth(prev => Math.min(70, prev + 5)); }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [files, previewFile, showRightPanel, isFullscreen]);

  const showHeader = !isFullscreen;

  return (
    <div id="chat-panel" className="flex-1 flex overflow-hidden relative h-full">
      {/* ═══ LEFT PANEL ═══ */}
      <div
        className="flex flex-col h-full overflow-hidden"
        style={{ width: showRightPanel && !isFullscreen ? `${100 - panelWidth}%` : isFullscreen ? "0%" : "100%" }}
      >
        {/* Header */}
        {showHeader && (
          <div className={`${surfaceStyles.header} bg-(--bg-primary)`}>
            {editingTitleId === conversation.id ? (
              <Input
                autoFocus
                value={draftTitle}
                onChange={(e) => setDraftTitle(e.target.value)}
                onBlur={onRenameCommit}
                onKeyDown={(e) => { if (e.key === "Enter") onRenameCommit(); if (e.key === "Escape") setEditingTitleId(null); }}
                className="flex-1 mr-2 border-b border-(--border) rounded-none bg-transparent focus:bg-transparent text-[13px] py-1"
              />
            ) : (
              <button
                onClick={onStartRename}
                className="text-[13px] font-normal truncate flex items-center gap-1.5 text-(--text-secondary) hover:text-(--text-primary) transition-colors"
              >
                {conversation.title} <Pencil size={11} strokeWidth={2} />
              </button>
            )}
            <div className="flex items-center gap-0.5 shrink-0 ml-2">
              {isSending && onAbortStream && (
                <Button variant="icon" size="sm" title={t["chat.stop"]} onClick={onAbortStream} className="text-(--danger) hover:bg-(--danger-subtle)">
                  <span className="inline-block w-2.5 h-2.5 rounded-sm bg-current" />
                </Button>
              )}
              <Button
                variant="icon" size="sm"
                title={conversation.favorite ? t["discussions.unfavorite"] : t["discussions.favorite"]}
                onClick={onToggleFavorite}
                className={conversation.favorite ? "text-(--accent)" : "text-(--text-tertiary)"}
              >
                <Star size={13} strokeWidth={2} fill={conversation.favorite ? "var(--accent)" : "none"} />
              </Button>
              <Button variant="icon" size="sm" title={t["global.delete"]} onClick={onDeleteConversation} className="text-(--danger) hover:bg-(--danger-subtle)">
                <Trash2 size={13} strokeWidth={2} />
              </Button>
            </div>
          </div>
        )}

        {/* ═══ MESSAGES — flex-1, scrolls ═══ */}
        <div className="flex-1 overflow-y-auto scroll-smooth bg-(--bg-primary)">
          {conversation.messages.length === 0 && isSending && !streamingText ? (
            <ChatSkeleton />
          ) : (
            <div className="max-w-[720px] mx-auto px-5 sm:px-6 py-5 flex flex-col">
              {conversation.messages.map((m, idx) => (
                <div key={m.id} className={idx > 0 ? "border-t border-(--border-subtle) pt-4" : "pt-1"}>
                  <MessageBubble message={m} />
                </div>
              ))}

              {toolCalls.length > 0 && dispatchData && (
                <div className="py-3"><DispatchBlock dispatch={dispatchData} /></div>
              )}

              {toolCalls.length > 0 && !dispatchData && (
                <div className="flex flex-col gap-2 py-2">
                  {toolCalls.map((tc) => (<ToolCallBlock key={tc.toolUseId} tool={tc} />))}
                </div>
              )}

              {(isSending || thinkingSteps.length > 0) && (
                <div className="max-w-[85%] sm:max-w-[75%]">
                  <ThinkingBlock steps={thinkingSteps} isThinking={isSending} currentThought={currentThought} />
                </div>
              )}

              {streamingText && (
                <div className="flex gap-3 py-4">
                  <div className="w-[22px] h-[22px] rounded-full flex items-center justify-center shrink-0 mt-0.5 bg-(--accent) text-(--accent-text)">
                    <Sparkle size={12} strokeWidth={2} />
                  </div>
                  <div className="text-[14px] leading-[1.7] text-(--text-primary) flex-1 min-w-0">
                    <MarkdownRenderer content={streamingText} />
                    <span className="inline-flex items-center gap-1 ml-1 text-(--accent)">
                      <span className="w-1 h-1 rounded-full bg-current animate-pulse" style={{ animationDelay: "0s" }} />
                      <span className="w-1 h-1 rounded-full bg-current animate-pulse" style={{ animationDelay: "0.2s" }} />
                      <span className="w-1 h-1 rounded-full bg-current animate-pulse" style={{ animationDelay: "0.4s" }} />
                    </span>
                  </div>
                </div>
              )}

              {isSending && !streamingText && (
                <div className="flex gap-3 py-4">
                  <div className="w-[22px] h-[22px] rounded-full flex items-center justify-center shrink-0 mt-0.5 bg-(--accent) text-(--accent-text)">
                    <Sparkle size={12} strokeWidth={2} />
                  </div>
                  <div className="flex items-center gap-1 py-1">
                    {[0, 1, 2].map((i) => (
                      <span key={i} className="w-1.5 h-1.5 rounded-full bg-(--text-tertiary) animate-dot-pulse" style={{ animationDelay: `${i * 0.15}s` }} />
                    ))}
                  </div>
                </div>
              )}

              <div ref={endRef} />
            </div>
          )}
        </div>

        {/* ═══ COMPOSER — pinned to bottom, shrink-0 ═══ */}
        <div className={`${surfaceStyles.composerArea} border-t border-(--border) bg-(--bg-primary) shrink-0`}>
          <ComposerBox
            value={composerProps.value} onChange={composerProps.onChange} onSend={composerProps.onSend}
            disabled={composerProps.disabled} isSending={composerProps.isSending}
            attachedFiles={composerProps.attachedFiles} removeAttachedFile={composerProps.removeAttachedFile}
            textareaRef={composerProps.textareaRef}
            model={composerProps.model} thinkingMode={composerProps.thinkingMode}
            setModel={composerProps.setModel} setThinkingMode={composerProps.setThinkingMode}
            onPickFile={composerProps.onPickFile} onDrive={composerProps.onDrive}
            onTemplate={composerProps.onTemplate} isRecording={composerProps.isRecording}
            onMic={composerProps.onMic} onVoiceMode={composerProps.onVoiceMode}
            placeholder={composerProps.placeholder} compact
          />
        </div>
      </div>

      {/* ═══ DIVIDER ═══ */}
      {showRightPanel && !isFullscreen && (
        <div className="w-px bg-(--border) hover:bg-(--accent)/50 cursor-col-resize transition-colors shrink-0" onMouseDown={handleDragStart} />
      )}

      {/* ═══ RIGHT PANEL ═══ */}
      {showRightPanel && previewFile && (
        <div className="flex flex-col overflow-hidden h-full border-l border-(--border)" style={{ width: isFullscreen ? "100%" : `${panelWidth}%` }}>
          <LivePreviewPanel
            html={previewFile.fileContent} fileName={previewFile.fileName} fileType={previewFile.fileType}
            isFullscreen={isFullscreen}
            onToggleFullscreen={() => setIsFullscreen(!isFullscreen)}
            onClose={() => { setShowRightPanel(false); setPreviewFile(null); setIsFullscreen(false); }}
          />
          {!isFullscreen && <ConsoleMessages entries={consoleEntries} onClear={() => setConsoleEntries([])} />}
        </div>
      )}

      {/* ═══ SHOW PREVIEW BUTTON ═══ */}
      {!showRightPanel && files.length > 0 && (
        <button
          onClick={() => { const htmlFile = files.find(f => f.fileType.toLowerCase() === "html"); if (htmlFile) setPreviewFile(htmlFile); setShowRightPanel(true); }}
          className="absolute right-2 top-1/2 -translate-y-1/2 px-2.5 py-1.5 bg-(--bg-elevated) border border-(--border) rounded-l-md shadow-md hover:bg-(--bg-hover) transition-colors z-10 text-[11px] text-(--text-secondary)"
        >
          ← {t["action.showCode"]}
        </button>
      )}
    </div>
  );
}
