import {
	Download as DownloadIcon,
	FileText,
	MessageSquare,
	PanelLeft,
	Star,
	Trash2,
} from "lucide-react";
import type React from "react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { I18nProvider, useI18n } from "./i18n";
import type { Language } from "./i18n";
import { ArtifactsView, extractCodeBlocks } from "./components/ArtifactsView";
import { Button } from "./components/Button";
import { ChatView } from "./components/ChatView";
import { CodeBlock } from "./components/CodeBlock";
import { CodeSpaceView } from "./components/CodeSpaceView";
import { ComposerBox } from "./components/ComposerBox";
import { DiscussionsView } from "./components/DiscussionsView";
import { HomeScreen } from "./components/HomeScreen";
import { Input } from "./components/Input";
import { Modal } from "./components/Modal";
import { ProjectView } from "./components/ProjectView";
import { SettingsModal } from "./components/SettingsModal";
import { Sidebar } from "./components/Sidebar";
import { Toast } from "./components/Toast";
import type { ToolCallDisplay } from "./components/ToolCallBlock";
import { UpgradeModal } from "./components/UpgradeModal";
import { ScenarioTest } from "./components/ScenarioTest";
import { VoiceModal } from "./components/VoiceModal";
import { cardStyles, transitions } from "./design-system";
import { useConversations } from "./hooks/useConversations";
import { nowTs, uid, useLocalStorage } from "./hooks/useLocalStorage";
import { useWebSocketChat } from "./hooks/useWebSocketChat";
import { THEMES } from "./themes";
import type {
	AppSettings,
	Conversation,
	FreeStats,
	Profile,
	ProjectItem,
	ToastItem,
	ViewId,
} from "./types";

const DEFAULT_SETTINGS: AppSettings = {
	model: "Sonnet 5",
	thinkingMode: "Moyen",
	fontSize: "md",
	lang: "fr" as Language,
};
const DEFAULT_FREE_STATS: FreeStats = { used: 0, resetAt: null };
const DEFAULT_SESSION_ID = "session-" + uid();
const DEFAULT_THEME = "claude-dark";


const LANG_LOCALE_MAP: Record<string, string> = {
	fr: "fr-FR",
	en: "en-US",
	es: "es-ES",
	pt: "pt-BR",
	ru: "ru-RU",
	zh: "zh-CN",
	uk: "uk-UA",
	ja: "ja-JP",
	de: "de-DE",
	ko: "ko-KR",
	ar: "ar-SA",
	it: "it-IT",
};

function formatClock(ts: number, locale: string): string {
	return new Date(ts).toLocaleTimeString(LANG_LOCALE_MAP[locale] || "en-US", {
		hour: "2-digit",
		minute: "2-digit",
	});
}

export default function App() {
	return (
		<I18nProvider>
			<AppInner />
		</I18nProvider>
	);
}

function AppInner() {
	// Persisted state
	const [theme, setTheme] = useLocalStorage("jc-theme", DEFAULT_THEME);
	const [profile, setProfile] = useLocalStorage<Profile>("jc-profile", {
		name: "Jean",
		plan: "Free",
	});
	const [projects, setProjects] = useLocalStorage<ProjectItem[]>(
		"jc-projects",
		[],
	);
	const { t, lang } = useI18n();
	const [settings, setSettings] = useLocalStorage<AppSettings>(
		"jc-settings",
		DEFAULT_SETTINGS,
	);
	const [freeStats, setFreeStats] = useLocalStorage<FreeStats>(
		"jc-free-stats",
		DEFAULT_FREE_STATS,
	);
	const [sessionId] = useLocalStorage("jc-session-id", DEFAULT_SESSION_ID);

	// UI state
	const [view, setView] = useState<ViewId>("chat");
	const [input, setInput] = useState("");
	const [attachedFiles, setAttachedFiles] = useState<string[]>([]);
	const [sidebarOpen, setSidebarOpen] = useState(true);

	const [searchOpen, setSearchOpen] = useState(false);
	const [searchQuery, setSearchQuery] = useState("");
	const [userMenuOpen, setUserMenuOpen] = useState(false);
	const [upgradeOpen, setUpgradeOpen] = useState(false);
	const [upgradeReason, setUpgradeReason] = useState<string | null>(null);
	const [settingsOpen, setSettingsOpen] = useState(false);
	const [settingsTab, setSettingsTab] = useState<string>("theme");
	const [driveOpen, setDriveOpen] = useState(false);
	const [voiceOpen, setVoiceOpen] = useState(false);
	const [artifactViewerId, setArtifactViewerId] = useState<string | null>(null);
	const [isRecording, setIsRecording] = useState(false);
	const [deleteConvId, setDeleteConvId] = useState<string | null>(null);

	const [codeSpaceText, setCodeSpaceText] = useState(
		'// Espace Code\n// Écrivez ou collez du code ici, puis téléchargez le fichier.\n\nfunction bonjour() {\n  console.log("Bonjour depuis l\'espace Code !");\n}\n',
	);

	const textareaRef = useRef<HTMLTextAreaElement | null>(null);
	const fileInputRef = useRef<HTMLInputElement | null>(null);
	const recognitionRef = useRef<SpeechRecognition | null>(null);

	// Toast system
	const [toasts, setToasts] = useState<ToastItem[]>([]);
	const pushToast = useCallback(
		(message: string, tone: ToastItem["tone"] = "info") => {
			const id = uid();
			setToasts((t) => [...t, { id, message, tone }]);
			setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3200);
		},
		[],
	);

	// Conversations (extracted hook)
	const {
		conversations,
		setConversations,
		activeConvId,
		setActiveConvId,
		activeConv,
		editingTitleId,
		setEditingTitleId,
		draftTitle,
		setDraftTitle,
		deleteConversation,
		toggleFavorite,
		startRename,
		commitRename,
	} = useConversations(pushToast, t);

	// WebSocket Chat (extracted hook)
	const {
		isSending,
		streamingText,
		toolCalls,
		connStatus,
		ws,
		sendMessage: wsSendMessage,
		abortStream,
		setStreamingText,
		setToolCalls,
	} = useWebSocketChat({
		sessionId,
		activeConvId,
		settings,
		profile,
		pushToast,
		setConversations,
		setActiveConvId,
		setFreeStats,
		setView,
		t,
	});

	// Responsive sidebar
	useEffect(() => {
		const mq = window.matchMedia("(max-width: 768px)");
		setSidebarOpen(!mq.matches);
		const handler = (e: MediaQueryListEvent) => setSidebarOpen(!e.matches);
		mq.addEventListener("change", handler);
		return () => mq.removeEventListener("change", handler);
	}, []);

	// Computed
	const artifacts = useMemo(
		() => extractCodeBlocks(conversations),
		[conversations],
	);
	const activeArtifact =
		artifacts.find((a) => a.id === artifactViewerId) || null;
	const fontScale =
		settings.fontSize === "sm"
			? "text-[14px]"
			: settings.fontSize === "lg"
				? "text-[17px]"
				: "text-[15px]";
	const freeNoticeActive =
		profile.plan === "Free" &&
		!!freeStats.resetAt &&
		nowTs() < freeStats.resetAt &&
		freeStats.used >= 8;

	// Keyboard shortcuts
	useEffect(() => {
		const onKey = (e: KeyboardEvent) => {
			// Skip shortcuts when typing in input/textarea
			const tag = (e.target as HTMLElement)?.tagName;
			if (tag === "INPUT" || tag === "TEXTAREA") return;

			if ((e.ctrlKey || e.metaKey) && e.key === ".") {
				e.preventDefault();
				setSidebarOpen((s) => !s);
			}
			if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
				e.preventDefault();
				setSearchOpen(true);
			}
			if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === "t") {
				e.preventDefault();
				setView((v) => (v === "scenarioTest" ? "chat" : "scenarioTest"));
			}
			if (e.key === "Escape" && isSending) {
				e.preventDefault();
				abortStream();
			}
			// Ctrl+Shift+U: Upload file (avoids browser Ctrl+U view source)
			if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === "u") {
				e.preventDefault();
				fileInputRef.current?.click();
			}
			// Ctrl+Shift+D: Open Google Drive (avoids browser Ctrl+D bookmark)
			if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === "d") {
				e.preventDefault();
				setDriveOpen(true);
			}
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [isSending, abortStream]);

	// Sending messages — thin wrapper that resets input state
	const sendMessage = useCallback(
		async (text?: string) => {
			const msg = text ?? input;
			if (!msg.trim() || isSending) return;
			if (freeNoticeActive) {
				pushToast(t["toast.limitReached"], "error");
				return;
			}

			await wsSendMessage(msg.trim(), attachedFiles);
			setInput("");
			setAttachedFiles([]);
			setView("chat");
			setTimeout(() => textareaRef.current?.focus(), 50);
		},
		[
			input,
			isSending,
			freeNoticeActive,
			attachedFiles,
			wsSendMessage,
			pushToast,
		],
	);

	// Composer helpers
	const applyQuickAction = useCallback((id: string, prompt: string | null) => {
		if (id === "drive") {
			setDriveOpen(true);
			return;
		}
		setInput(prompt || "");
		setTimeout(() => textareaRef.current?.focus(), 30);
	}, []);

	const handleFilePicked = useCallback(
		(e: React.ChangeEvent<HTMLInputElement>) => {
			const files = e.target.files;
			if (!files || !files.length) return;
			setAttachedFiles((a) => [...a, ...Array.from(files).map((f) => f.name)]);
			pushToast(`${files.length} fichier(s) ajouté(s).`, "success");
			e.target.value = "";
		},
		[pushToast],
	);

	const insertDriveFile = useCallback(
		(name: string) => {
			setAttachedFiles((a) => [...a, name]);
			setDriveOpen(false);
			pushToast(`« ${name} » ajouté depuis Drive.`, "success");
		},
		[pushToast],
	);

	const toggleMic = useCallback(() => {
		const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
		if (!SR) {				pushToast(t["toast.noVoice"], "error");
			return;
		}
		if (isRecording) {
			recognitionRef.current?.stop();
			setIsRecording(false);
			return;
		}
		try {
			const rec = new SR();
			rec.lang = "fr-FR";
			rec.continuous = false;
			rec.interimResults = false;
			rec.onresult = (ev: SpeechRecognitionEvent) => {
				const t = ev.results?.[0]?.[0]?.transcript;
				if (t) setInput((v) => (v ? v + " " + t : t));
			};
			rec.onerror = () => {						pushToast(t["toast.voiceError"], "error");
				setIsRecording(false);
			};
			rec.onend = () => setIsRecording(false);
			recognitionRef.current = rec;
			rec.start();
			setIsRecording(true);
		} catch {				pushToast(t["toast.noVoice"], "error");
		}
	}, [isRecording, pushToast]);

	// Other actions
	const choosePlan = useCallback(
		(p: Profile["plan"]) => {
			setProfile((pr) => ({ ...pr, plan: p }));
			if (p !== "Free") setFreeStats({ used: 0, resetAt: null });
			setUpgradeOpen(false);					pushToast(
						p === "Free"
							? t["toast.planFree"]
							: `${t["toast.planChanged"]} ${p}.`,
						"success",
					);
		},
		[setProfile, setFreeStats, pushToast],
	);

	const exportData = useCallback(() => {
		const blob = new Blob(
			[JSON.stringify({ profile, conversations, projects }, null, 2)],
			{ type: "application/json" },
		);
		const url = URL.createObjectURL(blob);
		const a = document.createElement("a");
		a.href = url;
		a.download = "jeancode-export.json";
		a.click();
		URL.revokeObjectURL(url);							pushToast(t["toast.exportDownloaded"], "success");
	}, [profile, conversations, projects, pushToast]);

	const resetData = useCallback(() => {
		setConversations([]);
		setProjects([]);
		setFreeStats(DEFAULT_FREE_STATS);
		setActiveConvId(null);					pushToast(t["toast.dataReset"], "success");
	}, [setConversations, setProjects, setFreeStats, pushToast]);

	const signOut = useCallback(() => {
		if (!window.confirm(t["signout.confirm"])) return;
		setUserMenuOpen(false);
		pushToast(t["toast.signedOut"], "info");
	}, [pushToast, t]);

	const modelConfig = useMemo(
		() => ({
			model: settings.model,
			thinkingMode: settings.thinkingMode,
			setModel: (m: string) => setSettings((s) => ({ ...s, model: m })),
			setThinkingMode: (m: string) =>
				setSettings((s) => ({ ...s, thinkingMode: m })),
		}),
		[settings.model, settings.thinkingMode],
	);

	const composerActions = useMemo(
		() => ({
			onPickFile: () => fileInputRef.current?.click(),
			onDrive: () => setDriveOpen(true),
			onTemplate: (text: string) => {
				setInput(text);
				setTimeout(() => textareaRef.current?.focus(), 30);
			},
			onMic: toggleMic,
			onVoiceMode: () => setVoiceOpen(true),
			onQuickAction: applyQuickAction,
		}),
		[toggleMic, applyQuickAction],
	);

	// Theme CSS variables
	const themeCssString = Object.entries(THEMES[theme].vars)
		.map(([k, v]) => `${k}: ${v};`)
		.join("\n");



	return (
		<div
			data-theme={theme}
			className={`h-dvh w-full flex overflow-hidden font-sans ${fontScale}`}
			style={{ background: "var(--bg-primary)", color: "var(--text-primary)" }}
			onClick={() => {
				setUserMenuOpen(false);
			}}
		>
			<style>{`:root { ${themeCssString} }`}</style>

			<input
				ref={fileInputRef}
				type="file"
				multiple
				className="hidden"
				onChange={handleFilePicked}
			/>				{/* Sidebar toggle button - always visible when sidebar is closed */}
				{!sidebarOpen && (
					<button
						onClick={() => setSidebarOpen(true)}
						className="fixed left-2 top-3 z-30 p-2 rounded-lg bg-(--bg-elevated) border border-(--border) shadow-lg hover:bg-(--bg-hover) transition-colors"
						title={`${t["sidebar.closeSidebar"]} (Ctrl+.)`}
					>
						<PanelLeft size={16} className="text-(--text-secondary)" />
					</button>
				)}

				<Sidebar
					sidebarOpen={sidebarOpen}
					setSidebarOpen={setSidebarOpen}
				view={view}
				setView={setView}
				conversations={conversations}
				activeConvId={activeConvId}
				setActiveConvId={setActiveConvId}
				profile={profile}
				editingTitleId={editingTitleId}
				draftTitle={draftTitle}
				setDraftTitle={setDraftTitle}
				setEditingTitleId={setEditingTitleId}
				onNewConversation={() => {
					setActiveConvId(null);
					setInput("");
					setAttachedFiles([]);
					setView("chat");
				}}
				onToggleFavorite={toggleFavorite}
				onDeleteConversation={(id: string) => setDeleteConvId(id)}
				onStartRename={startRename}
				onCommitRename={commitRename}
				onSearchOpen={() => setSearchOpen(true)}
				onExportData={exportData}
				onSettingsOpen={(tab) => {
					setSettingsTab(tab as "theme" | "profile" | "data");
					setSettingsOpen(true);
				}}
				onUpgradeOpen={(reason) => {
					setUpgradeReason(reason || null);
					setUpgradeOpen(true);
				}}
				onSignOut={signOut}
				userMenuOpen={userMenuOpen}
				setUserMenuOpen={setUserMenuOpen}
			/>

			<div key={`${view}-${activeConvId || "none"}`} className="flex-1 flex flex-col min-w-0 relative">
				{/* Views — mutually exclusive, keyed for remount */}
				{view === "chat" && !activeConv && (
					<div key="home" className="animate-view-enter flex-1 flex flex-col min-h-0">
					<HomeScreen
						name={profile.name}
						input={input}
						setInput={setInput}
						onSend={() => sendMessage()}
						disabled={isSending || freeNoticeActive}
						isSending={isSending}
						attachedFiles={attachedFiles}
						removeAttachedFile={(n) =>
							setAttachedFiles((a) => a.filter((f) => f !== n))
						}
						textareaRef={textareaRef}
						{...modelConfig}
						{...composerActions}
						isRecording={isRecording}
						freeNoticeActive={freeNoticeActive}
						freeResetAt={freeStats.resetAt}
						onUpgradeOpen={() => {
							setUpgradeReason(null);
							setUpgradeOpen(true);
						}}
					/>
					</div>
				)}				{view === "chat" && activeConv && (
					<div key="chat" className="animate-view-enter flex-1 min-h-0">
					<ChatView
						conversation={activeConv}
						isSending={isSending}
						streamingText={streamingText}
						toolCalls={toolCalls}
						composerProps={{
							value: input,
							onChange: setInput,
							onSend: () => sendMessage(),
							disabled: isSending || freeNoticeActive,
							isSending,
							attachedFiles,
							removeAttachedFile: (n: string) =>
								setAttachedFiles((a) => a.filter((f) => f !== n)),
							textareaRef,
							model: modelConfig.model,
							thinkingMode: modelConfig.thinkingMode,
							setModel: modelConfig.setModel,
							setThinkingMode: modelConfig.setThinkingMode,
							onPickFile: composerActions.onPickFile,
							onDrive: composerActions.onDrive,
							onTemplate: composerActions.onTemplate,
							isRecording,
							onMic: composerActions.onMic,
							onVoiceMode: composerActions.onVoiceMode,
							placeholder: t["chat.placeholder"],
						}}
						editingTitleId={editingTitleId}
						draftTitle={draftTitle}
						setDraftTitle={setDraftTitle}
						setEditingTitleId={setEditingTitleId}
						onRenameCommit={commitRename}
						onStartRename={() => startRename(activeConv)}
						onToggleFavorite={() => toggleFavorite(activeConv.id)}							onDeleteConversation={() => setDeleteConvId(activeConv.id)}
						onAbortStream={abortStream}
					/>
					</div>
				)}

				{view === "discussions" && (
					<div key="discussions" className="animate-view-enter flex-1 min-h-0">
					<DiscussionsView
						conversations={conversations}							onSelect={(id) => {
								setActiveConvId(id);
								setView("chat");
							}}
					/>
					</div>
				)}

				{view === "projects" && (
					<div key="projects" className="animate-view-enter flex-1 min-h-0">
					<ProjectView
						projects={projects}
						onCreate={(name, desc) => {
							setProjects((p) => [
								{ id: uid(), name, description: desc, createdAt: nowTs() },
								...p,
							]);
							pushToast(t["toast.projectCreated"], "success");
						}}
						onDelete={(id) => setProjects((p) => p.filter((x) => x.id !== id))}
					/>
					</div>
				)}

				{view === "artifacts" && (
					<div key="artifacts" className="animate-view-enter flex-1 min-h-0">
					<ArtifactsView
						conversations={conversations}
						onView={(id) => setArtifactViewerId(id)}
					/>
					</div>
				)}					{view === "scenarioTest" && (
						<div key="scenarioTest" className="animate-view-enter flex-1 min-h-0">
						<ScenarioTest
							onBack={() => setView("chat")}
							setLang={(l) => {
								localStorage.setItem(
									"jc-settings",
									JSON.stringify({ ...settings, lang: l }),
								);
								window.location.reload();
							}}
						/>
						</div>
						)}

					{view === "codeSpace" && (
						<div key="codeSpace" className="animate-view-enter flex-1 min-h-0">
						<CodeSpaceView
						code={codeSpaceText}
						onChange={setCodeSpaceText}
						onDownload={() => {
							const blob = new Blob([codeSpaceText], { type: "text/plain" });
							const url = URL.createObjectURL(blob);
							const a = document.createElement("a");
							a.href = url;
							a.download = "code.txt";
							a.click();
							URL.revokeObjectURL(url);							pushToast(t["toast.fileDownloaded"], "success");
						}}
					/>
					</div>
					)}
			</div>

			{/* Modals */}
			{searchOpen && (					<Modal
						title={t["global.search"]}
						onClose={() => {
							setSearchOpen(false);
							setSearchQuery("");
						}}
					>
					<Input
						autoFocus
						value={searchQuery}
						onChange={(e) => setSearchQuery(e.target.value)}									placeholder={t["discussions.searchPlaceholder"]}
						className="mb-3"
					/>
					<div className="flex flex-col gap-0.5 max-h-80 overflow-y-auto">
						{conversations
							.filter(
								(c) =>
									!searchQuery.trim() ||
									c.title.toLowerCase().includes(searchQuery.toLowerCase()),
							)
							.slice(0, 30)
							.map((c) => (
								<button
									key={c.id}
									onClick={() => {
										setActiveConvId(c.id);
										setSearchOpen(false);
										setSearchQuery("");
										setView("chat");
									}}
									className="flex items-center gap-2 rounded-sm px-2.5 py-2 text-sm text-left hover:bg-(--bg-hover) transition-colors"
								>
									{c.favorite ? (
										<Star
											size={13}
											fill="var(--accent)"
											color="var(--accent)"
										/>
									) : (
										<MessageSquare
											size={13}
											className="text-(--text-tertiary)"
										/>
									)}
									<span className="truncate text-(--text-primary)">
										{c.title}
									</span>
								</button>
							))}
						{conversations.length === 0 && (
							<div className="text-sm text-center py-6 text-(--text-tertiary)">										{t["discussions.empty"]}
							</div>
						)}
					</div>
				</Modal>
			)}						<UpgradeModal
				open={upgradeOpen}
				onClose={() => setUpgradeOpen(false)}
				profile={profile}
				reason={upgradeReason}
				onChoose={choosePlan}
			/>

			<SettingsModal
				open={settingsOpen}
				onClose={() => setSettingsOpen(false)}
				tab={settingsTab}
				setTab={setSettingsTab}
				theme={theme}
				setTheme={setTheme}
				settings={settings}
				setSettings={setSettings}
				profile={profile}
				setProfile={setProfile}
				onExportData={exportData}
				onResetData={resetData}
			/>

			{driveOpen && (
				<Modal title={t["drive.title"]} onClose={() => setDriveOpen(false)}>
					<p className="text-sm mb-3 text-(--text-secondary)">								{t["drive.description"]}
					</p>
					<div className="flex flex-col gap-1">
						{[
							"Plan-projet-Q3.pdf",
							"Notes-reunion.docx",
							"Budget-2026.xlsx",
							"Architecture-systeme.png",
						].map((name) => (
							<button
								key={name}
								onClick={() => insertDriveFile(name)}
								className={`flex items-center gap-2.5 px-3 py-2.5 text-sm text-left border rounded-sm border-(--border) hover:bg-(--bg-hover) ${transitions.colors}`}
							>
								<FileText
									size={16}
									className="text-(--text-tertiary) shrink-0"
								/>{" "}
								{name}
							</button>
						))}
					</div>
				</Modal>
			)}

			{voiceOpen && (					<VoiceModal
						onClose={() => setVoiceOpen(false)}
						pushToast={pushToast}
						onSend={(text: string) => {
						setInput(text);
						sendMessage(text);
					}}
				/>
			)}

			{activeArtifact && (
				<Modal
					title={`${t["artifacts.viewerTitle"]} · ${activeArtifact.lang}`}
					onClose={() => setArtifactViewerId(null)}
					width="max-w-2xl"
				>
					<div className="text-xs mb-2 text-(--text-tertiary)">
						depuis « {activeArtifact.conversationTitle} »
					</div>
					<CodeBlock lang={activeArtifact.lang} code={activeArtifact.code} />
					<Button
						variant="primary"
						size="sm"
						onClick={() => {
							const blob = new Blob([activeArtifact.code], {
								type: "text/plain",
							});
							const url = URL.createObjectURL(blob);
							const a = document.createElement("a");
							a.href = url;
							a.download = `artefact.${activeArtifact.lang || "txt"}`;
							a.click();
							URL.revokeObjectURL(url);
						}}
						className="mt-3"
					>
						<DownloadIcon size={14} /> Télécharger le fichier
					</Button>
				</Modal>
			)}

		{/* Delete conversation confirmation modal */}
		{deleteConvId && (
		<Modal
			title={t["confirm.deleteTitle"]}
			onClose={() => setDeleteConvId(null)}
			width="max-w-sm"
		>
			<p className="text-sm text-(--text-secondary) mb-5">
				{t["confirm.deleteBody"]}
			</p>
				<div className="flex justify-end gap-2">
					<Button
						variant="secondary"
						onClick={() => setDeleteConvId(null)}
					>
						Annuler
					</Button>
					<Button
						variant="destructive"
					onClick={() => {
						deleteConversation(deleteConvId);
						setDeleteConvId(null);
					}}
					>
						Supprimer
					</Button>
				</div>
			</Modal>
		)}

		<Toast toasts={toasts} />
	</div>
	);
}


