import type React from "react";

interface Props {
	title: string;
	children: React.ReactNode;
}

export function SideSection({ title, children }: Props) {
	return (
		<div className="mb-4">
			<div className="flex items-center justify-between px-2 mb-1">
				<div className="text-xs font-semibold uppercase tracking-wider text-(--text-secondary)">
					{title}
				</div>
			</div>
			<div className="flex flex-col gap-0.5">{children}</div>
		</div>
	);
}
