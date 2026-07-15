import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { useI18n } from "../i18n";
import { transitions } from "../design-system";

interface Props {
	code: string;
	language?: string;
	initiallyOpen?: boolean;
}

export function InlineCodePreview({ code, language, initiallyOpen = false }: Props) {
	const [open, setOpen] = useState(initiallyOpen);
	const { t } = useI18n();

	return (
		<div className="mt-2 border border-(--border) rounded-md overflow-hidden">
			<button
				onClick={() => setOpen(!open)}
				className={`w-full flex items-center gap-2 px-3 py-1.5 text-xs hover:bg-(--bg-hover) transition-colors`}
			>
				{language && (
					<span className="text-[10px] px-1.5 py-0.5 rounded bg-(--bg-hover) text-(--text-tertiary) font-mono uppercase">
						{language}
					</span>
				)}					<span className="text-(--text-tertiary)">{open ? t["action.hideCode"] : t["action.showCode"]}</span>
				<span className="flex-1" />
				<ChevronDown
					size={12}
					className={`text-(--text-tertiary) ${transitions.transform} ${open ? "rotate-180" : ""}`}
				/>
			</button>
			{open && (
				<pre className="px-3 py-2 text-xs font-mono leading-relaxed overflow-x-auto whitespace-pre-wrap break-all bg-(--bg-primary) text-(--text-primary) max-h-48 overflow-y-auto border-t border-(--border)">
					<code>{code}</code>
				</pre>
			)}
		</div>
	);
}
