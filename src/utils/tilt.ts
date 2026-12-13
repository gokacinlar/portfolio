import VanillaTilt from "vanilla-tilt";

export function initPlanCardTilt(): void {
	if (typeof document === "undefined") {
		return;
	}
	const elementsToBeTilted: Array<string> = [
		".featured-plan[data-tilt]"
	];

	const cards = document.querySelectorAll<HTMLElement>(elementsToBeTilted.toString());
	VanillaTilt.init(Array.from(cards) as HTMLElement[]);
}

initPlanCardTilt();
