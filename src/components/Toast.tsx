import { AlertCircle, Check, Info } from "lucide-react";
import React from "react";
import { radius, transitions } from "../design-system";
import type { ToastItem } from "../types";
import { Icon } from "./Icon";

interface Props {
	toasts: ToastItem[];
}

const toneConfig = {
	success: { icon: Check, colorClass: "text-(--success)" },
	error: { icon: AlertCircle, colorClass: "text-(--danger)" },
	info: { icon: Info, colorClass: "text-(--accent)" },
};

export function Toast({ toasts }: Props) {
	if (toasts.length === 0) return null;

	return (
		<div
			className="fixed bottom-4 right-4 z-[60] flex flex-col gap-2 items-end pointer-events-none"
			role="status"
			aria-live="polite"
		>
			{toasts.map((t) => {
				const config = toneConfig[t.tone];
				return (
					<div
						key={t.id}
						className={`${radius.md} ${transitions.default} pointer-events-auto flex items-center gap-2 px-3 py-2 text-xs border shadow-lg animate-fade-in bg-(--bg-elevated) border-(--border)`}
						style={{
							color:
								t.tone === "error" ? "var(--danger)" : "var(--text-primary)",
						}}
						role="alert"
					>
						<Icon icon={config.icon} size="sm" className={config.colorClass} />
						<span className="font-normal">{t.message}</span>
					</div>
				);
			})}
		</div>
	);
}
