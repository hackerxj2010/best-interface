import {
  ArrowUp,
  Check,
  ChevronDown,
  Cloud,
  FileText,
  Mic,
  Plus,
  Upload,
  Volume2,
  X,
} from "lucide-react";
import React, { useEffect, useRef } from "react";
import { composerWrapper, focusRing, transitions } from "../design-system";
import { useI18n } from "../i18n";
import { Button } from "./Button";
import { MenuDivider, MenuItem, MenuLabel, MenuPanel } from "./Menu";

const MODELS = ["Opus 4.8", "Sonnet 5", "Haiku 4.5"];

interface Props {
  value: string;
  onChange: (v: string) => void;
  onSend: () => void;
  disabled: boolean;
  isSending: boolean;
  attachedFiles: string[];
  removeAttachedFile: (n: string) => void;
  textareaRef: React.RefObject<HTMLTextAreaElement>;
  model: string;
  thinkingMode: string;
  setModel: (m: string) => void;
  setThinkingMode: (m: string) => void;
  onPickFile: () => void;
  onDrive: () => void;
  onTemplate: (text: string) => void;
  isRecording: boolean;
  onMic: () => void;
  onVoiceMode: () => void;
  placeholder: string;
  compact?: boolean;
}

export function ComposerBox(props: Props) {
  const {
    value, onChange, onSend, disabled,
    attachedFiles, removeAttachedFile,
    textareaRef,
    model, thinkingMode, setModel, setThinkingMode,
    onPickFile, onDrive, onTemplate,
    isRecording, onMic, onVoiceMode,
    placeholder, compact,
  } = props;

  const [modelMenuOpen, setModelMenuOpen] = React.useState(false);
  const [thinkMenuOpen, setThinkMenuOpen] = React.useState(false);
  const [attachMenuOpen, setAttachMenuOpen] = React.useState(false);
  const { t } = useI18n();

  const THINKING_MODES = [t["thinking.fast"], t["thinking.medium"], t["thinking.deep"]];

  const TEMPLATES = [
    t["prompt.summarize"],
    t["prompt.fixGrammar"],
    t["prompt.writePlan"],
    t["prompt.explainSimple"],
  ];

  const autosize = () => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = Math.min(el.scrollHeight, 220) + "px";
  };

  useEffect(() => { autosize(); }, [value]);

  useEffect(() => {
    const handler = () => { setModelMenuOpen(false); setThinkMenuOpen(false); setAttachMenuOpen(false); };
    window.addEventListener("click", handler);
    return () => window.removeEventListener("click", handler);
  }, []);

  const menuItemClass = `w-full flex items-center justify-between rounded-md px-3 py-2 text-[13px] text-(--text-secondary) hover:bg-(--bg-hover) hover:text-(--text-primary) transition-colors duration-100 ${focusRing}`;

  return (
    <div className={`w-full ${compact ? "max-w-[680px]" : "max-w-2xl"} mx-auto relative`}>
      <div className={`${composerWrapper} overflow-visible`}>
        {/* Attached files */}
        {attachedFiles.length > 0 && (
          <div className="flex flex-wrap gap-1.5 px-3.5 pt-3">
            {attachedFiles.map((f) => (
              <span
                key={f}
                className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 bg-(--bg-hover) text-(--text-secondary) text-[11px] transition-colors"
              >
                <FileText size={11} strokeWidth={2} />
                <span className="max-w-[160px] truncate">{f}</span>
                <button
                  onClick={() => removeAttachedFile(f)}
                  className="text-(--text-tertiary) hover:text-(--text-primary) transition-colors rounded-full p-0.5 hover:bg-(--bg-active)"
                  aria-label={`${t["composer.removeFile"]} ${f}`}
                >
                  <X size={9} strokeWidth={2.5} />
                </button>
              </span>
            ))}
          </div>
        )}

        {/* Textarea */}
        <textarea
          ref={textareaRef}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              if (!disabled) onSend();
            }
          }}
          placeholder={placeholder}
          rows={1}
          disabled={disabled}
          className="composer-textarea w-full bg-transparent outline-none resize-none text-[14px] placeholder:text-(--text-tertiary) text-(--text-primary) px-3.5 py-2.5"
          style={{ maxHeight: 220 } as React.CSSProperties}
        />

        {/* Bottom bar */}
        <div className="flex items-center justify-between px-3 pb-2.5 pt-1.5 border-t border-(--border-subtle) relative z-10">
          {/* Left: attach + model + thinking */}
          <div className="flex items-center gap-0.5">
            {/* Attach menu */}
            <div className="relative">
              <Button
                variant="icon" size="sm"
                title={t["composer.addFiles"]}
                onClick={(e) => { e.stopPropagation(); setAttachMenuOpen(!attachMenuOpen); }}
                aria-label={t["composer.addFilesOrTemplates"]}
                className="!w-8 !h-8"
              >
                <Plus size={15} strokeWidth={2} />
              </Button>
              {attachMenuOpen && (
                <MenuPanel className="absolute bottom-full mb-1.5 left-0 w-60" onClick={(e) => e.stopPropagation()}>
                  <MenuItem icon={<Upload size={14} strokeWidth={2} />} label={t["composer.upload"]} shortcut="Ctrl+Shift+U"
                    onClick={() => { onPickFile(); setAttachMenuOpen(false); }} />
                  <MenuItem icon={<Cloud size={14} strokeWidth={2} />} label={t["drive.title"]} shortcut="Ctrl+Shift+D"
                    onClick={() => { onDrive(); setAttachMenuOpen(false); }} />
                  <MenuDivider />
                  <MenuLabel>{t["composer.templates"]}</MenuLabel>
                  {TEMPLATES.map((tmpl) => (
                    <button key={tmpl} onClick={() => { onTemplate(tmpl); setAttachMenuOpen(false); }}
                      className="w-full text-left rounded-md px-3 py-1.5 text-[12px] text-(--text-secondary) hover:bg-(--bg-hover) hover:text-(--text-primary) transition-colors truncate">
                      {tmpl}
                    </button>
                  ))}
                </MenuPanel>
              )}
            </div>

            {/* Model selector */}
            <div className="relative">
              <Button
                variant="tertiary" size="sm"
                onClick={(e) => { e.stopPropagation(); setModelMenuOpen(!modelMenuOpen); }}
                aria-label={t["composer.selectModel"]}
                className="!px-2 !py-1 !text-[12px] !font-normal !h-7"
              >
                <span className="max-w-[80px] truncate">{model}</span>
                <ChevronDown size={12} strokeWidth={2} />
              </Button>
              {modelMenuOpen && (
                <MenuPanel className="absolute bottom-full mb-1.5 left-0 w-56" onClick={(e) => e.stopPropagation()}>
                  {MODELS.map((m) => (
                    <button key={m} onClick={() => { setModel(m); setModelMenuOpen(false); }}
                      className={menuItemClass}>
                      <span>{m}</span>
                      {model === m && <Check size={13} strokeWidth={2} className="text-(--accent)" />}
                    </button>
                  ))}
                </MenuPanel>
              )}
            </div>

            {/* Thinking mode */}
            <div className="relative">
              <Button
                variant="tertiary" size="sm"
                onClick={(e) => { e.stopPropagation(); setThinkMenuOpen(!thinkMenuOpen); }}
                aria-label={t["composer.thinkingMode"]}
                className="!px-2 !py-1 !text-[12px] !font-normal !h-7"
              >
                <span className="max-w-[60px] truncate">{thinkingMode}</span>
                <ChevronDown size={12} strokeWidth={2} />
              </Button>
              {thinkMenuOpen && (
                <MenuPanel className="absolute bottom-full mb-1.5 left-0 w-36" onClick={(e) => e.stopPropagation()}>
                  {THINKING_MODES.map((m) => (
                    <button key={m} onClick={() => { setThinkingMode(m); setThinkMenuOpen(false); }}
                      className={menuItemClass}>
                      <span>{m}</span>
                      {thinkingMode === m && <Check size={13} strokeWidth={2} className="text-(--accent)" />}
                    </button>
                  ))}
                </MenuPanel>
              )}
            </div>
          </div>

          {/* Right: mic + send */}
          <div className="flex items-center gap-1">
            <Button
              variant="icon" size="sm"
              title={isRecording ? t["composer.voiceRecordStop"] : t["composer.voiceRecord"]}
              onClick={(e) => { e.stopPropagation(); onMic(); }}
              aria-label={isRecording ? t["composer.voiceRecordStop"] : t["composer.voiceRecord"]}
              className={`!w-8 !h-8 ${isRecording ? "text-(--danger)" : ""}`}
            >
              <Mic size={15} strokeWidth={2} />
            </Button>

            {value.trim() ? (
              <Button
                variant="primary" size="md"
                onClick={(e) => { e.stopPropagation(); onSend(); }}
                disabled={disabled}
                title={t["chat.send"]}
                aria-label={t["chat.send"]}
                className="!w-8 !h-8 !min-w-[32px] !min-h-[32px] !p-0 !rounded-full !text-[13px]"
              >
                <ArrowUp size={14} strokeWidth={2} />
              </Button>
            ) : (
              <Button
                variant="icon" size="sm"
                title={t["composer.voiceMode"]}
                onClick={(e) => { e.stopPropagation(); onVoiceMode(); }}
                aria-label={t["composer.voiceMode"]}
                className="!w-8 !h-8"
              >
                <Volume2 size={15} strokeWidth={2} />
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
