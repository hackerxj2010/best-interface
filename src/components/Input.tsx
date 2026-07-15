import React from "react";
import { focusRing, inputStyles } from "../design-system";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
	variant?: "default" | "elevated";
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
	({ className = "", variant = "default", ...props }, ref) => {
		return (
			<input
				ref={ref}
				className={`${inputStyles.base} ${inputStyles[variant]} ${focusRing} ${className}`}
				{...props}
			/>
		);
	},
);
Input.displayName = "Input";

interface TextAreaProps
	extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
	variant?: "default" | "elevated";
}

export const TextArea = React.forwardRef<HTMLTextAreaElement, TextAreaProps>(
	({ className = "", variant = "default", ...props }, ref) => {
		return (
			<textarea
				ref={ref}
				className={`${inputStyles.base} ${inputStyles[variant]} ${focusRing} ${className}`}
				{...props}
			/>
		);
	},
);
TextArea.displayName = "TextArea";

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
	variant?: "default" | "elevated";
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
	({ className = "", variant = "default", children, ...props }, ref) => {
		return (
			<select
				ref={ref}
				className={`${inputStyles.base} ${inputStyles[variant]} ${focusRing} ${className}`}
				{...props}
			>
				{children}
			</select>
		);
	},
);
Select.displayName = "Select";
