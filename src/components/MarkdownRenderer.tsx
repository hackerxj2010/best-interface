import React from "react";
import { CodeBlock } from "./CodeBlock";

function renderInline(text: string, keyPrefix: string): React.ReactNode[] {
	const regex = /(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g;
	const parts = text.split(regex).filter((p) => p !== undefined && p !== "");
	return parts.map((part, i) => {
		const key = `${keyPrefix}-${i}`;
		if (/^\*\*[^*]+\*\*$/.test(part))
			return <strong key={key}>{part.slice(2, -2)}</strong>;
		if (/^\*[^*]+\*$/.test(part)) return <em key={key}>{part.slice(1, -1)}</em>;
		if (/^`[^`]+`$/.test(part))
			return (
				<code key={key} className="inline-code">
					{part.slice(1, -1)}
				</code>
			);
		const linkMatch = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
		if (linkMatch) {
			return (
				<a
					key={key}
					href={linkMatch[2]}
					target="_blank"
					rel="noreferrer"
					className="msg-link"
				>
					{linkMatch[1]}
				</a>
			);
		}
		return <React.Fragment key={key}>{part}</React.Fragment>;
	});
}

interface Props {
	content: string;
}

export function MarkdownRenderer({ content }: Props) {
	const lines = content.split("\n");
	const blocks: React.ReactNode[] = [];
	let i = 0;
	let listBuffer: { type: "ul" | "ol"; items: string[] } | null = null;

	const flushList = () => {
		if (listBuffer) {
			const items = listBuffer.items;
			if (listBuffer.type === "ul") {
				blocks.push(
					<ul key={`list-${blocks.length}`} className="msg-ul">
						{items.map((it, idx) => (
							<li key={idx}>
								{renderInline(it, `uli${blocks.length}-${idx}`)}
							</li>
						))}
					</ul>,
				);
			} else {
				blocks.push(
					<ol key={`list-${blocks.length}`} className="msg-ol">
						{items.map((it, idx) => (
							<li key={idx}>
								{renderInline(it, `oli${blocks.length}-${idx}`)}
							</li>
						))}
					</ol>,
				);
			}
			listBuffer = null;
		}
	};

	while (i < lines.length) {
		const line = lines[i];

		if (line.startsWith("```")) {
			const lang = line.slice(3).trim();
			const codeLines: string[] = [];
			i++;
			while (i < lines.length && !lines[i].startsWith("```")) {
				codeLines.push(lines[i]);
				i++;
			}
			i++;
			flushList();
			blocks.push(
				<CodeBlock
					key={`code-${blocks.length}`}
					lang={lang}
					code={codeLines.join("\n")}
				/>,
			);
			continue;
		}

		const headingMatch = line.match(/^(#{1,3})\s+(.*)/);
		if (headingMatch) {
			flushList();
			const level = headingMatch[1].length;
			const cls =
				level === 1 ? "text-base" : level === 2 ? "text-sm" : "text-xs";
			blocks.push(
				<div key={`h-${blocks.length}`} className={`msg-heading ${cls}`}>
					{renderInline(headingMatch[2], `h${blocks.length}`)}
				</div>,
			);
			i++;
			continue;
		}

		const ulMatch = line.match(/^[-*]\s+(.*)/);
		if (ulMatch) {
			if (!listBuffer || listBuffer.type !== "ul") {
				flushList();
				listBuffer = { type: "ul", items: [] };
			}
			listBuffer.items.push(ulMatch[1]);
			i++;
			continue;
		}

		const olMatch = line.match(/^\d+\.\s+(.*)/);
		if (olMatch) {
			if (!listBuffer || listBuffer.type !== "ol") {
				flushList();
				listBuffer = { type: "ol", items: [] };
			}
			listBuffer.items.push(olMatch[1]);
			i++;
			continue;
		}

		if (line.trim() === "") {
			flushList();
			i++;
			continue;
		}

		flushList();
		const paraLines: string[] = [];
		while (
			i < lines.length &&
			lines[i].trim() !== "" &&
			!lines[i].startsWith("```") &&
			!/^[-*]\s+/.test(lines[i]) &&
			!/^\d+\.\s+/.test(lines[i]) &&
			!/^#{1,3}\s+/.test(lines[i])
		) {
			paraLines.push(lines[i]);
			i++;
		}
		blocks.push(
			<p key={`p-${blocks.length}`} className="msg-paragraph">
				{paraLines.map((pl, idx) => (
					<React.Fragment key={idx}>
						{renderInline(pl, `p${blocks.length}-${idx}`)}
						{idx < paraLines.length - 1 && <br />}
					</React.Fragment>
				))}
			</p>,
		);
	}
	flushList();
	return <>{blocks}</>;
}
