import {
	Blocks,
	Briefcase,
	Code2,
	Download,
	LogOut,
	MessageSquare,
	Palette,
	PanelLeft,
	Plus,
	Search,
	Settings2,
} from "lucide-react";
import type React from "react";
import { useMemo } from "react";
import { useI18n } from "../i18n";
import type { Conversation, Profile, ViewId } from "../types";
import type { Translations } from "../i18n/types";
import { Avatar } from "./Avatar";
import { Button } from "./Button";
import { ConvRow } from "./ConvRow";
import { MenuRow } from "./MenuRow";
import { SideNavItem } from "./SideNavItem";
import { SideSection } from "./SideSection";
import { SidebarSkeleton } from "./Skeleton";

interface Props {
	sidebarOpen: boolean;
	setSidebarOpen: (v: boolean) => void;
	view: ViewId;
	setView: React.Dispatch<React.SetStateAction<ViewId>>;
	conversations: Conversation[];
	activeConvId: string | null;
	setActiveConvId: (id: string) => void;
	profile: Profile;
	editingTitleId: string | null;
	draftTitle: string;
	setDraftTitle: (s: string) => void;
	setEditingTitleId: (id: string | null) => void;
	onNewConversation: () => void;
	onToggleFavorite: (id: string) => void;
	onDeleteConversation: (id: string) => void;
	onStartRename: (c: Conversation) => void;
	onCommitRename: () => void;
	onSearchOpen: () => void;
	onExportData: () => void;
	onSettingsOpen: (tab: string) => void;
	onUpgradeOpen: (reason?: string) => void;
	onSignOut: () => void;
	userMenuOpen: boolean;
	setUserMenuOpen: (v: boolean) => void;
	isLoading?: boolean;
}

function formatDayLabel(ts: number, t: Translations): string {
	const d = new Date(ts);
	const now = new Date();
	const startOf = (dt: Date) =>
		new Date(dt.getFullYear(), dt.getMonth(), dt.getDate()).getTime();
	const diffDays = Math.round((startOf(now) - startOf(d)) / 86400000);
	if (diffDays <= 0) return t["sidebar.today"] || "Today";
	if (diffDays === 1) return t["sidebar.yesterday"] || "Yesterday";
	if (diffDays < 7) return t["sidebar.last7Days"] || "Last 7 days";
	if (diffDays < 30) return t["sidebar.last30Days"] || "Last 30 days";
	return t["sidebar.older"] || "Older";
}

export function Sidebar({
	sidebarOpen, setSidebarOpen, view, setView,
	conversations, activeConvId, setActiveConvId,
	profile, editingTitleId, draftTitle, setDraftTitle, setEditingTitleId,
	onNewConversation, onToggleFavorite, onDeleteConversation,
	onStartRename, onCommitRename, onSearchOpen,
	onExportData, onSettingsOpen, onUpgradeOpen, onSignOut,
	userMenuOpen, setUserMenuOpen, isLoading = false,
}: Props) {
	const { t } = useI18n();

	const sortedConversations = useMemo(
		() => [...conversations].sort((a, b) => b.updatedAt - a.updatedAt),
		[conversations],
	);

	const favorites = useMemo(
		() => sortedConversations.filter((c) => c.favorite),
		[sortedConversations],
	);
	const recents = useMemo(
		() => sortedConversations.filter((c) => !c.favorite),
		[sortedConversations],
	);

	const groupedRecents = useMemo(() => {
		const groups: Record<string, Conversation[]> = {};
		for (const c of recents) {
			const key = formatDayLabel(c.updatedAt, t);
			if (!groups[key]) groups[key] = [];
			groups[key].push(c);
		}
		return Object.keys(groups).map((k) => ({ label: k, items: groups[k] }));
	}, [recents, t]);

	return (
		<div
			className="flex flex-col shrink-0 border-r border-(--border) bg-(--bg-sidebar) transition-all duration-200 ease-out overflow-hidden"
			style={{ width: sidebarOpen ? 260 : 0 }}
		>
			{sidebarOpen && (
				<>
					{/* Brand */}
					<div className="flex items-center justify-between px-3.5 pt-3.5 pb-2.5 shrink-0">
						<span className="text-[15px] font-semibold tracking-tight text-(--text-primary)">
							Jean Code
						</span>
						<div className="flex items-center gap-0.5">
							<Button
								variant="icon" size="sm"
								title={`${t["sidebar.search"]} (Ctrl+K)`}
								onClick={(e) => { e.stopPropagation(); onSearchOpen(); }}
								aria-label={t["sidebar.search"]}
								className="!w-7 !h-7 text-(--text-tertiary) hover:text-(--text-primary)"
							>
								<Search size={15} strokeWidth={2} />
							</Button>
							<Button
								variant="icon" size="sm"
								title={`${t["sidebar.closeSidebar"]} (Ctrl+.)`}
								onClick={(e) => { e.stopPropagation(); setSidebarOpen(false); }}
								aria-label={t["sidebar.closeSidebar"]}
								className="!w-7 !h-7 text-(--text-tertiary) hover:text-(--text-primary)"
							>
								<PanelLeft size={15} strokeWidth={2} />
							</Button>
						</div>
					</div>

					{/* New chat + nav */}
					<div className="px-2.5 shrink-0">
						<Button
							variant="secondary" size="md"
							onClick={onNewConversation}
							title={t["sidebar.newChat"]}
							className="w-full justify-start mb-1.5 !px-3 !py-2 !text-[13px] !h-9 border-(--border)"
						>
							<Plus size={15} strokeWidth={2} />
							<span className="font-medium">{t["sidebar.newChat"]}</span>
						</Button>

						<nav className="flex flex-col gap-0.5">
							<SideNavItem
								icon={<MessageSquare size={15} strokeWidth={1.5} />}
								label={t["sidebar.chats"]}
								active={view === "discussions"}
								onClick={() => setView("discussions")}
							/>
							<SideNavItem
								icon={<Briefcase size={15} strokeWidth={1.5} />}
								label={t["sidebar.projects"]}
								active={view === "projects"}
								onClick={() => setView("projects")}
							/>
							<SideNavItem
								icon={<Blocks size={15} strokeWidth={1.5} />}
								label={t["sidebar.artifacts"]}
								active={view === "artifacts"}
								onClick={() => setView("artifacts")}
							/>
							<SideNavItem
								icon={<Code2 size={15} strokeWidth={1.5} />}
								label={t["sidebar.code"]}
								active={view === "codeSpace"}
								badge={profile.plan === "Free" ? t["sidebar.upgrade"] : undefined}
								onClick={() => {
									if (profile.plan === "Free") { onUpgradeOpen(t["upgrade.features.projects"]); return; }
									setView("codeSpace");
								}}
							/>
							<SideNavItem
								icon={<Settings2 size={15} strokeWidth={1.5} />}
								label={t["sidebar.settings"]}
								active={false}
								onClick={() => onSettingsOpen("theme")}
							/>
							<SideNavItem
								icon={<Search size={15} strokeWidth={1.5} />}
								label={t["sidebar.scenarioTest"]}
								active={view === "scenarioTest"}
								onClick={() => setView("scenarioTest")}
							/>
						</nav>
					</div>

					{/* Conversations list */}
					<div className="flex-1 overflow-y-auto px-2.5 pt-3 pb-2">
						{isLoading ? (
							<SidebarSkeleton />
						) : (
							<>
								{favorites.length > 0 && (
									<SideSection title={t["sidebar.favorites"]}>
										{favorites.map((c) => (
											<ConvRow
												key={c.id} conv={c}
												active={c.id === activeConvId}
												editing={editingTitleId === c.id}
												draftTitle={draftTitle} setDraftTitle={setDraftTitle}
												onSelect={() => { setActiveConvId(c.id); setView("chat"); }}
												onFavorite={() => onToggleFavorite(c.id)}
												onDelete={() => onDeleteConversation(c.id)}
												onRenameStart={() => onStartRename(c)}
												onRenameCommit={onCommitRename}
											/>
										))}
									</SideSection>
								)}

								{groupedRecents.map((g) => (
									<SideSection title={g.label} key={g.label}>
										{g.items.map((c) => (
											<ConvRow
												key={c.id} conv={c}
												active={c.id === activeConvId}
												editing={editingTitleId === c.id}
												draftTitle={draftTitle} setDraftTitle={setDraftTitle}
												onSelect={() => { setActiveConvId(c.id); setView("chat"); }}
												onFavorite={() => onToggleFavorite(c.id)}
												onDelete={() => onDeleteConversation(c.id)}
												onRenameStart={() => onStartRename(c)}
												onRenameCommit={onCommitRename}
											/>
										))}
									</SideSection>
								))}

								{favorites.length === 0 && recents.length === 0 && (
									<div className="text-[11px] px-2.5 py-8 text-center text-(--text-tertiary)">
										{t["sidebar.empty"]}
									</div>
								)}
							</>
						)}
					</div>

					{/* User footer */}
					<div className="border-t border-(--border) px-2.5 py-2 relative shrink-0">
						<button
							onClick={(e) => { e.stopPropagation(); setUserMenuOpen(!userMenuOpen); }}
							className="w-full flex items-center gap-2.5 rounded-lg px-2 py-1.5 transition-all duration-150 hover:bg-(--bg-hover) focus:outline-none focus-visible:ring-2 focus-visible:ring-(--accent)/50"
						>
							<Avatar name={profile.name} size={28} />
							<div className="flex-1 text-left min-w-0">
								<div className="text-[13px] font-medium truncate text-(--text-primary)">
									{profile.name}
								</div>
								<div className="text-[11px] truncate text-(--text-tertiary)">
									{profile.plan}
								</div>
							</div>
						</button>

						{userMenuOpen && (
							<div
								className="absolute bottom-full mb-1.5 left-2.5 right-2.5 rounded-lg border border-(--border) shadow-lg p-1 z-20 bg-(--bg-elevated) animate-fade-in backdrop-blur-xl"
								onClick={(e) => e.stopPropagation()}
							>
								<MenuRow icon={<Settings2 size={13} strokeWidth={2} />} label={t["sidebar.settings"]}
									onClick={() => { onSettingsOpen("profile"); setUserMenuOpen(false); }} />
								<MenuRow icon={<Palette size={13} strokeWidth={2} />} label={t["settings.theme"]}
									onClick={() => { onSettingsOpen("theme"); setUserMenuOpen(false); }} />
								<MenuRow icon={<Download size={13} strokeWidth={2} />} label={t["sidebar.exportData"]}
									onClick={() => { onExportData(); setUserMenuOpen(false); }} />
								<div className="h-px my-1 bg-(--border)" />
								<MenuRow icon={<LogOut size={13} strokeWidth={2} />} label={t["sidebar.signOut"]}
									onClick={onSignOut} danger />
							</div>
						)}
					</div>
				</>
			)}
		</div>
	);
}
