import React from "react";

interface Props {
	name: string;
	size?: number;
}export function Avatar({ name, size = 32 }: Props) {
  const initial = (name || "?").trim().charAt(0).toUpperCase() || "?";
  return (
    <div
      className="rounded-full flex items-center justify-center font-medium shrink-0 shadow-sm"
      style={{
        width: size,
        height: size,
        background: "var(--accent)",
        color: "var(--accent-text)",
        fontSize: size * 0.4,
      }}
    >
      {initial}
    </div>
  );
}
