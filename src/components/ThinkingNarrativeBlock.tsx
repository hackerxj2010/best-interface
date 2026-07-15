import { Clock } from "lucide-react";
import { useState } from "react";
import { useI18n } from "../i18n";
import { transitions } from "../design-system";

interface Props {
	text: string;
	isThinking?: boolean;
}

export function ThinkingNarrativeBlock({ text, isThinking = false }: Props) {
	const [expanded, setExpanded] = useState(false);
	const { t } = useI18n();
	const isLong = text.length > 200;
	const displayText = isLong && !expanded ? text.slice(0, 200) + "..." : text;

	return (
		<div className="flex items-start gap-2 py-2 text-sm text-(--text-secondary) animate-fade-in">
			<span className="shrink-0 mt-0.5">
				<Clock size={14} className={isThinking ? "text-(--accent) animate-pulse" : "text-(--text-tertiary)"} />
			</span>
			<div className="flex-1 min-w-0">
				<p className="leading-relaxed whitespace-pre-wrap">{displayText}</p>
				{isLong && (
					<button
						onClick={() => setExpanded(!expanded)}
						className={`text-xs text-(--accent) hover:underline mt-1 ${transitions.colors}`}
					>
						{expanded ? t["action.showLess"] : t["action.showMore"]}
					</button>
				)}
			</div>
		</div>
	);
}
