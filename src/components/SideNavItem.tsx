import type React from "react";

interface Props {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  badge?: string;
  onClick?: () => void;
}

export function SideNavItem({ icon, label, active, badge, onClick }: Props) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-2.5 rounded-md px-2 py-1.5 text-[13px] transition-all duration-100 min-h-[28px]
        ${active
          ? "bg-(--bg-hover) text-(--text-primary) font-medium"
          : "text-(--text-secondary) hover:bg-(--bg-hover) hover:text-(--text-primary)"
        }
        focus:outline-none focus-visible:ring-2 focus-visible:ring-(--accent)/50 active:bg-(--bg-active)
      `}
    >
      <span className={`shrink-0 ${active ? "text-(--text-primary)" : "text-(--text-tertiary)"}`}>{icon}</span>
      <span className="flex-1 text-left truncate">{label}</span>
      {badge && (
        <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-(--accent)/15 text-(--accent) font-medium shrink-0">
          {badge}
        </span>
      )}
    </button>
  );
}
