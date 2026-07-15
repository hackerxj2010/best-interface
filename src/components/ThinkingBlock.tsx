import {
	Check,
	ChevronDown,
	ChevronRight,
	Circle,
	Sparkle,
	X,
} from "lucide-react";
import React, { useState } from "react";
import { focusRing } from "../design-system";
import { useI18n } from "../i18n";

export interface ThinkingStep {
	label: string;
	detail?: string;
	status: "pending" | "thinking" | "completed" | "failed";
	startedAt: number;
	completedAt?: number;
	children?: ThinkingStep[];
}

interface Props {
	steps: ThinkingStep[];
	isThinking: boolean;
	currentThought?: string;
	onToggle?: (expanded: boolean) => void;
}

export function ThinkingBlock({
	steps,
	isThinking,
	currentThought,
	onToggle,
}: Props) {
	const [expanded, setExpanded] = useState(true);

	const handleToggle = () => {
		const next = !expanded;
		setExpanded(next);
		onToggle?.(next);
	};

	const completedSteps = steps.filter((s) => s.status === "completed").length;
	const totalSteps = steps.length;
	const { t } = useI18n();

	return (
		<div className="mt-2 transition-all duration-200">
			<button
				onClick={handleToggle}
				className={`flex items-center gap-2 py-1.5 text-(--text-secondary) transition-colors duration-150 ${focusRing} rounded-lg px-2 -mx-2 hover:bg-(--bg-hover)`}
				aria-expanded={expanded}
			>
				{isThinking ? (
					<span className="inline-flex gap-0.5">
						<span className="w-1 h-1 rounded-full animate-pulse bg-(--accent)" />
						<span
							className="w-1 h-1 rounded-full animate-pulse bg-(--accent)"
							style={{ animationDelay: "0.15s" }}
						/>
						<span
							className="w-1 h-1 rounded-full animate-pulse bg-(--accent)"
							style={{ animationDelay: "0.3s" }}
						/>
					</span>
				) : (
					<Sparkle size={13} className="text-(--accent)" />
				)}
				<span className="text-xs font-medium">
					{isThinking
						? t["chat.thinkingLabel"]
						: steps.length > 0
						? t["chat.thinkingDone"]
						: t["chat.thinking"]}
				</span>
				{steps.length > 0 && (
					<span className="text-[10px] font-semibold text-(--text-tertiary)">
						{completedSteps}/{totalSteps}
					</span>
				)}
				{expanded ? (
					<ChevronDown size={12} className="text-(--text-tertiary)" />
				) : (
					<ChevronRight size={12} className="text-(--text-tertiary)" />
				)}
			</button>

			{expanded && (
				<div className="mt-1 space-y-1">
					{currentThought && (
						<div className="text-xs px-3 py-2 border-l-2 border-(--accent) rounded-r-lg bg-(--bg-hover) text-(--text-secondary) animate-fade-in transition-all duration-150">
							<div className="whitespace-pre-wrap break-words">
								{currentThought}
							</div>
						</div>
					)}

					{steps.map((step, i) => (
						<ThinkingStepRow key={i} step={step} depth={0} />
					))}

					{steps.length === 0 && !isThinking && (
						<div className="text-[10px] py-1 font-semibold text-(--text-tertiary)">
							{t["chat.thinkingLabel"]}
						</div>
					)}
				</div>
			)}
		</div>
	);
}

function StatusIcon({ status }: { status: ThinkingStep["status"] }) {
	if (status === "completed") {
		return (
			<span className="inline-flex items-center justify-center w-3 h-3 rounded-full bg-(--success)">
				<Check size={8} className="text-white" strokeWidth={3} />
			</span>
		);
	}
	if (status === "failed") {
		return (
			<span className="inline-flex items-center justify-center w-3 h-3 rounded-full bg-(--danger)">
				<X size={8} className="text-white" strokeWidth={3} />
			</span>
		);
	}
	return (
		<Circle
			size={8}
			className="text-(--accent) fill-(--accent) animate-pulse"
		/>
	);
}

function ThinkingStepRow({
	step,
	depth,
}: { step: ThinkingStep; depth: number }) {
	const [expanded, setExpanded] = useState(true);
	const hasChildren = step.children && step.children.length > 0;

	const duration = step.completedAt
		? Math.round((step.completedAt - step.startedAt) / 1000)
		: step.status !== "pending"
		? Math.round((Date.now() - step.startedAt) / 1000)
		: 0;

	return (
		<div style={{ marginLeft: depth * 12 }}>
			<div
				className={`flex items-start gap-2 py-1 transition-colors duration-150 font-normal rounded-lg px-2 -mx-2 ${hasChildren ? "cursor-pointer hover:bg-(--bg-hover)" : ""}`}
				onClick={() => hasChildren && setExpanded(!expanded)}
			>
				<div className="mt-0.5 shrink-0">
					<StatusIcon status={step.status} />
				</div>
				<div className="flex-1 min-w-0">
					<div className="flex items-center gap-1.5">
						<span
							className={`text-xs truncate ${step.status === "failed" ? "text-(--danger)" : "text-(--text-secondary)"}`}
						>
							{step.label}
						</span>
						{duration > 0 && (
							<span className="text-[10px] shrink-0 font-semibold text-(--text-tertiary)">
								{duration}s
							</span>
						)}
					</div>
					{step.detail && (
						<div className="text-[10px] mt-0.5 font-semibold text-(--text-tertiary)">
							{step.detail}
						</div>
					)}
				</div>
			</div>

			{hasChildren && expanded && (
				<div className="ml-2 border-l border-(--border) pl-2">
					{step.children!.map((child, j) => (
						<ThinkingStepRow key={j} step={child} depth={depth + 1} />
					))}
				</div>
			)}
		</div>
	);
}
