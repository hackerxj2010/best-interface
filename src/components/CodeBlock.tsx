import { CheckCheck, Copy } from "lucide-react";
import React, { useState } from "react";
import { cardStyles, transitions } from "../design-system";
import { useI18n } from "../i18n";
import { Button } from "./Button";

interface Props {
	lang: string;
	code: string;
}

export function CodeBlock({ lang, code }: Props) {
	const [copied, setCopied] = useState(false);
	const { t } = useI18n();

	const copy = async () => {
		try {
			await navigator.clipboard.writeText(code);
		} catch {
			/* ignore */
		}
		setCopied(true);
		setTimeout(() => setCopied(false), 1500);
	};

	return (
		<div
			className={`my-2 overflow-hidden ${cardStyles.base} ${transitions.default} animate-fade-in`}
		>
			<div className="flex items-center justify-between px-3 py-1.5 text-xs bg-(--bg-hover) text-(--text-tertiary) transition-colors duration-150">
				<span className="font-mono font-medium">{lang || "text"}</span>
				<Button variant="tertiary" size="sm" onClick={copy} className="gap-1">
					{copied ? <CheckCheck size={13} /> : <Copy size={13} />}
					{copied ? t["codeBlock.copied"] : t["codeBlock.copy"]}
				</Button>
			</div>
			<pre
				className="p-3 overflow-x-auto text-[13px] leading-relaxed font-mono bg-(--bg-primary) text-(--text-primary)"
				style={{ margin: 0 }}
			>
				<code>{code}</code>
			</pre>
		</div>
	);
}
