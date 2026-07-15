import { Download, FileText, RefreshCw, AlertCircle } from "lucide-react";
import { cardStyles, transitions } from "../design-system";
import { useI18n } from "../i18n";
import { Button } from "./Button";

export interface FileCardData {
  fileName: string;
  fileType: string;
  fileSize?: string;
  fileContent?: string;
  fileUrl?: string;
  error?: boolean;
}

interface Props {
  file: FileCardData;
  onDownload?: (file: FileCardData) => void;
  onRetry?: (file: FileCardData) => void;
}

function getFileIconColor(fileType: string): string {
  const lower = fileType.toLowerCase();
  if (lower.includes("py") || lower.includes("python")) return "#3572A5";
  if (lower.includes("js") || lower.includes("javascript")) return "#f1e05a";
  if (lower.includes("ts") || lower.includes("typescript")) return "#3178c6";
  if (lower.includes("html") || lower.includes("css")) return "#e34c26";
  if (lower.includes("json")) return "#563d7c";
  if (lower.includes("md") || lower.includes("markdown")) return "#083fa1";
  return "var(--accent)";
}

function getDefaultDownloadContent(file: FileCardData): string {
  if (file.fileContent) return file.fileContent;
  if (file.fileUrl) return `// Download from: ${file.fileUrl}`;
  return `// ${file.fileName}\n// No content available`;
}

export function FileCard({ file, onDownload, onRetry }: Props) {
  const { t } = useI18n();

  const handleDownload = () => {
    if (onDownload) {
      onDownload(file);
      return;
    }

    const content = getDefaultDownloadContent(file);
    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = file.fileName;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Error state
  if (file.error) {
    return (
      <div
        className={`flex items-center gap-3 px-4 py-3 ${cardStyles.base} ${transitions.default} animate-slide-up`}
        style={{
          background: "var(--bg-hover)",
          borderColor: "var(--danger)",
        }}
      >
        <div
          className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
          style={{ background: "rgba(239, 68, 68, 0.1)" }}
        >
          <AlertCircle size={20} className="text-red-400" />
        </div>

        <div className="flex-1 min-w-0">
          <div className="text-sm font-medium text-(--text-primary) truncate">
            {file.fileName}
          </div>
          <div className="text-xs text-red-400 mt-0.5">
            {t["fileCard.loadError"] || "Failed to load file content"}
          </div>
        </div>

        {onRetry && (
          <Button
            variant="secondary"
            size="sm"
            onClick={() => onRetry(file)}
            className="shrink-0 gap-1.5"
          >
            <RefreshCw size={13} />
            {t["fileCard.retry"] || "Retry"}
          </Button>
        )}
      </div>
    );
  }

  return (
    <div
      className={`flex items-center gap-3 px-4 py-3 ${cardStyles.base} ${transitions.default} animate-slide-up`}
      style={{
        background: "var(--bg-hover)",
        borderColor: "var(--border-strong)",
      }}
    >
      <div
        className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
        style={{
          background: `${getFileIconColor(file.fileType)}15`,
        }}
      >
        <FileText
          size={20}
          style={{ color: getFileIconColor(file.fileType) }}
        />
      </div>

      <div className="flex-1 min-w-0">
        <div className="text-sm font-medium text-(--text-primary) truncate">
          {file.fileName}
        </div>
        <div className="text-xs text-(--text-tertiary) mt-0.5">
          {file.fileType}
          {file.fileSize && (
            <span className="ml-1.5">· {file.fileSize}</span>
          )}
        </div>
      </div>

      <Button
        variant="secondary"
        size="sm"
        onClick={handleDownload}
        disabled={!file.fileContent && !file.fileUrl}
        className="shrink-0 gap-1.5"
      >
        <Download size={13} />
        {t["action.download"]}
      </Button>
    </div>
  );
}
