import {
	AlertCircle,
	CheckCheck,
	ChevronDown,
	Code2,
	FileEdit,
	FileText,
	GitBranch,
	Globe,
	Search,
	Terminal,
} from "lucide-react";
import React, { useState } from "react";
import { useI18n } from "../i18n";

export interface ToolCallDisplay {
	toolUseId: string;
	toolName: string;
	toolInput: Record<string, unknown>;
	result?: string;
	isRunning: boolean;
	error?: boolean;
}

interface Props {
	tool: ToolCallDisplay;
}

function getToolIcon(name: string) {
	const lower = name.toLowerCase();
	if (
		lower.includes("bash") ||
		lower.includes("terminal") ||
		lower.includes("shell") ||
		lower.includes("exec")
	) {
		return <Terminal size={14} />;
	}
	if (lower.includes("read") || lower.includes("view") || lower.includes("cat"))
		return <FileText size={14} />;
	if (
		lower.includes("write") ||
		lower.includes("edit") ||
		lower.includes("create") ||
		lower.includes("patch")
	) {
		return <FileEdit size={14} />;
	}
	if (
		lower.includes("glob") ||
		lower.includes("grep") ||
		lower.includes("search")
	)
		return <Search size={14} />;
	if (lower.includes("git")) return <GitBranch size={14} />;
	if (
		lower.includes("web") ||
		lower.includes("fetch") ||
		lower.includes("http") ||
		lower.includes("url")
	) {
		return <Globe size={14} />;
	}
	return <Code2 size={14} />;
}

function formatToolInput(
	toolName: string,
	input: Record<string, unknown>,
): string {
	const lower = toolName.toLowerCase();
	if (
		lower.includes("bash") ||
		lower.includes("shell") ||
		lower.includes("exec")
	) {
		return (
			(input.command as string) ||
			(input.cmd as string) ||
			JSON.stringify(input, null, 2)
		);
	}
	if (
		lower.includes("read") ||
		lower.includes("write") ||
		lower.includes("edit") ||
		lower.includes("create")
	) {
		const path =
			(input.path as string) ||
			(input.file_path as string) ||
			(input.filePath as string) ||
			"";
		return path || Object.keys(input).join(", ");
	}
	return JSON.stringify(input, null, 2);
}

export function ToolCallBlock({ tool }: Props) {
	const [collapsed, setCollapsed] = useState(true);
	const { t } = useI18n();
	const inputStr = formatToolInput(tool.toolName, tool.toolInput);
	const isBash =
		tool.toolName.toLowerCase().includes("bash") ||
		tool.toolName.toLowerCase().includes("shell");
	const isFileOp =
		tool.toolName.toLowerCase().includes("read") ||
		tool.toolName.toLowerCase().includes("write") ||
		tool.toolName.toLowerCase().includes("edit") ||
		tool.toolName.toLowerCase().includes("create");

	return (
		<div
			className={`rounded-xl border overflow-hidden animate-fade-in shadow-sm ${
				tool.isRunning
					? "border-(--accent)"
					: tool.error
					? "border-(--danger)"
					: "border-(--border)"
			}`}
			style={{ opacity: tool.isRunning ? 1 : 0.9 }}
		>
			<button
				onClick={() => setCollapsed(!collapsed)}					className={`w-full flex items-center gap-2 px-4 py-2.5 text-xs font-semibold hover:bg-(--bg-hover) transition-colors ${collapsed ? "rounded-xl" : "rounded-t-xl"}`}
				style={{ color: "var(--text-secondary)" }}
				aria-expanded={!collapsed}
			>
				<span style={{ color: "var(--accent)" }}>
					{getToolIcon(tool.toolName)}
				</span>
				<span
					className="font-semibold"
					style={{ color: "var(--text-primary)" }}
				>
					{tool.toolName}
				</span>
				<span className="flex-1" />
				{tool.isRunning ? (
					<span
						className="flex items-center gap-1.5"
						style={{ color: "var(--accent)" }}
					>
						<span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
						<span>{t["tool.running"]}</span>
					</span>
				) : tool.error ? (
					<span
						className="flex items-center gap-1"
						style={{ color: "var(--danger)" }}
					>
						<AlertCircle size={13} /> {t["tool.failed"]}
					</span>
				) : (
					<span
						className="flex items-center gap-1"
						style={{ color: "var(--success)" }}
					>
						<CheckCheck size={13} /> {t["tool.finished"]}
					</span>
				)}
				<ChevronDown
					size={13}
					className={`transition-transform duration-200 ${collapsed ? "-rotate-90" : "rotate-0"}`}
					style={{ color: "var(--text-tertiary)" }}
				/>
			</button>

			{!collapsed && (					<div className="border-t border-(--border) rounded-b-xl">
					<div className="px-4 py-2">
						<div className="text-[10px] uppercase tracking-wide mb-1 font-semibold text-(--text-tertiary)">
							{isBash ? t["tool.command"] : isFileOp ? t["tool.file"] : t["tool.input"]}
						</div>
						<pre
							className="text-xs font-mono leading-relaxed overflow-x-auto whitespace-pre-wrap break-all rounded-lg p-2"
							style={{
								background: "var(--bg-hover)",
								color: "var(--text-primary)",
								maxHeight: 160,
							}}
						>
							{inputStr}
						</pre>
					</div>

					{tool.result && (
						<div className="px-4 pb-2">
							<div className="text-[10px] uppercase tracking-wide mb-1 font-semibold text-(--text-tertiary)">
								{t["tool.result"]}
							</div>
							<pre
								className="text-xs font-mono leading-relaxed overflow-x-auto whitespace-pre-wrap break-all rounded-lg p-2"
								style={{
									background: "var(--bg-hover)",
									color: tool.error ? "var(--danger)" : "var(--text-secondary)",
									maxHeight: 200,
								}}
							>
								{tool.result.length > 2000
									? tool.result.slice(0, 2000) + "... (" + t["global.truncated"] + ")"
									: tool.result}
							</pre>
						</div>
					)}
				</div>
			)}
		</div>
	);
}
