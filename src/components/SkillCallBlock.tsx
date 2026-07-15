import { ChevronDown, FileText, Code2, Globe, Terminal } from "lucide-react";
import { useState } from "react";
import { useI18n } from "../i18n";
import { getFileTagColor } from "./FileTag";

export interface SkillCall {
  id: string;
  type: "skill" | "read" | "write" | "present";
  label: string;
  skillTag?: string;
  fileTag?: string;
  status: "pending" | "running" | "completed" | "failed";
  content?: string;
  contentType?: string;
}

interface Props {
  skill: SkillCall;
}

function getIcon(type: SkillCall["type"]) {
  switch (type) {
    case "skill": return <Terminal size={14} />;
    case "read": return <FileText size={14} />;
    case "write": return <Globe size={14} />;
    case "present": return <Code2 size={14} />;
  }
}

function getStatusColor(status: SkillCall["status"]) {
  switch (status) {
    case "running": return "var(--accent)";
    case "completed": return "var(--success)";
    case "failed": return "var(--danger)";
    default: return "var(--text-tertiary)";
  }
}

export function SkillCallBlock({ skill }: Props) {
  const [expanded, setExpanded] = useState(false);
  const { t } = useI18n();

  return (
    <div className="rounded-lg border border-(--border) overflow-hidden animate-fade-in"
      style={{
        borderColor: skill.status === "running" ? "var(--accent)" : undefined,
      }}
    >
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center gap-2 px-3 py-2 text-xs hover:bg-(--bg-hover) transition-colors"
      >
        <span style={{ color: getStatusColor(skill.status) }}>
          {getIcon(skill.type)}
        </span>
        <span className="text-(--text-primary)">{skill.label}</span>
        {skill.skillTag && (
          <span className={`text-[10px] px-1.5 py-0.5 rounded font-medium ${getFileTagColor(skill.skillTag)}`}>
            {skill.skillTag}
          </span>
        )}
        {skill.fileTag && (
          <span className={`text-[10px] px-1.5 py-0.5 rounded font-mono ${getFileTagColor(skill.fileTag)}`}>
            {skill.fileTag}
          </span>
        )}
        {skill.status === "running" && (
          <span className="ml-auto flex items-center gap-1 text-(--accent)">
            <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
          </span>
        )}
        {skill.status === "completed" && (
          <span className="ml-auto text-[10px] text-(--success)">✓</span>
        )}
        <ChevronDown
          size={13}
          className={`transition-transform duration-200 ${expanded ? "" : "-rotate-90"} text-(--text-tertiary)`}
        />
      </button>

      {expanded && skill.content && (
        <div className="border-t border-(--border) px-3 py-2">
          <pre className="text-xs font-mono leading-relaxed overflow-x-auto whitespace-pre-wrap break-all rounded-sm p-2 bg-(--bg-hover) text-(--text-primary) max-h-40 overflow-y-auto">
            {skill.content}
          </pre>
        </div>
      )}
    </div>
  );
}
