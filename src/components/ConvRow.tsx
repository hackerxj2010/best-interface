import { Pencil, Star, Trash2 } from "lucide-react";
import type React from "react";
import { useI18n } from "../i18n";
import type { Conversation } from "../types";

interface Props {
  conv: Conversation;
  active: boolean;
  editing: boolean;
  draftTitle: string;
  setDraftTitle: (s: string) => void;
  onSelect: () => void;
  onFavorite: () => void;
  onDelete: () => void;
  onRenameStart: () => void;
  onRenameCommit: () => void;
}

export function ConvRow({
  conv, active, editing, draftTitle, setDraftTitle,
  onSelect, onFavorite, onDelete, onRenameStart, onRenameCommit,
}: Props) {
  const { t } = useI18n();

  if (editing) {
    return (
      <div className="px-2 py-0.5">
        <input
          autoFocus
          value={draftTitle}
          onChange={(e) => setDraftTitle(e.target.value)}
          onBlur={onRenameCommit}
          onKeyDown={(e) => {
            if (e.key === "Enter") onRenameCommit();
            if (e.key === "Escape") onRenameCommit();
          }}
          className="w-full rounded-md px-2 py-1 text-[13px] bg-(--bg-hover) border border-(--border-strong) text-(--text-primary) outline-none focus:border-(--accent)/50"
        />
      </div>
    );
  }

  return (
    <button
      onClick={onSelect}
      className={`group w-full flex items-center gap-2 rounded-md px-2.5 py-1.5 text-left transition-all duration-100 min-h-[36px]
        ${active
          ? "bg-(--bg-active) text-(--text-primary)"
          : "text-(--text-secondary) hover:bg-(--bg-hover) hover:text-(--text-primary)"
        }
        focus:outline-none focus-visible:ring-2 focus-visible:ring-(--accent)/50
      `}
    >
      {conv.favorite && (
        <Star size={11} strokeWidth={2} className="text-(--accent) shrink-0" fill="var(--accent)" />
      )}
      <span className="flex-1 truncate text-[13px] leading-snug">{conv.title}</span>
      <div className="flex items-center gap-0.5 opacity-0 group-hover:opacity-100 group-focus:opacity-100 transition-opacity">
        <button
          onClick={(e) => { e.stopPropagation(); onFavorite(); }}
          className="p-1 rounded-md hover:bg-(--bg-active) transition-colors min-w-[24px] min-h-[24px] flex items-center justify-center"
          title={conv.favorite ? t["discussions.unfavorite"] : t["discussions.favorite"]}
        >
          <Star size={12} strokeWidth={2} className={conv.favorite ? "text-(--accent)" : "text-(--text-tertiary)"} fill={conv.favorite ? "var(--accent)" : "none"} />
        </button>
        <button
          onClick={(e) => { e.stopPropagation(); onRenameStart(); }}
          className="p-1 rounded-md hover:bg-(--bg-active) transition-colors min-w-[24px] min-h-[24px] flex items-center justify-center"
          title={t["chat.rename"]}
        >
          <Pencil size={12} strokeWidth={2} className="text-(--text-tertiary)" />
        </button>
        <button
          onClick={(e) => { e.stopPropagation(); onDelete(); }}
          className="p-1 rounded-md hover:bg-(--bg-active) transition-colors min-w-[24px] min-h-[24px] flex items-center justify-center"
          title={t["global.delete"]}
        >
          <Trash2 size={12} strokeWidth={2} className="text-(--danger)" />
        </button>
      </div>
    </button>
  );
}
