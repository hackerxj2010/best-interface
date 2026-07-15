import { ChevronDown, Sparkle } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { useI18n } from "../i18n";
import { transitions } from "../design-system";
import type { Conversation } from "../types";

interface Props {
	conversations: Conversation[];
	activeConvId: string | null;
	onSelect: (id: string) => void;
}

export function ConversationHeader({ conversations, activeConvId, onSelect }: Props) {
	const [open, setOpen] = useState(false);
	const { t } = useI18n();
	const ref = useRef<HTMLDivElement>(null);
	const active = conversations.find((c) => c.id === activeConvId);

	useEffect(() => {
		const handler = (e: MouseEvent) => {
			if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
		};
		window.addEventListener("mousedown", handler);
		return () => window.removeEventListener("mousedown", handler);
	}, []);

	return (
		<div ref={ref} className="relative">
			<button
				onClick={() => setOpen(!open)}
				className={`flex items-center gap-2 text-sm font-medium text-(--text-primary) hover:text-(--accent) ${transitions.colors} px-3 py-1.5 rounded-md hover:bg-(--bg-hover)`}
			>
				<Sparkle size={14} className="text-(--accent)" />
				<span className="truncate max-w-[300px]">
					{active?.title || t["chat.noMessages"]}
				</span>
				<ChevronDown size={12} className={`text-(--text-tertiary) ${transitions.transform} ${open ? "rotate-180" : ""}`} />
			</button>

			{open && (
				<div className="absolute top-full left-0 mt-1 w-72 bg-(--bg-elevated) border border-(--border) rounded-lg shadow-xl z-30 py-1 max-h-64 overflow-y-auto animate-fade-in">
					{conversations.slice(0, 20).map((c) => (
						<button
							key={c.id}
							onClick={() => {
								onSelect(c.id);
								setOpen(false);
							}}
							className={`w-full text-left px-3 py-2 text-sm truncate ${transitions.colors} ${
								c.id === activeConvId
									? "bg-(--bg-active) text-(--text-primary)"
									: "text-(--text-secondary) hover:bg-(--bg-hover) hover:text-(--text-primary)"
							}`}
						>
							{c.title}
						</button>
					))}
				</div>
			)}
		</div>
	);
}
