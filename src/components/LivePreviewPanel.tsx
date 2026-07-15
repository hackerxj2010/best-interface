import { Eye, Code2, Copy, Maximize2, Minimize2, X, Upload } from "lucide-react";
import { useState, useRef, useCallback } from "react";
import { useI18n } from "../i18n";

interface Props {
  html?: string;
  fileName?: string;
  fileType?: string;
  onClose?: () => void;
  onFileDrop?: (file: { fileName: string; content: string; type: string }) => void;
  isFullscreen?: boolean;
  onToggleFullscreen?: () => void;
}

export function LivePreviewPanel({ html, fileName, fileType, onClose, onFileDrop, isFullscreen = false, onToggleFullscreen }: Props) {
  const [mode, setMode] = useState<"preview" | "code">("preview");
  const [isDragOver, setIsDragOver] = useState(false);
  const [droppedFile, setDroppedFile] = useState<{ fileName: string; content: string; type: string } | null>(null);
  const { t } = useI18n();
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Use dropped file content if available, otherwise use prop
  const displayHtml = droppedFile?.content || html;
  const displayName = droppedFile?.fileName || fileName;
  const displayType = droppedFile?.type || fileType;

  const handleCopy = () => {
    if (displayHtml) {
      navigator.clipboard.writeText(displayHtml);
    }
  };

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);

    const files = e.dataTransfer.files;
    if (files.length === 0) return;

    const file = files[0];
    const reader = new FileReader();

    reader.onload = (event) => {
      const content = event.target?.result as string;
      const ext = file.name.split(".").pop() || "txt";

      const fileData = {
        fileName: file.name,
        content,
        type: ext,
      };

      setDroppedFile(fileData);
      onFileDrop?.(fileData);
    };

    reader.readAsText(file);
  }, [onFileDrop]);

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      const ext = file.name.split(".").pop() || "txt";

      const fileData = {
        fileName: file.name,
        content,
        type: ext,
      };

      setDroppedFile(fileData);
      onFileDrop?.(fileData);
    };
    reader.readAsText(file);

    // Reset input so same file can be selected again
    e.target.value = "";
  };

  const clearDroppedFile = () => {
    setDroppedFile(null);
  };

  // For fullscreen, we use absolute positioning within the chat-panel parent
  // This ensures it only covers the chat area, not the sidebar
  const containerClass = isFullscreen
    ? "absolute inset-0 z-20 flex flex-col bg-(--bg-primary)"
    : "flex flex-col h-full border-l border-(--border) bg-(--bg-primary)";

  return (
    <div className={containerClass}>
      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        accept=".html,.htm,.jsx,.tsx,.js,.ts,.css,.json,.md,.txt"
        onChange={handleFileSelect}
        className="hidden"
      />

      {/* Toolbar - matches Claude.ai style */}
      <div className="flex items-center gap-2 px-3 py-2 border-b border-(--border) bg-(--bg-elevated)">
        {/* Preview/Code toggle */}
        <div className="flex gap-0.5 p-0.5 rounded-md bg-(--bg-hover)">
          <button
            onClick={() => setMode("preview")}
            className={`p-1.5 rounded transition-colors ${mode === "preview" ? "bg-(--bg-primary) text-(--text-primary) shadow-sm" : "text-(--text-tertiary) hover:text-(--text-secondary)"}`}
            title="Preview"
          >
            <Eye size={14} />
          </button>
          <button
            onClick={() => setMode("code")}
            className={`p-1.5 rounded transition-colors ${mode === "code" ? "bg-(--bg-primary) text-(--text-primary) shadow-sm" : "text-(--text-tertiary) hover:text-(--text-secondary)"}`}
            title="Code"
          >
            <Code2 size={14} />
          </button>
        </div>

        {/* File name */}
        <div className="flex items-center gap-1.5 flex-1 min-w-0">
          <span className="text-xs text-(--text-primary) font-medium truncate">{displayName}</span>
          {displayType && (
            <span className="text-[10px] px-1 py-0.5 rounded bg-(--bg-hover) text-(--text-tertiary) font-mono">
              {displayType}
            </span>
          )}
          {droppedFile && (
            <button
              onClick={clearDroppedFile}
              className="text-[10px] text-(--accent) hover:underline"
            >
              (clear)
            </button>
          )}
        </div>

        {/* Actions */}
        <button onClick={handleCopy} className="p-1.5 text-(--text-tertiary) hover:text-(--text-primary) transition-colors" title="Copy">
          <Copy size={14} />
        </button>
        <button
          onClick={handleClick}
          className="p-1.5 text-(--text-tertiary) hover:text-(--text-primary) transition-colors"
          title="Open file"
        >
          <Upload size={14} />
        </button>
        <button
          onClick={onToggleFullscreen}
          className="p-1.5 text-(--text-tertiary) hover:text-(--text-primary) transition-colors"
          title={isFullscreen ? "Exit fullscreen" : "Fullscreen"}
        >
          {isFullscreen ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
        </button>
        {onClose && (
          <button onClick={onClose} className="p-1.5 text-(--text-tertiary) hover:text-(--text-primary) transition-colors" title="Close">
            <X size={14} />
          </button>
        )}
      </div>

      {/* Content with drag-and-drop zone */}
      <div
        className="flex-1 overflow-hidden relative"
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        {/* Drag overlay */}
        {isDragOver && (
          <div className="absolute inset-0 z-10 flex items-center justify-center bg-(--accent)/10 border-2 border-dashed border-(--accent) backdrop-blur-sm">
            <div className="flex flex-col items-center gap-2 text-(--accent)">
              <Upload size={32} />
              <span className="text-sm font-medium">Drop file to preview</span>
            </div>
          </div>
        )}

        {/* Empty state - show drop zone */}
        {!displayHtml && !isDragOver && (
          <div
            className="absolute inset-0 flex flex-col items-center justify-center text-(--text-tertiary) cursor-pointer hover:text-(--text-secondary) transition-colors"
            onClick={handleClick}
          >
            <Upload size={32} className="mb-3 opacity-50" />
            <span className="text-sm font-medium mb-1">Drop a file here</span>
            <span className="text-xs">or click to browse</span>
          </div>
        )}

        {/* Preview content */}
        {mode === "preview" && displayHtml ? (
          <iframe
            ref={iframeRef}
            srcDoc={displayHtml}
            className="w-full h-full border-0 bg-white"
            sandbox="allow-scripts allow-same-origin"
            title={displayName || "Preview"}
          />
        ) : displayHtml ? (
          <pre className="p-4 text-xs font-mono leading-relaxed overflow-auto h-full bg-(--bg-primary) text-(--text-primary)">
            <code>{displayHtml}</code>
          </pre>
        ) : null}
      </div>
    </div>
  );
}
