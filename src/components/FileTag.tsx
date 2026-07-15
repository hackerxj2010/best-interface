interface Props {
  tag: string;
}

/** Color-coded file tag matching Claude.ai screenshots */
export function getFileTagColor(tag: string): string {
  const lower = tag.toLowerCase();
  if (lower === "script" || lower === "python" || lower === "py") {
    return "bg-emerald-500/15 text-emerald-400 border border-emerald-500/20";
  }
  if (lower === "html" || lower === "htm") {
    return "bg-purple-500/15 text-purple-400 border border-purple-500/20";
  }
  if (lower === "ts" || lower === "typescript") {
    return "bg-blue-500/15 text-blue-400 border border-blue-500/20";
  }
  if (lower === "json") {
    return "bg-yellow-500/15 text-yellow-400 border border-yellow-500/20";
  }
  if (lower === "js" || lower === "javascript") {
    return "bg-amber-500/15 text-amber-400 border border-amber-500/20";
  }
  if (lower === "css") {
    return "bg-pink-500/15 text-pink-400 border border-pink-500/20";
  }
  if (lower === "tsx" || lower === "jsx") {
    return "bg-cyan-500/15 text-cyan-400 border border-cyan-500/20";
  }
  return "bg-(--bg-hover) text-(--text-tertiary)";
}

export function FileTag({ tag }: Props) {
  return (
    <span className={`text-[10px] px-1.5 py-0.5 rounded font-mono font-medium ${getFileTagColor(tag)}`}>
      {tag}
    </span>
  );
}
