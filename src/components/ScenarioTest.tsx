import { ArrowLeft, FlaskConical } from "lucide-react";
import { useState } from "react";
import { useI18n } from "../i18n";
import { LANGUAGE_FLAGS, LANGUAGE_LABELS, type Language } from "../i18n/types";
import { cardStyles } from "../design-system";
import { Button } from "./Button";
import { DispatchBlock, type DispatchData, type DispatchStep } from "./DispatchBlock";
import { FileCard, type FileCardData } from "./FileCard";
import { ActionButtonRow } from "./ActionButtonRow";
import { DisclaimerFooter } from "./DisclaimerFooter";
import { MullingBlock } from "./MullingBlock";
import { SkillCallBlock, type SkillCall } from "./SkillCallBlock";
import { ThinkingNarrativeBlock } from "./ThinkingNarrativeBlock";
import { InlineCodePreview } from "./InlineCodePreview";
import { ConsoleMessages, type ConsoleEntry } from "./ConsoleMessages";
import { MultiFileCard } from "./MultiFileCard";
import { FileTag } from "./FileTag";

interface Props {
	onBack: () => void;
	setLang: (lang: Language) => void;
}

const SAMPLE_STEPS: DispatchStep[] = [
	{ id: "step-1", icon: "thinking", label: "I'll create a concise one-liner file that stays within the single-file constraint.", status: "completed" },
	{ id: "step-2", icon: "file", label: "Create a one-liner Fibonacci script", fileTag: "one_liner.py", status: "completed" },
	{ id: "step-3", icon: "file", label: "Presented file", status: "completed" },
	{ id: "step-4", icon: "check", label: "Done", status: "completed" },
];

const SAMPLE_STEPS_RUNNING: DispatchStep[] = [
	{ id: "r-1", icon: "thinking", label: "Analyzing the codebase structure...", status: "completed" },
	{ id: "r-2", icon: "file", label: "Creating new component file", fileTag: "NewComponent.tsx", status: "running" },
	{ id: "r-3", icon: "edit", label: "Updating imports and exports", status: "pending" },
	{ id: "r-4", icon: "check", label: "All changes complete", status: "pending" },
];

const SAMPLE_FILES: FileCardData[] = [
	{ fileName: "one_liner.py", fileType: "Py", fileContent: "print((lambda f: f(f, 10)) (lambda f, n: n if n < 2 else f(f, n-1) + f(f, n-2)))" },
];

const SAMPLE_MULTI_FILES: FileCardData[] = [
	{ fileName: "Game.ts", fileType: "TS", fileContent: "export class Game { start() { console.log('Starting game...'); } }" },
	{ fileName: "index.html", fileType: "HTML", fileContent: "<!DOCTYPE html><html><body><canvas id='game'></canvas></body></html>" },
	{ fileName: "package.json", fileType: "JSON", fileContent: '{"name":"game","version":"1.0.0"}' },
];

const SAMPLE_SKILLS: SkillCall[] = [
	{ id: "s1", type: "skill", label: "Check frontend design skill", skillTag: "Script", status: "completed" },
	{ id: "s2", type: "read", label: "Read frontend design skill for game UI styling", status: "completed" },
	{ id: "s3", type: "write", label: "Create 3D skateboarding game using Three.js", fileTag: "skateboard-3d.html", status: "running" },
];

const SAMPLE_NARRATIVES = [
	"I'm planning to build a 3D skateboarding game using Three.js in an HTML artifact with JavaScript from a CDN, since that's simpler than dealing with TypeScript compilation in the browser environment.",
	"I'm setting up a three.js scene with a skateboarding game where the player controls a skater on a board using arrow keys to move and space to jump, navigating through ramps while collecting coins for points.",
];

const SAMPLE_CONSOLE: ConsoleEntry[] = [
	{ id: "c1", type: "error", message: "Uncaught Error: Uncaught TypeError: THREE.CapsuleGeometry is not a constructor" },
	{ id: "c2", type: "warning", message: "Warning: You are using the in-browser Babel transformer. Be sure to precompile your scripts for production" },
];

const SAMPLE_CODE = `print((lambda f: f(f, 10))(lambda f, n: n if n < 2 else f(f, n-1) + f(f, n-2)))`;

const LANGUAGES: Language[] = ["en", "fr", "es", "pt", "ru", "zh", "uk", "ja"];

type Tab = "file" | "dispatch" | "dispatch-running" | "multi-files" | "skills" | "narratives" | "code-preview" | "console" | "actions" | "i18n";

export function ScenarioTest({ onBack, setLang }: Props) {
	const { t, lang } = useI18n();
	const [activeTab, setActiveTab] = useState<Tab>("file");

	const TABS: { id: Tab; label: string }[] = [
		{ id: "file", label: "FileCard" },
		{ id: "dispatch", label: "Dispatch" },
		{ id: "dispatch-running", label: "Running" },
		{ id: "multi-files", label: "Multi Files" },
		{ id: "skills", label: "Skill Calls" },
		{ id: "narratives", label: "Narratives" },
		{ id: "code-preview", label: "Code Preview" },
		{ id: "console", label: "Console" },
		{ id: "actions", label: "Actions" },
		{ id: "i18n", label: "i18n" },
	];

	return (
		<div className="h-full overflow-y-auto" style={{ background: "var(--bg-primary)" }}>
			<div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 flex flex-col gap-8">
				<div className="flex items-center gap-3">
					<Button variant="ghost" size="sm" onClick={onBack}>
						<ArrowLeft size={14} />
						{t["global.back"]}
					</Button>
					<div>
						<h1 className="text-lg font-semibold text-(--text-primary) flex items-center gap-2">
						<FlaskConical size={18} className="text-(--accent)" />
						{t["sidebar.scenarioTest"]}
					</h1>
						<p className="text-xs text-(--text-tertiary)">
							Temporary test page to verify all agent UI components
						</p>
					</div>
				</div>

				<div className="flex gap-1 flex-wrap">
					{TABS.map((tab) => (
						<Button
							key={tab.id}
							variant={activeTab === tab.id ? "secondary" : "tertiary"}
							size="sm"
							onClick={() => setActiveTab(tab.id)}
						>
							{tab.label}
						</Button>
					))}
				</div>

				{activeTab === "file" && (
					<section className="flex flex-col gap-4">
						<h2 className="text-sm font-semibold text-(--text-primary)">FileCard Component</h2>
						<p className="text-xs text-(--text-secondary)">A card showing a file with icon, name, type, and download button.</p>
						<FileCard file={SAMPLE_FILES[0]} />
						<FileCard file={{ fileName: "readme.md", fileType: "MD", fileContent: "# Hello World" }} />
						<FileCard file={{ fileName: "app.tsx", fileType: "TSX", fileContent: "export default function App() { return <div>Hi</div>; }" }} />
						<FileCard file={{ fileName: "data.json", fileType: "JSON" }} />
					</section>
				)}

				{activeTab === "dispatch" && (
					<section className="flex flex-col gap-4">
						<h2 className="text-sm font-semibold text-(--text-primary)">DispatchBlock Component</h2>
						<p className="text-xs text-(--text-secondary)">A vertical timeline showing tool execution steps with custom icons.</p>
						<DispatchBlock dispatch={{ header: "File created, read a file", steps: SAMPLE_STEPS, summaryText: "Done", files: SAMPLE_FILES }} />
					</section>
				)}

				{activeTab === "dispatch-running" && (
					<section className="flex flex-col gap-4">
						<h2 className="text-sm font-semibold text-(--text-primary)">DispatchBlock — Running State</h2>
						<p className="text-xs text-(--text-secondary)">Shows the timeline with steps in different states.</p>
						<DispatchBlock dispatch={{ header: "Running command", steps: SAMPLE_STEPS_RUNNING }} />
					</section>
				)}

				{activeTab === "multi-files" && (
					<section className="flex flex-col gap-4">
						<h2 className="text-sm font-semibold text-(--text-primary)">MultiFileCard Component</h2>
						<p className="text-xs text-(--text-secondary)">Multiple file cards with download all button.</p>
						<MultiFileCard files={SAMPLE_MULTI_FILES} />
					</section>
				)}

				{activeTab === "skills" && (
					<section className="flex flex-col gap-4">
						<h2 className="text-sm font-semibold text-(--text-primary)">SkillCallBlock Component</h2>
						<p className="text-xs text-(--text-secondary)">Tool calls with skill tags, file tags, and inline code preview.</p>
						{SAMPLE_SKILLS.map((s) => <SkillCallBlock key={s.id} skill={s} />)}
					</section>
				)}

				{activeTab === "narratives" && (
					<section className="flex flex-col gap-4">
						<h2 className="text-sm font-semibold text-(--text-primary)">ThinkingNarrativeBlock Component</h2>
						<p className="text-xs text-(--text-secondary)">Extended thinking paragraphs within the dispatch timeline.</p>
						{SAMPLE_NARRATIVES.map((n, i) => <ThinkingNarrativeBlock key={i} text={n} />)}
						<ThinkingNarrativeBlock text="Mulling" isThinking />
					</section>
				)}

				{activeTab === "code-preview" && (
					<section className="flex flex-col gap-4">
						<h2 className="text-sm font-semibold text-(--text-primary)">InlineCodePreview Component</h2>
						<p className="text-xs text-(--text-secondary)">Collapsible code preview within a tool call step.</p>
						<InlineCodePreview code={SAMPLE_CODE} language="python" />
						<InlineCodePreview code={'#hud .score { font-size:38px; font-weight:bold; }'} language="css" initiallyOpen />
					</section>
				)}

				{activeTab === "console" && (
					<section className="flex flex-col gap-4">
						<h2 className="text-sm font-semibold text-(--text-primary)">ConsoleMessages Component</h2>
						<p className="text-xs text-(--text-secondary)">Console panel showing errors and warnings.</p>
						<div className={`${cardStyles.base} overflow-hidden`}>
							<ConsoleMessages entries={SAMPLE_CONSOLE} />
						</div>
					</section>
				)}

				{activeTab === "actions" && (
					<section className="flex flex-col gap-4">
						<h2 className="text-sm font-semibold text-(--text-primary)">ActionButtonRow & DisclaimerFooter</h2>
						<p className="text-xs text-(--text-secondary)">Action buttons below responses and disclaimer text.</p>
						<div className={`${cardStyles.base} p-4 group`}>
							<p className="text-sm text-(--text-primary)">Here's your code — run it with python one_liner.py</p>
							<ActionButtonRow />
						</div>
						<p className="text-xs text-(--text-tertiary)">File tags:</p>
						<div className="flex gap-2">
							<FileTag tag="Script" />
							<FileTag tag="HTML" />
							<FileTag tag="TS" />
							<FileTag tag="CSS" />
						</div>
						<DisclaimerFooter />
					</section>
				)}

				{activeTab === "i18n" && (
					<section className="flex flex-col gap-4">
						<h2 className="text-sm font-semibold text-(--text-primary)">i18n Language Selector</h2>
						<p className="text-xs text-(--text-secondary)">Click a language to switch the interface language.</p>
						<div className="grid grid-cols-2 gap-2">
							{LANGUAGES.map((l) => {
								const selected = lang === l;
								return (
									<button
										key={l}
										onClick={() => setLang(l)}
										className={`flex items-center gap-2.5 px-3 py-2.5 rounded-lg border text-left text-sm transition-all duration-150 ${
											selected ? "border-(--accent) bg-(--accent)/5 text-(--text-primary)" : "border-(--border) bg-(--bg-elevated) text-(--text-secondary) hover:border-(--border-strong) hover:bg-(--bg-hover)"
										}`}
									>
										<span className="text-lg">{LANGUAGE_FLAGS[l]}</span>
										<span className="flex-1 font-medium">{LANGUAGE_LABELS[l]}</span>
										{selected && <span className="w-2 h-2 rounded-full bg-(--accent)" />}
									</button>
								);
							})}
						</div>
						<div className={`${cardStyles.base} p-4`}>
							<h3 className="text-xs font-semibold text-(--text-primary) mb-3">Sample translated strings:</h3>
							<div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
								{["chat.placeholder", "sidebar.chats", "settings.title", "home.greeting", "tool.running", "fileCard.download"].map((key) => (
									<div key={key} className="flex justify-between p-2 rounded bg-(--bg-hover)">
										<span className="text-(--text-tertiary)">{key}</span>
										<span className="text-(--text-primary) font-medium">{t[key as keyof typeof t]}</span>
									</div>
								))}
							</div>
						</div>
					</section>
				)}
			</div>
		</div>
	);
}
