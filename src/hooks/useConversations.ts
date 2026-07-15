import { useCallback, useMemo, useState } from "react";
import type { Conversation, ToastItem } from "../types";
import type { Translations } from "../i18n/types";
import { nowTs, uid, useLocalStorage } from "./useLocalStorage";

export function useConversations(
	pushToast: (message: string, tone: ToastItem["tone"]) => void,
	t: Translations,
) {
	const [conversations, setConversations] = useLocalStorage<Conversation[]>(
		"jc-conversations",
		[],
	);
	const [activeConvId, setActiveConvId] = useState<string | null>(null);
	const [editingTitleId, setEditingTitleId] = useState<string | null>(null);
	const [draftTitle, setDraftTitle] = useState("");

	const activeConv = useMemo(
		() => conversations.find((c) => c.id === activeConvId) || null,
		[conversations, activeConvId],
	);

	const createConversation = useCallback(
		(initialTitle?: string, model?: string) => {
		const now = nowTs();
		const conv: Conversation = {
			id: uid(),
			title: initialTitle || t["conversations.newTitle"],
			messages: [],
			favorite: false,
			createdAt: now,
			updatedAt: now,
			projectId: null,
			model: model || "Sonnet 5",
		};
			setConversations((cs) => [conv, ...cs]);
			setActiveConvId(conv.id);
			return conv.id;
		},
		[setConversations],
	);

	const deleteConversation = useCallback(
		(id: string) => {
			const conv = conversations.find((c) => c.id === id);
			if (!conv) return;
			setConversations((cs) => cs.filter((c) => c.id !== id));
			if (activeConvId === id) setActiveConvId(null);
			pushToast(t["toast.conversationDeleted"], "success");
		},
		[conversations, activeConvId, setConversations, pushToast, t],
	);

	const toggleFavorite = useCallback(
		(id: string) => {
			setConversations((cs) =>
				cs.map((c) => (c.id === id ? { ...c, favorite: !c.favorite } : c)),
			);
		},
		[setConversations],
	);

	const startRename = useCallback((c: Conversation) => {
		setEditingTitleId(c.id);
		setDraftTitle(c.title);
	}, []);

	const commitRename = useCallback(() => {
		if (editingTitleId && draftTitle.trim()) {
			setConversations((cs) =>
				cs.map((c) =>
					c.id === editingTitleId ? { ...c, title: draftTitle.trim() } : c,
				),
			);
		}
		setEditingTitleId(null);
	}, [editingTitleId, draftTitle, setConversations]);

	return {
		conversations,
		setConversations,
		activeConvId,
		setActiveConvId,
		activeConv,
		editingTitleId,
		setEditingTitleId,
		draftTitle,
		setDraftTitle,
		createConversation,
		deleteConversation,
		toggleFavorite,
		startRename,
		commitRename,
	};
}
