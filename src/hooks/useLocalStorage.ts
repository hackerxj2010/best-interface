import { useCallback, useEffect, useState } from "react";

export function useLocalStorage<T>(
	key: string,
	initialValue: T,
): [T, (value: T | ((prev: T) => T)) => void] {
	const [storedValue, setStoredValue] = useState<T>(() => {
		try {
			const item = window.localStorage.getItem(key);
			return item ? (JSON.parse(item) as T) : initialValue;
		} catch {
			return initialValue;
		}
	});

	const setValue = useCallback(
		(value: T | ((prev: T) => T)) => {
			setStoredValue((prev) => {
				const nextValue = value instanceof Function ? value(prev) : value;
				try {
					window.localStorage.setItem(key, JSON.stringify(nextValue));
				} catch {
					/* quota exceeded */
				}
				return nextValue;
			});
		},
		[key],
	);

	useEffect(() => {
		const handler = (e: StorageEvent) => {
			if (e.key === key && e.newValue) {
				try {
					setStoredValue(JSON.parse(e.newValue));
				} catch {
					/* ignore */
				}
			}
		};
		window.addEventListener("storage", handler);
		return () => window.removeEventListener("storage", handler);
	}, [key]);

	return [storedValue, setValue];
}

export function uid(): string {
	return Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
}

export function nowTs(): number {
	return Date.now();
}
