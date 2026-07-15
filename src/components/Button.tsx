import type React from "react";
import { buttonVariants, transitions } from "../design-system";

type ButtonVariant = keyof typeof buttonVariants;

interface Props extends React.ButtonHTMLAttributes<HTMLButtonElement> {
	variant?: ButtonVariant;
	size?: "sm" | "md" | "lg";
	children: React.ReactNode;
}

const sizeClasses = {
	sm: "h-8 px-2.5 text-xs gap-1.5 min-h-[32px]",
	md: "h-10 px-3.5 text-sm gap-1.5 min-h-[40px]",
	lg: "h-11 px-4 text-sm gap-2 min-h-[44px]",
};

const iconSizeClasses = {
	sm: "w-8 h-8 min-w-[32px] min-h-[32px]",
	md: "w-10 h-10 min-w-[40px] min-h-[40px]",
	lg: "w-11 h-11 min-w-[44px] min-h-[44px]",
};

export function Button({
	variant = "secondary",
	size = "md",
	children,
	className = "",
	disabled,
	...props
}: Props) {
	const base = buttonVariants[variant];
	const sizing = variant === "icon" ? iconSizeClasses[size] : sizeClasses[size];

	return (
		<button
			disabled={disabled}
			className={`${base} ${sizing} ${className}`}
			{...props}
		>
			{children}
		</button>
	);
}
