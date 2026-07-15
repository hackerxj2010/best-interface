import type React from "react";
import { badgeStyles, radius, transitions } from "../design-system";

interface Props {
	children: React.ReactNode;
	tone?: keyof typeof badgeStyles.tone;
	size?: keyof typeof badgeStyles.size;
	className?: string;
}

export function Badge({
	children,
	tone = "default",
	size = "sm",
	className = "",
}: Props) {
	return (
		<span
			className={`${badgeStyles.base} ${radius.full} ${transitions.colors} ${badgeStyles.tone[tone]} ${badgeStyles.size[size]} ${className}`}
		>
			{children}
		</span>
	);
}
