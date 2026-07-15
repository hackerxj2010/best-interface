import type { LucideIcon } from "lucide-react";
import React from "react";
import { iconSizes } from "../design-system";

type IconSize = keyof typeof iconSizes;

interface IconProps {
	icon: LucideIcon;
	size?: IconSize | number;
	className?: string;
	strokeWidth?: number;
}

export function Icon({
	icon: LucideIconComponent,
	size = "md",
	className = "",
	strokeWidth,
}: IconProps) {
	const pixelSize = typeof size === "number" ? size : iconSizes[size];
	return (
		<LucideIconComponent
			size={pixelSize}
			className={`shrink-0 ${className}`}
			strokeWidth={strokeWidth}
		/>
	);
}
