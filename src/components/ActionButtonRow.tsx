import { Copy, RefreshCw, ThumbsDown, ThumbsUp, Volume2 } from "lucide-react";
import { useState } from "react";
import { useI18n } from "../i18n";
import { transitions } from "../design-system";
import { Button } from "./Button";

interface Props {
	onCopy?: () => void;
	onRegenerate?: () => void;
}

export function ActionButtonRow({ onCopy, onRegenerate }: Props) {
	const [copied, setCopied] = useState(false);
	const [liked, setLiked] = useState<"up" | "down" | null>(null);
	const { t } = useI18n();

	const handleCopy = () => {
		onCopy?.();
		setCopied(true);
		setTimeout(() => setCopied(false), 2000);
	};

	return (
		<div className="flex items-center gap-1 mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
			<Button
				variant="icon"
				size="sm"
				onClick={handleCopy}
				title={copied ? t["codeBlock.copied"] : t["codeBlock.copy"]}
				className="text-(--text-tertiary) hover:text-(--text-primary)"
			>
				{copied ? <Copy size={14} className="text-(--success)" /> : <Copy size={14} />}
			</Button>
			<Button
				variant="icon"
				size="sm"
				title={t["action.readAloud"]}
				className="text-(--text-tertiary) hover:text-(--text-primary)"
			>
				<Volume2 size={14} />
			</Button>
			<Button
				variant="icon"
				size="sm"
				onClick={() => setLiked(liked === "up" ? null : "up")}
				title={t["action.goodResponse"]}
				className={liked === "up" ? "text-(--success)" : "text-(--text-tertiary) hover:text-(--text-primary)"}
			>
				<ThumbsUp size={14} />
			</Button>
			<Button
				variant="icon"
				size="sm"
				onClick={() => setLiked(liked === "down" ? null : "down")}
				title={t["action.badResponse"]}
				className={liked === "down" ? "text-(--danger)" : "text-(--text-tertiary) hover:text-(--text-primary)"}
			>
				<ThumbsDown size={14} />
			</Button>
			{onRegenerate && (
				<Button
					variant="icon"
					size="sm"
					onClick={onRegenerate}
					title={t["action.regenerate"]}
					className="text-(--text-tertiary) hover:text-(--text-primary)"
				>
					<RefreshCw size={14} />
				</Button>
			)}
		</div>
	);
}
