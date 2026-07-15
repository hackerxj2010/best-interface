/**
 * Design System — Claude.ai-inspired premium tokens.
 *
 * Principles:
 * - Every pixel intentional. No excess.
 * - Subtle borders > heavy shadows. Depth through layering, not elevation.
 * - Typography is the UI. Tight tracking, measured line-heights.
 * - 4px grid strictly enforced.
 * - Focus states are visible but never obtrusive.
 */

export const spacing = {
  "0": "0",
  "1": "0.25rem",
  "2": "0.5rem",
  "3": "0.75rem",
  "4": "1rem",
  "5": "1.25rem",
  "6": "1.5rem",
  "8": "2rem",
  "10": "2.5rem",
  "12": "3rem",
  "16": "4rem",
} as const;

export const typography = {
  /** Hero text on home screen — light, spacious */
  hero: "text-[28px] sm:text-[32px] font-light tracking-tight leading-[1.2]",
  /** Page headings */
  h1: "text-[18px] font-medium tracking-tight leading-[1.35]",
  /** Section headings */
  h2: "text-[15px] font-medium leading-[1.4]",
  /** Body copy — the workhorse */
  body: "text-[14px] leading-[1.65]",
  /** Small supporting text */
  caption: "text-[12px] leading-[1.4]",
  /** Labels, tags, badges */
  label: "text-[11px] font-medium uppercase tracking-wider leading-[1.5]",
  /** Tiny utility text */
  micro: "text-[10px] leading-[1.3]",
} as const;

export const radius = {
  none: "rounded-none",
  xs: "rounded-[3px]",
  sm: "rounded-[5px]",
  md: "rounded-[8px]",
  lg: "rounded-[10px]",
  xl: "rounded-[12px]",
  "2xl": "rounded-[16px]",
  "3xl": "rounded-[20px]",
  full: "rounded-full",
} as const;

export const transitions = {
  fast: "transition-all duration-100 ease-[cubic-bezier(0.16,1,0.3,1)]",
  default: "transition-all duration-150 ease-[cubic-bezier(0.16,1,0.3,1)]",
  slow: "transition-all duration-250 ease-[cubic-bezier(0.16,1,0.3,1)]",
  spring: "transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)]",
  colors: "transition-colors duration-150 ease-[cubic-bezier(0.16,1,0.3,1)]",
  transform: "transition-transform duration-150 ease-[cubic-bezier(0.16,1,0.3,1)]",
  opacity: "transition-opacity duration-150 ease-out",
} as const;

export const focusRing =
  "focus:outline-none focus-visible:ring-2 focus-visible:ring-(--accent)/40 focus-visible:ring-offset-2 focus-visible:ring-offset-(--bg-primary)";

export const buttonBase =
  "inline-flex items-center justify-center gap-1.5 shrink-0 select-none";

export const buttonVariants = {
  primary: `
    ${radius.md} ${focusRing} ${transitions.default}
    ${buttonBase}
    px-4 py-2 text-[13px] font-medium leading-none
    bg-(--accent) text-(--accent-text)
    hover:bg-(--accent-hover)
    active:scale-[0.98]
    disabled:opacity-40 disabled:cursor-not-allowed disabled:active:scale-100
  `,

  secondary: `
    ${radius.md} ${focusRing} ${transitions.default}
    ${buttonBase}
    px-4 py-2 text-[13px] font-medium leading-none
    border border-(--border) bg-(--bg-elevated) text-(--text-primary)
    hover:bg-(--bg-hover) hover:border-(--border-strong)
    active:bg-(--bg-active)
    disabled:opacity-40 disabled:cursor-not-allowed
  `,

  tertiary: `
    ${radius.sm} ${focusRing} ${transitions.colors}
    ${buttonBase}
    px-3 py-1.5 text-[13px] font-medium leading-none
    text-(--text-secondary)
    hover:text-(--text-primary) hover:bg-(--bg-hover)
    active:bg-(--bg-active)
    disabled:opacity-40 disabled:cursor-not-allowed
  `,

  ghost: `
    ${radius.sm} ${focusRing} ${transitions.colors}
    ${buttonBase}
    px-3 py-1.5 text-[13px] font-normal leading-none
    text-(--text-secondary)
    hover:bg-(--bg-hover) hover:text-(--text-primary)
    active:bg-(--bg-active)
    disabled:opacity-40 disabled:cursor-not-allowed
  `,

  destructive: `
    ${radius.md} ${focusRing} ${transitions.default}
    ${buttonBase}
    px-4 py-2 text-[13px] font-medium leading-none
    text-(--danger)
    hover:bg-(--danger-subtle)
    active:bg-(--danger)/10
    disabled:opacity-40 disabled:cursor-not-allowed
  `,

  icon: `
    ${radius.sm} ${focusRing} ${transitions.colors}
    inline-flex items-center justify-center shrink-0
    text-(--text-secondary)
    hover:bg-(--bg-hover) hover:text-(--text-primary)
    active:scale-[0.95]
    disabled:opacity-30 disabled:cursor-not-allowed disabled:active:scale-100
  `,
} as const;

export const iconSizes = {
  xs: 12,
  sm: 14,
  md: 16,
  lg: 18,
  xl: 20,
} as const;

export const cardStyles = {
  base: `${radius.lg} border bg-(--bg-elevated) border-(--border) shadow-sm`,
  subtle: `${radius.lg} border bg-(--bg-elevated) border-(--border-subtle)`,
  hover: "hover:border-(--border-strong) hover:shadow-md",
  interactive:
    "cursor-pointer transition-all duration-200 hover:bg-(--bg-hover) hover:border-(--border-strong) hover:shadow-md",
} as const;

export const inputStyles = {
  base: `
    w-full rounded-lg px-3.5 py-2.5 text-[14px] outline-none
    border transition-all duration-150
    placeholder:text-(--text-tertiary)
    disabled:opacity-40 disabled:cursor-not-allowed
  `,
  default:
    "bg-transparent border-(--border) text-(--text-primary) focus:border-(--accent)/50",
  elevated:
    "bg-(--bg-elevated) border-(--border) text-(--text-primary) focus:border-(--accent)/50",
} as const;

export const menuStyles = {
  panel: `${radius.lg} border border-(--border) bg-(--bg-elevated) shadow-lg p-1 z-20 animate-fade-in backdrop-blur-xl`,
  item: `
    w-full flex items-center gap-2 rounded-md px-3 py-2 text-[13px] text-left
    text-(--text-secondary) hover:bg-(--bg-hover) hover:text-(--text-primary)
    transition-colors duration-100
  `,
  divider: "h-px my-1 bg-(--border)",
  label:
    "px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-(--text-tertiary)",
} as const;

export const surfaceStyles = {
  header:
    "flex items-center justify-between px-4 py-2.5 shrink-0 border-b border-(--border) bg-(--bg-primary)/80 backdrop-blur-sm",
  page: "flex-1 overflow-y-auto",
  pageMaxWidth: "max-w-[720px] mx-auto px-5 sm:px-6 py-5",
  composerArea: "px-4 sm:px-6 pb-4 pt-2",
} as const;

export const badgeStyles = {
  base: "inline-flex items-center font-medium rounded-full",
  tone: {
    default: "bg-(--bg-hover) text-(--text-secondary)",
    accent: "bg-(--accent) text-(--accent-text)",
    danger: "bg-(--danger-subtle) text-(--danger)",
    success: "bg-(--success)/10 text-(--success)",
    warning: "bg-(--warning)/10 text-(--warning)",
  },
  size: {
    sm: "px-2 py-0.5 text-[10px]",
    md: "px-2.5 py-0.5 text-[11px]",
  },
} as const;

/** Claude.ai-style composer wrapper — the signature elevated input */
export const composerWrapper = `
  rounded-xl border border-(--border) bg-(--bg-elevated)
  shadow-sm transition-all duration-200
  focus-within:border-(--border-strong) focus-within:shadow-md
  hover:border-(--border-strong)
`;

/** Claude.ai-style message bubble — user messages */
export const messageBubbleUser = `
  inline-block max-w-[85%] rounded-2xl rounded-bl-md
  px-4 py-2.5 text-[14px] leading-relaxed
  bg-(--bg-hover) text-(--text-primary)
`;

/** Claude.ai-style message bubble — assistant messages */
export const messageBubbleAssistant = `
  text-[14px] leading-[1.7] text-(--text-primary)
`;
