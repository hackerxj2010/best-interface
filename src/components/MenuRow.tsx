import type React from "react";
import { focusRing, transitions } from "../design-system";

interface Props {
	icon: React.ReactNode;
	label: string;
	onClick: () => void;
	danger?: boolean;
}

export function MenuRow({ icon, label, onClick, danger }: Props) {
	return (
		<button
			onClick={onClick}
			className={`
        w-full flex items-center gap-2 rounded-sm px-2.5 py-1.5 text-sm
        ${transitions.colors} font-medium text-left
        ${focusRing}
        ${
					danger
						? "text-(--danger) hover:bg-(--danger)/10"
						: "text-(--text-secondary) hover:bg-(--bg-hover) hover:text-(--text-primary)"
				}
      `}
		>
			{icon}
			<span className="truncate">{label}</span>
		</button>
	);
}
