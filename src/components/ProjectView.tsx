import { Folder, FolderPlus, Trash2 } from "lucide-react";
import React, { useState } from "react";
import { surfaceStyles, typography } from "../design-system";
import { useI18n } from "../i18n";
import type { ProjectItem } from "../types";
import { Button } from "./Button";
import { Card } from "./Card";
import { Input, TextArea } from "./Input";
import { ProjectSkeleton } from "./Skeleton";

function formatDayLabel(ts: number): string {
	const d = new Date(ts);
	const now = new Date();
	const startOf = (dt: Date) =>
		new Date(dt.getFullYear(), dt.getMonth(), dt.getDate()).getTime();
	const diffDays = Math.round((startOf(now) - startOf(d)) / 86400000);
	if (diffDays <= 0) return "Aujourd'hui";
	if (diffDays === 1) return "Hier";
	if (diffDays < 7) return "7 derniers jours";
	if (diffDays < 30) return "30 derniers jours";
	return "Plus ancien";
}

interface Props {
	projects: ProjectItem[];
	onCreate: (name: string, desc: string) => void;
	onDelete: (id: string) => void;
	isLoading?: boolean;
}

export function ProjectView({ projects, onCreate, onDelete, isLoading = false }: Props) {
	const [open, setOpen] = useState(false);
	const [name, setName] = useState("");
	const [desc, setDesc] = useState("");
	const { t } = useI18n();

	const handleCreate = () => {
		if (!name.trim()) return;
		onCreate(name.trim(), desc.trim());
		setName("");
		setDesc("");
		setOpen(false);
	};

	return (
		<div className={surfaceStyles.page}>
			<div className={surfaceStyles.pageMaxWidth}>
				{isLoading ? (
					<ProjectSkeleton />
				) : (
				<>
				<div className="flex items-center justify-between mb-5">
					<h2 className={typography.h1}>{t["projects.title"]}</h2>
					<Button variant="primary" size="sm" onClick={() => setOpen(true)}>
						<FolderPlus size={15} /> {t["projects.create"]}
					</Button>
				</div>

				{open && (
					<Card className="p-4 mb-5 animate-slide-up">
						<Input
							autoFocus
							value={name}
							onChange={(e) => setName(e.target.value)}								placeholder={t["projects.namePlaceholder"]}
							className="mb-2"
							onKeyDown={(e) => {
								if (e.key === "Enter") handleCreate();
							}}
						/>
						<TextArea
							value={desc}
							onChange={(e) => setDesc(e.target.value)}								placeholder={t["projects.descPlaceholder"]}
							rows={2}
							className="mb-3"
						/>
						<div className="flex items-center gap-2 justify-end">
							<Button
								variant="tertiary"
								size="sm"
								onClick={() => setOpen(false)}
							>									{t["global.cancel"]}
								</Button>
								<Button variant="primary" size="sm" onClick={handleCreate}>
									{t["global.create"]}
							</Button>
						</div>
					</Card>
				)}

				<div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
					{projects.map((p) => (
						<Card key={p.id} hover className="p-4">
							<div className="flex items-start justify-between gap-2">
								<div className="flex items-center gap-2 min-w-0">
									<Folder size={16} className="shrink-0 text-(--accent)" />
									<span className="font-semibold text-sm truncate text-(--text-primary)">
										{p.name}
									</span>
								</div>
								<Button
									variant="icon"
									size="sm"
									title={t["global.delete"]}
									onClick={() => {
										if (window.confirm(t["projects.deleteConfirm"])) onDelete(p.id);
									}}
									className="text-(--danger)"
								>
									<Trash2 size={14} />
								</Button>
							</div>
							{p.description && (
								<p className="text-xs mt-2 text-(--text-secondary)">
									{p.description}
								</p>
							)}
							<div className="text-xs mt-3 text-(--text-tertiary)">									{formatDayLabel(p.createdAt)}
							</div>
						</Card>
					))}
				</div>

				{projects.length === 0 && !open && (
					<div className="text-sm text-center py-16 text-(--text-tertiary)">
						{t["projects.empty"] || "Aucun projet pour le moment. Créez-en un pour organiser vos discussions."}
					</div>
				)}
			</>
			)}
			</div>
		</div>
	);
}
