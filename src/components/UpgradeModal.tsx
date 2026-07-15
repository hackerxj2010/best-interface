import { AlertCircle, Check } from "lucide-react";
import React from "react";
import { cardStyles } from "../design-system";
import { useI18n } from "../i18n";
import type { PlanId, Profile } from "../types";
import { Button } from "./Button";
import { Card } from "./Card";
import { Modal } from "./Modal";

interface Props {
	open: boolean;
	onClose: () => void;
	profile: Profile;
	reason?: string | null;
	onChoose: (plan: PlanId) => void;
}

export function UpgradeModal({
	open,
	onClose,
	profile,
	reason,
	onChoose,
}: Props) {
	if (!open) return null;
	const { t } = useI18n();

	const PLANS: {
		id: PlanId;
		price: string;
		tagline: string;
		features: string[];
	}[] = [
		{
			id: "Free",
			price: "0 €",
			tagline: t["upgrade.tagline.free"],
			features: [
				t["upgrade.features.claudeModels"],
				t["upgrade.features.limitedMessages"],
				t["upgrade.features.history"],
				t["upgrade.features.themes"],
			],
		},
		{
			id: "Pro",
			price: "18 €",
			tagline: t["upgrade.tagline.pro"],
			features: [
				t["upgrade.features.5xMessages"],
				t["upgrade.features.projectsArtifacts"],
				t["upgrade.features.earlyAccess"],
				t["upgrade.features.themes"],
			],
		},
		{
			id: "Max",
			price: "90 €",
			tagline: t["upgrade.tagline.max"],
			features: [
				t["upgrade.features.highestLimits"],
				t["upgrade.features.priorityAccess"],
				t["upgrade.features.codeSpace"],
				t["upgrade.features.priority"],
			],
		},
	];

	return (
		<Modal title={t["upgrade.title"]} onClose={onClose} width="max-w-3xl">
			{reason && (
				<div
					className={`flex items-start gap-2 px-3 py-2 mb-4 text-sm bg-(--bg-hover) text-(--text-secondary) animate-slide-up ${cardStyles.base}`}
				>
					<AlertCircle size={15} className="mt-0.5 shrink-0" /> {reason}
				</div>
			)}
			<div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
				{PLANS.map((p) => {
					const current = p.id === profile.plan;
					return (
						<Card
							key={p.id}
							hover
							className="p-4 flex flex-col"
							style={{ borderColor: current ? "var(--accent)" : undefined }}
						>
							<div className="flex items-center justify-between">
								<span className="font-semibold text-sm text-(--text-primary)">
									{t[`upgrade.${p.id.toLowerCase()}` as keyof typeof t] || p.id}
								</span>
								{current && (
									<span className="text-xs px-2 py-0.5 rounded-full font-medium bg-(--accent) text-(--accent-text)">
										{t["upgrade.currentPlan"]}
									</span>
								)}
							</div>
							<div className="text-xs mb-2 text-(--text-tertiary)">
								{p.tagline}
							</div>
							<div className="text-xl font-medium mb-3 text-(--text-primary)">
								{p.price}
								<span className="text-xs font-normal text-(--text-tertiary)">
									/{t["upgrade.perMonth"]}
								</span>
							</div>
							<ul className="flex flex-col gap-1.5 mb-4 flex-1">
								{p.features.map((f, i) => (
									<li
										key={i}
										className="flex items-start gap-1.5 text-xs text-(--text-secondary)"
									>
										<Check
											size={12}
											className="mt-0.5 shrink-0 text-(--accent)"
										/>{""}
										{f}
									</li>
								))}
							</ul>
							<Button
								variant={current ? "secondary" : "primary"}
								size="sm"
								onClick={() => onChoose(p.id)}
								disabled={current}
								className="w-full"
							>
								{current ? t["upgrade.currentPlan"] : t["upgrade.choosePlan"]}
							</Button>
						</Card>
					);
				})}
			</div>
		</Modal>
	);
}
