import { useI18n } from "../i18n";

interface Props {
  label?: string;
  isActive?: boolean;
}

export function MullingBlock({ label, isActive = true }: Props) {
  const { t } = useI18n();

  return (
    <div className="flex items-center gap-2 py-2 text-sm text-(--text-secondary) animate-fade-in">
      <span className="text-(--accent)">
        {/* Claude-style spinning star animation */}
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="currentColor"
          className={isActive ? "animate-spin-slow" : ""}
        >
          <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" />
        </svg>
      </span>
      <span className="font-medium">
        {label || t["agent.mulling"]}
      </span>
      {isActive && (
        <span className="inline-flex gap-0.5">
          <span className="w-1 h-1 rounded-full animate-pulse bg-(--accent)" />
          <span className="w-1 h-1 rounded-full animate-pulse bg-(--accent)" style={{ animationDelay: "0.15s" }} />
          <span className="w-1 h-1 rounded-full animate-pulse bg-(--accent)" style={{ animationDelay: "0.3s" }} />
        </span>
      )}
    </div>
  );
}
