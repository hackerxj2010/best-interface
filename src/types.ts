export type Role = "user" | "assistant";
export type PlanId = "Free" | "Pro" | "Max";
export type ViewId =
	| "chat"
	| "discussions"
	| "projects"
	| "artifacts"
	| "codeSpace"
	| "scenarioTest";

export interface ChatMessage {
	id: string;
	role: Role;
	content: string;
	createdAt: number;
	error?: boolean;
	toolUseId?: string;
	toolName?: string;
}

export interface Conversation {
	id: string;
	title: string;
	messages: ChatMessage[];
	favorite: boolean;
	createdAt: number;
	updatedAt: number;
	projectId?: string | null;
	model: string;
}

export interface ProjectItem {
	id: string;
	name: string;
	description: string;
	createdAt: number;
}

export interface Profile {
	name: string;
	plan: PlanId;
}

export interface ToastItem {
	id: string;
	message: string;
	tone: "info" | "success" | "error";
}

export interface AppSettings {
	model: string;
	thinkingMode: string;
	fontSize: "sm" | "md" | "lg";
	lang: string;
}

export interface FreeStats {
	used: number;
	resetAt: number | null;
}

export interface ServerMessage {
	type:
		| "text_delta"
		| "text_block"
		| "tool_start"
		| "tool_result"
		| "usage"
		| "done"
		| "error"
		| "session_init"
		| "status";
	sessionId?: string;
	text?: string;
	toolName?: string;
	toolInput?: unknown;
	toolUseId?: string;
	result?: string;
	inputTokens?: number;
	outputTokens?: number;
	stopReason?: string;
	error?: string;
	code?: string;
	requestId?: string;
}
