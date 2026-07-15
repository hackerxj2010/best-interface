import { Sparkle } from "lucide-react";
import type React from "react";
import { typography, transitions } from "../design-system";
import { useI18n } from "../i18n";
import { Button } from "./Button";
import { ComposerBox } from "./ComposerBox";

interface Props {
	name: string;
	input: string;
	setInput: (v: string) => void;
	onSend: () => void;
	disabled: boolean;
	isSending: boolean;
	attachedFiles: string[];
	removeAttachedFile: (n: string) => void;
	textareaRef: React.RefObject<HTMLTextAreaElement>;
	model: string;
	thinkingMode: string;
	setModel: (m: string) => void;
	setThinkingMode: (m: string) => void;
	onPickFile: () => void;
	onDrive: () => void;
	onTemplate: (t: string) => void;
	isRecording: boolean;
	onMic: () => void;
	onVoiceMode: () => void;
	onQuickAction: (id: string, prompt: string | null) => void;
	freeNoticeActive: boolean;
	freeResetAt: number | null;
	onUpgradeOpen: (reason?: string) => void;
}

const QUICK_ACTIONS: { id: string; labelKey: string; promptKey: string | null }[] = [
	{ id: "write", labelKey: "home.quickWrite", promptKey: "home.promptWrite" },
	{ id: "learn", labelKey: "home.quickLearn", promptKey: "home.promptLearn" },
	{ id: "code", labelKey: "home.quickCode", promptKey: "home.promptCode" },
	{ id: "life", labelKey: "home.quickLife", promptKey: "home.promptLife" },
	{ id: "drive", labelKey: "home.quickDrive", promptKey: null },
];

export function HomeScreen(props: Props) {
	const {
		name, input, setInput, onSend, disabled, isSending,
		attachedFiles, removeAttachedFile, textareaRef,
		model, thinkingMode, setModel, setThinkingMode,
		onPickFile, onDrive, onTemplate,
		isRecording, onMic, onVoiceMode,
		onQuickAction,
		freeNoticeActive, freeResetAt, onUpgradeOpen,
	} = props;
	const { t, lang } = useI18n();

	const LOCALE_BY_LANG: Record<string, string> = {
		fr: "fr-FR", en: "en-US", es: "es-ES", pt: "pt-BR",
		ru: "ru-RU", zh: "zh-CN", uk: "uk-UA", ja: "ja-JP",
	};

	function formatClock(ts: number): string {
		return new Date(ts).toLocaleTimeString(LOCALE_BY_LANG[lang] || "en-US", {
			hour: "2-digit", minute: "2-digit",
		});
	}

	return (
		<div className="flex-1 flex flex-col items-center justify-center px-4 overflow-hidden">
			<div className="w-full max-w-[640px] flex flex-col items-center">
				{/* Greeting */}
				<div className="flex items-center gap-3 mb-8">
					<div className="w-8 h-8 rounded-full bg-(--accent) text-(--accent-text) flex items-center justify-center shadow-md shadow-(--accent)/20">
						<Sparkle size={16} strokeWidth={2} />
					</div>
					<h1 className={`text-[22px] sm:text-[26px] font-light tracking-tight text-(--text-primary) leading-[1.25]`}>
						{t["home.greeting"]}, {name}.
					</h1>
				</div>

				{/* Composer — centered, prominent */}
        <div className="w-full">
					<ComposerBox
						value={input}
						onChange={setInput}
						onSend={onSend}
						disabled={disabled}
						isSending={isSending}
						attachedFiles={attachedFiles}
						removeAttachedFile={removeAttachedFile}
						textareaRef={textareaRef}
						model={model}
						thinkingMode={thinkingMode}
						setModel={setModel}
						setThinkingMode={setThinkingMode}
						onPickFile={onPickFile}
						onDrive={onDrive}
						onTemplate={onTemplate}
						isRecording={isRecording}
						onMic={onMic}
						onVoiceMode={onVoiceMode}
						placeholder={t["home.howCanIHelp"]}
						compact
					/>
				</div>

				{/* Free notice */}
				{freeNoticeActive && (
					<div className="mt-4 w-full flex flex-col sm:flex-row items-center justify-between gap-2 px-3 py-2 text-[12px] text-(--text-secondary) rounded-lg border border-(--border) bg-(--bg-elevated)">
						<span>
							{t["home.freeLimit"]}{" "}
							{freeResetAt ? formatClock(freeResetAt) : ""}.
						</span>
						<Button variant="primary" size="sm" onClick={() => onUpgradeOpen()}
							className="!px-3 !py-1 !text-[11px] !h-7">
							{t["home.upgrade"]}
						</Button>
					</div>
				)}

				{/* Quick actions */}
				<div className="flex flex-wrap items-center justify-center gap-2 mt-6">
					{QUICK_ACTIONS.map((a) => (
						<Button
							key={a.id}
							variant="secondary"
							size="sm"
							onClick={() => onQuickAction(
								a.id,
								a.promptKey ? t[a.promptKey as keyof typeof t] : null,
							)}
							className="rounded-full !px-4 !py-1.5 !text-[12px] !h-8 border-(--border) text-(--text-secondary) hover:text-(--text-primary)"
						>
							{t[a.labelKey as keyof typeof t]}
						</Button>
					))}
				</div>
			</div>
		</div>
	);
}
