import { MessageSquare, Search, Star } from "lucide-react";
import React, { useState, useMemo } from "react";
import {
	focusRing,
	surfaceStyles,
	transitions,
	typography,
} from "../design-system";
import { useI18n } from "../i18n";
import type { Conversation } from "../types";
import { Input } from "./Input";
import { DiscussionsSkeleton } from "./Skeleton";

interface Props {
	conversations: Conversation[];
	onSelect: (id: string) => void;
	isLoading?: boolean;
}

export function DiscussionsView({ conversations, onSelect, isLoading = false }: Props) {
	const [searchQuery, setSearchQuery] = useState("");
	const { t } = useI18n();

	const sortedConversations = useMemo(
		() => [...conversations].sort((a, b) => b.updatedAt - a.updatedAt),
		[conversations],
	);

	const filtered = sortedConversations.filter(
		(c) =>
			!searchQuery.trim() ||
			c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
			c.messages.some((m) =>
				m.content.toLowerCase().includes(searchQuery.toLowerCase()),
			),
	);

	return (
		<div className={surfaceStyles.page}>
			<div className={surfaceStyles.pageMaxWidth}>
				{isLoading ? (
					<DiscussionsSkeleton />
				) : (
				<>
				<h2 className={`${typography.h1} mb-4`}>{t["discussions.title"]}</h2>

				<div className="relative mb-5">
					<Search
						size={15}
						className="absolute left-3 top-1/2 -translate-y-1/2 text-(--text-tertiary)"
					/>
					<Input
						value={searchQuery}
						onChange={(e) => setSearchQuery(e.target.value)}
						placeholder={t["discussions.searchPlaceholder"]}
						className="pl-9"
						variant="elevated"
					/>
				</div>

				<div className="flex flex-col gap-1">
					{filtered.map((c) => (
						<button
							key={c.id}
							onClick={() => onSelect(c.id)}
							className={`flex items-center gap-3 rounded-sm px-3 py-3 text-left border-b border-(--border) hover:bg-(--bg-hover) ${transitions.colors} ${focusRing}`}
						>
							{c.favorite ? (
								<Star
									size={14}
									fill="var(--accent)"
									color="var(--accent)"
									className="shrink-0"
								/>
							) : (
								<MessageSquare
									size={14}
									className="shrink-0 text-(--text-tertiary)"
								/>
							)}
							<div className="flex-1 min-w-0">
								<div className="text-sm font-semibold truncate text-(--text-primary)">
									{c.title}
								</div>
								<div className="text-xs truncate text-(--text-tertiary)">
									{c.messages[c.messages.length - 1]?.content.slice(0, 80) ||
										t["chat.noMessages"]}
								</div>
							</div>
						</button>
					))}						{filtered.length === 0 && (
							<div className="text-sm text-center py-12 text-(--text-tertiary)">
								{t["discussions.empty"]}
							</div>
						)}
					</div>
				</>
				)}
			</div>
		</div>
	);
}
