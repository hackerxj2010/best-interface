import { useI18n } from "../i18n";

export function DisclaimerFooter() {
	const { t } = useI18n();

	return (
		<div className="text-center py-3 px-4 text-[11px] text-(--text-tertiary) border-t border-(--border)">
			{t["disclaimer.text"]}
		</div>
	);
}
