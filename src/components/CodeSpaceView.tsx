import { Download } from "lucide-react";
import React from "react";
import { surfaceStyles, typography } from "../design-system";
import { Button } from "./Button";
import { TextArea } from "./Input";

interface Props {
	code: string;
	onChange: (v: string) => void;
	onDownload: () => void;
}

export function CodeSpaceView({ code, onChange, onDownload }: Props) {
	return (
		<div className="flex-1 flex flex-col px-4 sm:px-6 py-6 min-h-0">
			<div className="max-w-3xl w-full mx-auto flex flex-col flex-1 min-h-0">
				<div className="flex items-center justify-between mb-3">
					<h2 className={typography.h1}>Espace Code</h2>
					<Button variant="primary" size="sm" onClick={onDownload}>
						<Download size={14} /> Télécharger
					</Button>
				</div>
				<TextArea
					value={code}
					onChange={(e) => onChange(e.target.value)}
					spellCheck={false}
					variant="elevated"
					className="flex-1 w-full rounded-lg p-4 text-[13px] font-mono resize-none"
				/>
			</div>
		</div>
	);
}
