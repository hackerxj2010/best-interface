import type React from "react";

interface MenuPanelProps extends React.HTMLAttributes<HTMLDivElement> {}

export function MenuPanel({
  className = "",
  children,
  ...props
}: MenuPanelProps) {
  return (
    <div
      role="menu"
      className={`rounded-xl border border-(--border) bg-(--bg-elevated) shadow-2xl shadow-black/10 p-1.5 z-[9999] animate-fade-in ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

interface MenuItemProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  icon?: React.ReactNode;
  label: string;
  shortcut?: string;
  danger?: boolean;
}

export function MenuItem({
  icon,
  label,
  shortcut,
  danger,
  className = "",
  ...props
}: MenuItemProps) {
  return (
    <button
      role="menuitem"
      className={`w-full flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-left
        transition-colors duration-100
        ${danger
          ? "text-(--danger) hover:bg-(--danger)/10 hover:text-(--danger)"
          : "text-(--text-secondary) hover:bg-(--bg-hover) hover:text-(--text-primary)"
        }
        focus:outline-none focus-visible:ring-2 focus-visible:ring-(--accent)/50
        ${className}
      `}
      {...props}
    >
      {icon && <span className="shrink-0 w-4 h-4 flex items-center justify-center">{icon}</span>}
      <span className="flex-1 truncate">{label}</span>
      {shortcut && (
        <span className="text-xs text-(--text-tertiary) font-mono">{shortcut}</span>
      )}
    </button>
  );
}

export function MenuDivider() {
  return <div role="separator" className="h-px my-1.5 bg-(--border)" />;
}

export function MenuLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="px-3 py-1.5 text-[10px] font-medium uppercase tracking-wide text-(--text-tertiary)">
      {children}
    </div>
  );
}
