import { Check, ChevronRight, Download, Globe, Trash2 } from "lucide-react";
import React from "react";
import { useI18n } from "../i18n";
import { LANGUAGE_FLAGS, LANGUAGE_LABELS, type Language } from "../i18n/types";
import { transitions, typography } from "../design-system";
import { THEMES, THEME_ORDER } from "../themes";
import type { AppSettings, Profile } from "../types";
import { Button } from "./Button";
import { Card } from "./Card";
import { Input, Select } from "./Input";
import { Modal } from "./Modal";

const MODELS = ["Opus 4.8", "Sonnet 5", "Haiku 4.5"];
const LANGUAGES: Language[] = ["en", "fr", "es", "pt", "ru", "zh", "uk", "ja"];

type SettingsTab = "theme" | "language" | "profile" | "data";

interface Props {
	open: boolean;
	onClose: () => void;
	tab: string;
	setTab: (t: string) => void;
	theme: string;
	setTheme: (t: string) => void;
	settings: AppSettings;
	setSettings: (s: AppSettings | ((prev: AppSettings) => AppSettings)) => void;
	profile: Profile;
	setProfile: (p: Profile | ((prev: Profile) => Profile)) => void;
	onExportData: () => void;
	onResetData: () => void;
}

export function SettingsModal({
	open,
	onClose,
	tab,
	setTab,
	theme,
	setTheme,
	settings,
	setSettings,
	profile,
	setProfile,
	onExportData,
	onResetData,
}: Props) {
	const { t, lang, setLang } = useI18n();
	if (!open) return null;

	const TABS: { id: SettingsTab; label: string }[] = [
		{ id: "theme", label: t["settings.theme"] },			{ id: "language", label: t["settings.language"] },
		{ id: "profile", label: t["settings.profile"] },
		{ id: "data", label: t["settings.data"] },
	];

	return (
		<Modal title={t["settings.title"]} onClose={onClose} width="max-w-xl">
			<div className="flex gap-1 mb-5 border-b border-(--border) pb-3 flex-wrap">
				{TABS.map((tabItem) => (
					<Button
						key={tabItem.id}
						variant={tab === tabItem.id ? "secondary" : "tertiary"}
						size="sm"
						onClick={() => setTab(tabItem.id)}
					>
						{tabItem.label}
					</Button>
				))}
			</div>

			{tab === "theme" && (
				<div className="flex flex-col gap-6">
					<div>
						<h3 className={`${typography.label} mb-3 text-(--text-primary)`}>
							{t["settings.theme"]}
						</h3>
						<div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-5">
							{THEME_ORDER.map((id) => {
								const th = THEMES[id];
								const selected = theme === id;
								const v = th.vars;
								return (
									<button
										key={id}
										onClick={() => setTheme(id)}
										className={`
                      group rounded-lg border overflow-hidden text-left transition-all duration-150
                      hover:border-(--border-strong)
                      focus:outline-none focus-visible:ring-2 focus-visible:ring-(--accent)/50 focus-visible:ring-offset-1 focus-visible:ring-offset-(--bg-elevated)
                      ${selected ? "border-(--accent) shadow-[var(--shadow-glow)]" : "border-(--border)"}
                    `}
										style={{ borderWidth: selected ? 2 : 1 }}
										aria-pressed={selected}
									>
										{/* Mini UI mockup */}
										<div
											className="h-16 flex p-1.5 gap-1.5"
											style={{ background: v["--bg-primary"] }}
										>
											{/* sidebar */}
											<div
												className="w-1/3 rounded-[3px] flex flex-col gap-1 p-1"
												style={{
													background: v["--bg-sidebar"],
													border: `1px solid ${v["--border"]}`,
												}}
											>
												<div
													className="h-1 w-full rounded-full"
													style={{ background: v["--accent"] }}
												/>
												<div
													className="h-1 w-3/4 rounded-full"
													style={{ background: v["--text-tertiary"] }}
												/>
												<div
													className="h-1 w-2/3 rounded-full"
													style={{ background: v["--text-tertiary"] }}
												/>
											</div>
											{/* content */}
											<div
												className="flex-1 rounded-[3px] flex flex-col justify-between p-1.5"
												style={{
													background: v["--bg-elevated"],
													border: `1px solid ${v["--border"]}`,
												}}
											>
												<div className="flex flex-col gap-1">
													<div
														className="h-1 w-full rounded-full"
														style={{ background: v["--text-secondary"] }}
													/>
													<div
														className="h-1 w-4/5 rounded-full"
														style={{ background: v["--text-tertiary"] }}
													/>
												</div>
												<div className="flex items-center gap-1">
													<div
														className="h-2.5 w-6 rounded-[2px]"
														style={{ background: v["--accent"] }}
													/>
													<div
														className="h-2.5 w-4 rounded-[2px]"
														style={{
															background: v["--bg-hover"],
															border: `1px solid ${v["--border-strong"]}`,
														}}
													/>
												</div>
											</div>
										</div>
										<div className="px-2.5 py-2 text-xs flex items-center justify-between bg-(--bg-elevated) border-t border-(--border)">
											<span className="truncate text-(--text-primary) font-medium">
												{th.label}
											</span>
											{selected && (
												<Check size={12} className="text-(--accent) shrink-0" />
											)}
										</div>
									</button>
								);
							})}
						</div>
					</div>

					<div>
						<h3 className={`${typography.label} mb-3 text-(--text-primary)`}>
							{t["settings.fontSize"]}
						</h3>
						<div className="flex gap-2">
							{(["sm", "md", "lg"] as const).map((s) => (
								<Button
									key={s}
									variant={settings.fontSize === s ? "secondary" : "tertiary"}
									size="sm"
									onClick={() => setSettings((st) => ({ ...st, fontSize: s }))}
									aria-pressed={settings.fontSize === s}
								>
									{s === "sm"
										? t["settings.fontSize.sm"]
										: s === "md"
											? t["settings.fontSize.md"]
											: t["settings.fontSize.lg"]}
								</Button>
							))}
						</div>
					</div>
				</div>
			)}

			{tab === "language" && (
				<div className="flex flex-col gap-4">
					<div>
						<h3 className={`${typography.label} mb-3 text-(--text-primary)`}>
							{t["settings.languageLabel"]}
						</h3>
						<div className="grid grid-cols-2 gap-2">
							{LANGUAGES.map((l) => {
								const selected = lang === l;
								return (
									<button
										key={l}
										onClick={() => setLang(l)}
										className={`
											flex items-center gap-2.5 px-3 py-2.5 rounded-lg border text-left text-sm transition-all duration-150
											${selected
												? "border-(--accent) bg-(--accent)/5 text-(--text-primary)"
												: "border-(--border) bg-(--bg-elevated) text-(--text-secondary) hover:border-(--border-strong) hover:bg-(--bg-hover)"
											}
											focus:outline-none focus-visible:ring-2 focus-visible:ring-(--accent)/50
										`}
									>
										<span className="text-lg">{LANGUAGE_FLAGS[l]}</span>
										<span className="flex-1 font-medium">
											{LANGUAGE_LABELS[l]}
										</span>
										{selected && (
											<Check size={14} className="text-(--accent) shrink-0" />
										)}
									</button>
								);
							})}
						</div>
					</div>
				</div>
			)}

			{tab === "profile" && (
				<div className="flex flex-col gap-4">
					<div>
						<label
							className={`${typography.label} mb-1.5 text-(--text-primary)`}
							htmlFor="profile-name"
						>
								{t["settings.displayName"]}
						</label>
						<Input
							id="profile-name"
							value={profile.name}
							onChange={(e) =>
								setProfile((p) => ({ ...p, name: e.target.value }))
							}
						/>
					</div>
					<div>
						<label
							className={`${typography.label} mb-1.5 text-(--text-primary)`}
							htmlFor="profile-model"
						>
								{t["settings.defaultModel"]}
						</label>
						<Select
							id="profile-model"
							value={settings.model}
							onChange={(e) =>
								setSettings((s) => ({ ...s, model: e.target.value }))
							}
						>
							{MODELS.map((m) => (
								<option key={m} value={m}>
									{m}
								</option>
							))}
						</Select>
					</div>
				</div>
			)}

			{tab === "data" && (
				<div className="flex flex-col gap-2">
					<Button
						variant="secondary"
						size="md"
						onClick={onExportData}
						className="w-full justify-between"
					>
						<span className="flex items-center gap-2">
							<Download size={15} /> {t["settings.exportData"]}
						</span>
						<ChevronRight size={15} className="text-(--text-tertiary)" />
					</Button>
					<Button
						variant="destructive"
						size="md"
						onClick={() => {
							if (window.confirm(t["settings.resetConfirm"]))
								onResetData();
						}}
						className="w-full justify-between"
					>
						<span className="flex items-center gap-2">
							<Trash2 size={15} /> {t["settings.resetData"]}
						</span>
						<ChevronRight size={15} />
					</Button>
				</div>
			)}
		</Modal>
	);
}
