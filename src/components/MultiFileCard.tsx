import { Download, FolderArchive, FileCode, FileText, FileJson } from "lucide-react";
import { useI18n } from "../i18n";
import { Button } from "./Button";
import { FileTag } from "./FileTag";


export interface FileCardData {
  fileName: string;
  fileType: string;
  fileSize?: string;
  content?: string;
}

interface Props {
  files: FileCardData[];
  onDownloadAll?: () => void;
  onDownloadFile?: (file: FileCardData) => void;
}

function getFileIcon(fileType: string) {
  const lower = fileType.toLowerCase();
  if (lower === "html" || lower === "htm") return <FileCode size={18} className="text-orange-400" />;
  if (lower === "ts" || lower === "tsx") return <FileCode size={18} className="text-blue-400" />;
  if (lower === "js" || lower === "jsx") return <FileCode size={18} className="text-yellow-400" />;
  if (lower === "json") return <FileJson size={18} className="text-green-400" />;
  if (lower === "css") return <FileCode size={18} className="text-pink-400" />;
  if (lower === "py") return <FileCode size={18} className="text-emerald-400" />;
  return <FileText size={18} className="text-(--text-tertiary)" />;
}

export function MultiFileCard({ files, onDownloadAll, onDownloadFile }: Props) {
  const { t } = useI18n();

  if (files.length === 0) return null;

  return (
    <div className="flex flex-col gap-2 animate-fade-in">
      {/* File cards in vertical stack */}
      {files.map((file, i) => (
        <div
          key={`${file.fileName}-${i}`}
          className="flex items-center gap-3 p-3 rounded-lg border border-(--border) bg-(--bg-elevated) hover:bg-(--bg-hover) transition-colors"
        >
          {/* File icon */}
          <div className="shrink-0">
            {getFileIcon(file.fileType)}
          </div>

          {/* File info */}
          <div className="flex-1 min-w-0">
            <div className="text-sm font-medium text-(--text-primary) truncate">{file.fileName}</div>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span className="text-[10px] text-(--text-tertiary)">Code</span>
              <span className="text-[10px] text-(--text-tertiary)">·</span>
              <FileTag tag={file.fileType} />
            </div>
          </div>

          {/* Download button */}
          <Button
            variant="secondary"
            size="sm"
            onClick={() => onDownloadFile?.(file)}
            className="shrink-0 gap-1.5"
          >
            <Download size={12} />
            <span className="text-xs">{t["action.download"]}</span>
          </Button>
        </div>
      ))}

      {/* Download all button */}
      {files.length > 1 && (
        <button
          onClick={onDownloadAll}
          className="flex items-center gap-2 px-3 py-2 text-xs font-medium text-(--text-secondary) hover:text-(--text-primary) hover:bg-(--bg-hover) rounded-lg transition-colors"
        >
          <FolderArchive size={14} />
          <span>{t["action.downloadAll"]}</span>
        </button>
      )}
    </div>
  );
}
