/**
 * All translatable strings in the application.
 * Organized by component/feature area.
 */
export interface Translations {
  // Global
  "global.close": string;
  "global.cancel": string;
  "global.save": string;
  "global.delete": string;
  "global.confirm": string;
  "global.loading": string;
  "global.error": string;
  "global.success": string;
  "global.search": string;
  "global.copy": string;
  "global.copied": string;
  "global.download": string;
  "global.upload": string;
  "global.create": string;
  "global.edit": string;
  "global.back": string;
  "global.next": string;
  "global.finish": string;
  "global.done": string;
  "global.en cours": string;
  "global.terminated": string;
  "global.truncated": string;
  "global.or": string;

  // Sidebar
  "sidebar.chats": string;
  "sidebar.projects": string;
  "sidebar.artifacts": string;
  "sidebar.settings": string;
  "sidebar.newChat": string;
  "sidebar.search": string;
  "sidebar.exportData": string;
  "sidebar.signOut": string;
  "sidebar.upgrade": string;
  "sidebar.closeSidebar": string;
  "sidebar.favorites": string;
  "sidebar.empty": string;
  "sidebar.today": string;
  "sidebar.yesterday": string;
  "sidebar.last7Days": string;
  "sidebar.last30Days": string;
  "sidebar.older": string;
  "sidebar.code": string;
  "sidebar.scenarioTest": string;

  // Chat
  "chat.placeholder": string;
  "chat.reply": string;
  "chat.send": string;
  "chat.stop": string;
  "chat.thinking": string;
  "chat.thinkingDone": string;
  "chat.thinkingLabel": string;
  "chat.analyzing": string;
  "chat.composing": string;
  "chat.noMessages": string;
  "chat.rename": string;

  // Tool Calls
  "tool.command": string;
  "tool.file": string;
  "tool.input": string;
  "tool.result": string;
  "tool.running": string;
  "tool.failed": string;
  "tool.finished": string;
  "tool.steps": string;

  // Dispatch
  "dispatch.fileCreated": string;
  "dispatch.fileOp": string;
  "dispatch.commandExec": string;
  "dispatch.searching": string;
  "dispatch.action": string;
  "dispatch.terminated": string;

  // File Card
  "fileCard.download": string;
  "fileCard.loadError": string;
  "fileCard.retry": string;

  // Code Block
  "codeBlock.copy": string;
  "codeBlock.copied": string;

  // Home Screen
  "home.greeting": string;
  "home.subtitle": string;
  "home.howCanIHelp": string;
  "home.upgrade": string;
  "home.freeLimit": string;
  "home.quickWrite": string;
  "home.quickLearn": string;
  "home.quickCode": string;
  "home.quickLife": string;
  "home.quickDrive": string;
  "home.promptWrite": string;
  "home.promptLearn": string;
  "home.promptCode": string;
  "home.promptLife": string;
  "conversations.newTitle": string;

  // Discussions
  "discussions.title": string;
  "discussions.searchPlaceholder": string;
  "discussions.empty": string;
  "discussions.favorite": string;
  "discussions.unfavorite": string;
  "discussions.delete": string;
  "discussions.deleteConfirm": string;

  // Projects
  "projects.title": string;
  "projects.create": string;
  "projects.namePlaceholder": string;
  "projects.descPlaceholder": string;
  "projects.deleteConfirm": string;
  "projects.empty": string;

  // Artifacts
  "artifacts.title": string;
  "artifacts.empty": string;
  "artifacts.viewerTitle": string;

  // Settings
  "settings.title": string;
  "settings.theme": string;
  "settings.profile": string;
  "settings.data": string;
  "settings.name": string;
  "settings.model": string;
  "settings.thinkingMode": string;
  "settings.fontSize": string;
  "settings.fontSize.sm": string;
  "settings.fontSize.md": string;
  "settings.fontSize.lg": string;
  "settings.exportData": string;
  "settings.resetData": string;
  "settings.resetConfirm": string;
  "settings.language": string;
  "settings.languageLabel": string;
  "settings.displayName": string;
  "settings.defaultModel": string;

  // Upgrade
  "upgrade.title": string;
  "upgrade.subtitle": string;
  "upgrade.currentPlan": string;
  "upgrade.choosePlan": string;
  "upgrade.free": string;
  "upgrade.pro": string;
  "upgrade.max": string;
  "upgrade.features.projects": string;
  "upgrade.features.artifacts": string;
  "upgrade.features.models": string;
  "upgrade.features.priority": string;
  "upgrade.tagline.free": string;
  "upgrade.tagline.pro": string;
  "upgrade.tagline.max": string;
  "upgrade.features.claudeModels": string;
  "upgrade.features.limitedMessages": string;
  "upgrade.features.history": string;
  "upgrade.features.themes": string;
  "upgrade.features.5xMessages": string;
  "upgrade.features.projectsArtifacts": string;
  "upgrade.features.earlyAccess": string;
  "upgrade.features.highestLimits": string;
  "upgrade.features.priorityAccess": string;
  "upgrade.features.codeSpace": string;
  "upgrade.perMonth": string;

  // Composer
  "composer.addFiles": string;
  "composer.addFilesOrTemplates": string;
  "composer.removeFile": string;
  "composer.selectModel": string;
  "composer.thinkingMode": string;
  "composer.voiceRecord": string;
  "composer.voiceRecordStop": string;
  "composer.voiceMode": string;
  "composer.upload": string;
  "composer.templates": string;

  // Notifications
  "notif.title": string;
  "notif.changelog1.title": string;
  "notif.changelog1.body": string;
  "notif.changelog2.title": string;
  "notif.changelog2.body": string;
  "notif.changelog3.title": string;
  "notif.changelog3.body": string;

  // Toasts
  "toast.filesAdded": string;
  "toast.driveAdded": string;
  "toast.projectCreated": string;
  "toast.fileDownloaded": string;
  "toast.exportDownloaded": string;
  "toast.dataReset": string;
  "toast.signedOut": string;
  "toast.planChanged": string;
  "toast.planFree": string;
  "toast.noVoice": string;
  "toast.voiceError": string;
  "toast.serverError": string;
  "toast.sendError": string;
  "toast.limitReached": string;
  "toast.noConnection": string;
  "toast.conversationDeleted": string;

  // Voice Modal
  "voice.title": string;
  "voice.description": string;
  "voice.start": string;
  "voice.stop": string;

  // Drive Modal
  "drive.title": string;
  "drive.description": string;

  // Modal
  "modal.close": string;

  // Prompts
  "prompt.codeExample": string;
  "prompt.debugCode": string;
  "prompt.explainCode": string;
  "prompt.refactorCode": string;
  "prompt.summarize": string;
  "prompt.fixGrammar": string;
  "prompt.writePlan": string;
  "prompt.explainSimple": string;

  // Agent
  "agent.mulling": string;
  "agent.architected": string;

  // Disclaimer
  "disclaimer.text": string;

  // Confirm dialogs
  "confirm.deleteTitle": string;
  "confirm.deleteBody": string;
  "signout.confirm": string;

  // Actions
  "action.showMore": string;
  "action.showLess": string;
  "action.hideCode": string;
  "action.showCode": string;
  "action.noCode": string;
  "action.consoleMessages": string;
  "action.clear": string;
  "action.download": string;
  "action.downloadAll": string;
  "action.readAloud": string;
  "action.goodResponse": string;
  "action.badResponse": string;
  "action.regenerate": string;
  "action.done": string;

  // Thinking Modes
  "thinking.fast": string;
  "thinking.medium": string;
  "thinking.deep": string;
}

export type Language =
  | "en"
  | "fr"
  | "es"
  | "pt"
  | "ru"
  | "zh"
  | "uk"
  | "ja"
  | "de"
  | "ko"
  | "ar"
  | "it";

export const LANGUAGE_LABELS: Record<Language, string> = {
  en: "English",
  fr: "Français",
  es: "Español",
  pt: "Português",
  ru: "Русский",
  zh: "中文",
  uk: "Українська",
  ja: "日本語",
  de: "Deutsch",
  ko: "한국어",
  ar: "العربية",
  it: "Italiano",
};

export const LANGUAGE_FLAGS: Record<Language, string> = {
  en: "🇬🇧",
  fr: "🇫🇷",
  es: "🇪🇸",
  pt: "🇵🇹",
  ru: "🇷🇺",
  zh: "🇨🇳",
  uk: "🇺🇦",
  ja: "🇯🇵",
  de: "🇩🇪",
  ko: "🇰🇷",
  ar: "🇸🇦",
  it: "🇮🇹",
};
