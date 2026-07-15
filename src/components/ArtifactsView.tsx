import { Blocks } from "lucide-react";
import React, { useMemo } from "react";
import {
	cardStyles,
	focusRing,
	surfaceStyles,
	transitions,
	typography,
} from "../design-system";
import type { Conversation } from "../types";

export function extractCodeBlocks(conversations: Conversation[]) {
	const out: {
		id: string;
		conversationId: string;
		conversationTitle: string;
		lang: string;
		code: string;
	}[] = [];
	for (const conv of conversations) {
		for (const msg of conv.messages) {
			if (msg.role !== "assistant") continue;
			const re = /```(\w*)\n([\s\S]*?)```/g;
			let m: RegExpExecArray | null;
			while ((m = re.exec(msg.content))) {
				const code = m[2].trim();
				if (code.length < 3) continue;
				out.push({
					id: `${msg.id}-${out.length}`,
					conversationId: conv.id,
					conversationTitle: conv.title,
					lang: m[1] || "text",
					code,
				});
			}
		}
	}
	return out;
}

interface Props {
	conversations: Conversation[];
	onView: (id: string) => void;
}

export function ArtifactsView({ conversations, onView }: Props) {
	const artifacts = useMemo(
		() => extractCodeBlocks(conversations),
		[conversations],
	);

	return (
		<div className={surfaceStyles.page}>
			<div className={surfaceStyles.pageMaxWidth}>
				<h2 className={`${typography.h1} mb-1`}>Artéfacts</h2>
				<p className="text-sm mb-5 text-(--text-tertiary)">
					Les blocs de code générés dans vos discussions apparaissent
					automatiquement ici.
				</p>

				<div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
					{artifacts.map((a) => (
						<button
							key={a.id}
							onClick={() => onView(a.id)}
							className={`text-left p-4 ${cardStyles.base} ${cardStyles.hover} ${focusRing} ${transitions.default}`}
						>
							<div className="flex items-center gap-2 mb-2">
								<Blocks size={15} className="text-(--accent)" />
								<span className="text-xs font-mono px-1.5 py-0.5 rounded-sm bg-(--bg-hover) text-(--text-secondary)">
									{a.lang}
								</span>
							</div>
							<pre
								className="text-xs font-mono overflow-hidden line-clamp-4 text-(--text-secondary)"
								style={{ maxHeight: 72 }}
							>
								{a.code.slice(0, 220)}
							</pre>
							<div className="text-xs mt-2 truncate text-(--text-tertiary)">
								depuis « {a.conversationTitle} »
							</div>
						</button>
					))}
				</div>

				{artifacts.length === 0 && (
					<div className="text-sm text-center py-16 text-(--text-tertiary)">
						Aucun artéfact pour le moment. Demandez du code à l'assistant pour
						en voir apparaître ici.
					</div>
				)}
			</div>
		</div>
	);
}
