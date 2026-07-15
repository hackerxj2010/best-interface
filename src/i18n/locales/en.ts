import type { Translations } from "../types";

export const en: Translations = {
  // Global
  "global.close": "Close",
  "global.cancel": "Cancel",
  "global.save": "Save",
  "global.delete": "Delete",
  "global.confirm": "Confirm",
  "global.loading": "Loading…",
  "global.error": "Error",
  "global.success": "Success",
  "global.search": "Search",
  "global.copy": "Copy",
  "global.copied": "Copied",
  "global.download": "Download",
  "global.upload": "Upload",
  "global.create": "Create",
  "global.edit": "Edit",
  "global.back": "Back",
  "global.next": "Next",
  "global.finish": "Finish",
  "global.done": "Done",
  "global.en cours": "Running…",
  "global.terminated": "Done",
  "global.truncated": "truncated",
  "global.or": "or",

  // Sidebar
  "sidebar.chats": "Discussions",
  "sidebar.projects": "Projects",
  "sidebar.artifacts": "Artifacts",
  "sidebar.settings": "Settings",
  "sidebar.newChat": "New chat",
  "sidebar.search": "Search",
  "sidebar.exportData": "Export my data",
  "sidebar.signOut": "Sign out",
  "sidebar.upgrade": "Upgrade",
  "sidebar.closeSidebar": "Close sidebar",
  "sidebar.favorites": "Favorites",
  "sidebar.empty": "Your discussions will appear here.",
  "sidebar.today": "Today",
  "sidebar.yesterday": "Yesterday",
  "sidebar.last7Days": "Last 7 days",
  "sidebar.last30Days": "Last 30 days",
  "sidebar.older": "Older",

  // Chat
  "chat.placeholder": "Reply…",
  "chat.reply": "Reply…",
  "chat.send": "Send message",
  "chat.stop": "Stop (Esc)",
  "chat.thinking": "Thinking",
  "chat.thinkingDone": "Thinking done",
  "chat.thinkingLabel": "Thinking…",
  "chat.analyzing": "Analyzing request",
  "chat.composing": "Thinking and composing",
  "chat.noMessages": "No messages",
  "chat.rename": "Rename",

  // Tool Calls
  "tool.command": "Command",
  "tool.file": "File",
  "tool.input": "Input",
  "tool.result": "Result",
  "tool.running": "Running…",
  "tool.failed": "Failed",
  "tool.finished": "Done",
  "tool.steps": "step(s)",

  // Dispatch
  "dispatch.fileCreated": "File created, read a file",
  "dispatch.fileOp": "File operation",
  "dispatch.commandExec": "Running command",
  "dispatch.searching": "Searching",
  "dispatch.action": "Action in progress",
  "dispatch.terminated": "Done",

  // File Card
  "fileCard.loadError": "Failed to load file content",
  "fileCard.retry": "Retry",
  "fileCard.download": "Download",

  // Code Block
  "codeBlock.copy": "Copy",
  "codeBlock.copied": "Copied",

  // Home Screen
  "home.greeting": "Hello",
  "home.subtitle": "How can I help you today?",
  "home.howCanIHelp": "How can I help you?",
  "home.upgrade": "Upgrade",
  "home.freeLimit": "You've run out of free messages until",

  // Discussions
  "discussions.title": "Discussions",
  "discussions.searchPlaceholder": "Search all discussions…",
  "discussions.empty": "No discussions.",
  "discussions.favorite": "Add to favorites",
  "discussions.unfavorite": "Remove from favorites",
  "discussions.delete": "Delete",
  "discussions.deleteConfirm": "Delete this discussion?",

  // Projects
  "projects.title": "Projects",
  "projects.create": "New project",
  "projects.namePlaceholder": "Project name",
  "projects.descPlaceholder": "Description (optional)",
  "projects.deleteConfirm": "Delete this project?",
  "projects.empty": "No projects yet. Create one to organize your discussions.",

  // Artifacts
  "artifacts.title": "Artifacts",
  "artifacts.empty": "No artifacts.",

  // Settings
  "settings.title": "Settings",
  "settings.theme": "Theme",
  "settings.profile": "Profile",
  "settings.data": "Data",
  "settings.name": "Name",
  "settings.model": "Model",
  "settings.thinkingMode": "Thinking mode",
  "settings.fontSize": "Font size",
  "settings.fontSize.sm": "Small",
  "settings.fontSize.md": "Medium",
  "settings.fontSize.lg": "Large",
  "settings.exportData": "Export all my data",
  "settings.resetData": "Reset data",
  "settings.resetConfirm": "Delete all data? This cannot be undone.",
  "settings.language": "Language",
  "settings.languageLabel": "Interface language",
  "settings.displayName": "Display name",
  "settings.defaultModel": "Default model",

  // Upgrade
  "upgrade.title": "Upgrade your account",
  "upgrade.subtitle": "Unlock more features",
  "upgrade.currentPlan": "Current plan",
  "upgrade.choosePlan": "Choose this plan",
  "upgrade.free": "Free",
  "upgrade.pro": "Pro",
  "upgrade.max": "Max",
  "upgrade.features.projects": "Access to Projects",
  "upgrade.features.artifacts": "Access to Artifacts",
  "upgrade.features.models": "Advanced models",
  "upgrade.features.priority": "Priority support",
  "upgrade.tagline.free": "To get started",
  "upgrade.tagline.pro": "For daily use",
  "upgrade.tagline.max": "For intensive use",
  "upgrade.features.claudeModels": "Access to Claude models",
  "upgrade.features.limitedMessages": "Messages limited every 5 hours",
  "upgrade.features.history": "Conversation history",
  "upgrade.features.themes": "Customizable themes",
  "upgrade.features.5xMessages": "5x more messages than Free",
  "upgrade.features.projectsArtifacts": "Access to Projects and Artifacts",
  "upgrade.features.earlyAccess": "Early access to new features",
  "upgrade.features.highestLimits": "Highest limits",
  "upgrade.features.priorityAccess": "Priority access during peaks",
  "upgrade.features.codeSpace": "Code Space included",
  "upgrade.perMonth": "month",

  // Composer
  "composer.addFiles": "Add",
  "composer.addFilesOrTemplates": "Add files or templates",
  "composer.removeFile": "Remove",
  "composer.selectModel": "Select model",
  "composer.thinkingMode": "Thinking mode",
  "composer.voiceRecord": "Voice dictation",
  "composer.voiceRecordStop": "Stop dictation",
  "composer.voiceMode": "Voice mode",
  "composer.upload": "Upload from computer",
  "composer.templates": "Message templates",

  // Notifications
  "notif.title": "What's new",
  "notif.changelog1.title": "New themes available",
  "notif.changelog1.body": "Six visual themes to choose from in Customize.",
  "notif.changelog2.title": "Improved search",
  "notif.changelog2.body": "Find any discussion instantly with Ctrl+K.",
  "notif.changelog3.title": "Automatic artifacts",
  "notif.changelog3.body":
    "Code blocks from your discussions now appear in Artifacts.",

  // Toasts
  "toast.filesAdded": "file(s) added.",
  "toast.driveAdded": "added from Drive.",
  "toast.projectCreated": "Project created.",
  "toast.fileDownloaded": "File downloaded.",
  "toast.exportDownloaded": "Export downloaded.",
  "toast.dataReset": "Data reset.",
  "toast.signedOut": "Signed out (demo) — data saved.",
  "toast.planChanged": "You switched to the",
  "toast.planFree": "You switched back to the Free plan.",
  "toast.noVoice": "Voice dictation is not available.",
  "toast.voiceError": "Dictation encountered a problem.",
  "toast.serverError": "Server error.",
  "toast.sendError": "Failed to send message.",
  "toast.limitReached": "Free message limit reached.",
  "toast.noConnection": "Server not connected. Check that the backend is running.",

  // Voice Modal
  "voice.title": "Voice mode",
  "voice.description": "Speak and your message will be sent automatically.",
  "voice.start": "Start speaking",
  "voice.stop": "Stop",

  // Drive Modal
  "drive.title": "From Google Drive",
  "drive.description": "Select a file to attach (demo).",

  // Modal
  "modal.close": "Close",

  // Prompts
  "prompt.codeExample": "Give me a code example",
  "prompt.debugCode": "Help me debug this code",
  "prompt.explainCode": "Explain this code to me",
  "prompt.refactorCode": "Refactor this code",
  "prompt.summarize": "Summarize this text in 3 key points:",
  "prompt.fixGrammar": "Fix the grammar and style of this text:",
  "prompt.writePlan": "Write a detailed plan for ",
  "prompt.explainSimple": "Explain this concept to me like I'm 12: ",

  "thinking.fast": "Fast",
  "thinking.medium": "Medium",
  "thinking.deep": "Deep",

  "agent.mulling": "Mulling",
  "agent.architected": "Architected",
  "disclaimer.text": "This is an AI and may make errors. Please verify responses.",
  "action.showMore": "Show more",
  "action.showLess": "Show less",
  "action.hideCode": "Hide code",
  "action.showCode": "Show code",
  "action.noCode": "No code to display",
  "action.consoleMessages": "Console Messages",
  "action.clear": "Clear",
  "action.download": "Download",
  "action.downloadAll": "Download all",
  "action.readAloud": "Read aloud",
  "action.goodResponse": "Good response",
  "action.badResponse": "Bad response",
  "action.regenerate": "Regenerate",
  "action.done": "_(action completed)_",

  // Sidebar (new)
  "sidebar.code": "Code",
  "sidebar.scenarioTest": "Scenario Test",

  // Artifacts viewer
  "artifacts.viewerTitle": "Artifact",

  // Confirm dialogs
  "confirm.deleteTitle": "Delete conversation",
  "confirm.deleteBody": "Are you sure you want to delete this conversation?",
  "signout.confirm": "Sign out? Your data will remain saved on this device.",

  // Conversations
  "conversations.newTitle": "New conversation",
  "toast.conversationDeleted": "Conversation deleted.",

  // Home quick actions
  "home.quickWrite": "Write",
  "home.quickLearn": "Learn",
  "home.quickCode": "Code",
  "home.quickLife": "Daily life",
  "home.quickDrive": "From Drive",
  "home.promptWrite": "Help me write ",
  "home.promptLearn": "Explain to me ",
  "home.promptCode": "Help me code ",
  "home.promptLife": "Help me with ",
};
