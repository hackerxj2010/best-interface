import type React from "react";
import { cardStyles } from "../design-system";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
	hover?: boolean;
	interactive?: boolean;
}

export function Card({
	hover,
	interactive,
	className = "",
	children,
	...props
}: CardProps) {
	return (
		<div
			className={`${cardStyles.base} ${hover ? cardStyles.hover : ""} ${interactive ? cardStyles.interactive : ""} ${className}`}
			{...props}
		>
			{children}
		</div>
	);
}
