import { AlertTriangle, XCircle, Terminal, GripHorizontal, X } from "lucide-react";
import { useState } from "react";
import { useI18n } from "../i18n";

export interface ConsoleEntry {
  id: string;
  type: "error" | "warning" | "info";
  message: string;
  timestamp?: number;
}

interface Props {
  entries: ConsoleEntry[];
  onClear?: () => void;
  onClose?: () => void;
}

export function ConsoleMessages({ entries, onClear, onClose }: Props) {
  const [expanded, setExpanded] = useState(true);
  const { t } = useI18n();

  if (entries.length === 0) return null;

  const errorCount = entries.filter(e => e.type === "error").length;
  const warningCount = entries.filter(e => e.type === "warning").length;

  return (
    <div className="border-t border-(--border) bg-(--bg-elevated) animate-fade-in">
      {/* Drag handle */}
      <div className="flex justify-center py-1 cursor-grab active:cursor-grabbing">
        <GripHorizontal size={16} className="text-(--text-tertiary)" />
      </div>

      {/* Header */}
      <div className="flex items-center gap-2 px-3 py-1.5 border-b border-(--border)">
        <button
          onClick={() => setExpanded(!expanded)}
          className="flex items-center gap-1.5 text-xs font-medium text-(--text-secondary) hover:text-(--text-primary) transition-colors"
        >
          <Terminal size={12} />
          <span>{t["action.consoleMessages"]}</span>
          {errorCount > 0 && (
            <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-red-500/15 text-red-400">
              {errorCount}
            </span>
          )}
          {warningCount > 0 && (
            <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-yellow-500/15 text-yellow-400">
              {warningCount}
            </span>
          )}
        </button>
        <span className="flex-1" />
        {onClear && (
          <button onClick={onClear} className="text-[10px] text-(--text-tertiary) hover:text-(--text-primary) transition-colors">
            {t["action.clear"]}
          </button>
        )}
        {onClose && (
          <button onClick={onClose} className="text-(--text-tertiary) hover:text-(--text-primary) transition-colors">
            <X size={12} />
          </button>
        )}
      </div>

      {/* Entries */}
      {expanded && (
        <div className="max-h-32 overflow-y-auto px-3 pb-2">
          {entries.map((e) => (
            <div key={e.id} className="flex items-start gap-2 py-1 text-xs font-mono">
              {e.type === "error" ? (
                <XCircle size={12} className="shrink-0 mt-0.5 text-red-400" />
              ) : e.type === "warning" ? (
                <AlertTriangle size={12} className="shrink-0 mt-0.5 text-yellow-400" />
              ) : (
                <span className="w-3 h-3 shrink-0" />
              )}
              <span className={
                e.type === "error" ? "text-red-400" :
                e.type === "warning" ? "text-yellow-400" :
                "text-(--text-secondary)"
              }>
                {e.type === "error" && "Uncaught Error: "}
                {e.type === "warning" && "Warning: "}
                {e.message}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
