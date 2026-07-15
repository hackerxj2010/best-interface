import {
	CheckCircle2,
	ChevronDown,
	ChevronRight,
	Circle,
	FileText,
	Loader2,
	MessageSquare,
	Sparkle,
} from "lucide-react";
import { useState } from "react";
import type { FileCardData } from "./FileCard";
import { FileCard } from "./FileCard";

export interface DispatchStep {
	id: string;
	icon: "thinking" | "file" | "edit" | "check" | "loading";
	label: string;
	detail?: string;
	fileTag?: string;
	status: "pending" | "running" | "completed" | "failed";
}

export interface DispatchData {
	header?: string;
	steps: DispatchStep[];
	summaryText?: string;
	files?: FileCardData[];
	onDownload?: (file: FileCardData) => void;
}

interface Props {
	dispatch: DispatchData;
}

function getStepIcon(step: DispatchStep) {
	if (step.status === "completed") {
		return <CheckCircle2 size={14} className="text-(--success)" />;
	}
	if (step.status === "failed") {
		return <Circle size={14} className="text-(--danger)" />;
	}
	if (step.status === "running") {
		return <Loader2 size={14} className="text-(--accent) animate-spin" />;
	}

	switch (step.icon) {
		case "thinking":
			return <MessageSquare size={14} className="text-(--text-tertiary)" />;
		case "file":
		case "edit":
			return <FileText size={14} className="text-(--text-tertiary)" />;
		case "check":
			return <CheckCircle2 size={14} className="text-(--success)" />;
		case "loading":
			return <Loader2 size={14} className="text-(--accent) animate-spin" />;
		default:
			return <Circle size={14} className="text-(--text-tertiary)" />;
	}
}

export function DispatchBlock({ dispatch }: Props) {
	const [isExpanded, setIsExpanded] = useState(true);

	return (
		<div className="my-3 animate-fade-in">
			{/* Header */}
			{dispatch.header && (
				<div className="flex items-center gap-2 mb-2">
					<Sparkle size={14} className="text-(--accent)" />
					<span className="text-sm font-medium text-(--text-primary)">
						{dispatch.header}
					</span>
				</div>
			)}

			{/* Timeline */}
			<div
				className="rounded-xl border border-(--border) bg-(--bg-primary) shadow-sm overflow-hidden"
			>
				<button
					onClick={() => setIsExpanded(!isExpanded)}
					className="w-full flex items-center gap-2 px-4 py-2.5 text-xs font-semibold hover:bg-(--bg-hover) transition-colors rounded-t-xl"
					aria-expanded={isExpanded}
				>
					<span className="text-(--text-secondary)">
						{isExpanded ? (
							<ChevronDown size={12} />
						) : (
							<ChevronRight size={12} />
						)}
					</span>
					<span className="flex-1 text-left text-(--text-secondary)">
						{dispatch.steps.length} étape(s)
					</span>
					{dispatch.steps.every((s) => s.status === "completed") && (
						<span className="text-(--success) text-[10px] font-medium px-2 py-0.5 rounded-full bg-(--success)/10">
							Terminé
						</span>
					)}
				</button>

				{isExpanded && (
					<div className="px-4 pb-3 rounded-b-xl">
						<div className="border-l-2 border-(--border) ml-[9px]">
							{dispatch.steps.map((step) => (
								<div
									key={step.id}
									className="relative pl-4 py-1.5 first:pt-0 last:pb-0"
								>
									{/* Timeline dot */}
									<div
										className="absolute flex items-center justify-center"
										style={{
											left: "-9px",
											top: "4px",
										}}
									>
										<div
											className="w-4 h-4 rounded-full flex items-center justify-center"
											style={{ background: "var(--bg-primary)" }}
										>
											{getStepIcon(step)}
										</div>
									</div>

									{/* Step content */}
									<div className="ml-1">
										<div className="text-xs text-(--text-secondary)">
											{step.label}
										</div>
										{step.detail && (
											<div className="text-[10px] text-(--text-tertiary) mt-0.5">
												{step.detail}
											</div>
										)}
										{step.fileTag && (
											<span className="inline-block mt-1 px-2 py-0.5 text-[10px] font-mono bg-(--bg-hover) text-(--text-tertiary) rounded-md">
												{step.fileTag}
											</span>
										)}
									</div>
								</div>
							))}
						</div>
					</div>
				)}
			</div>

			{/* Summary text */}
			{dispatch.summaryText && (
				<div className="mt-2 text-sm text-(--text-secondary) leading-relaxed">
					{dispatch.summaryText}
				</div>
			)}

			{/* File cards */}
			{dispatch.files && dispatch.files.length > 0 && (
				<div className="mt-3 space-y-2">
					{dispatch.files.map((file) => (
						<FileCard
							key={file.fileName}
							file={file}
							onDownload={dispatch.onDownload}
						/>
					))}
				</div>
			)}
		</div>
	);
}
