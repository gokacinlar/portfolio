import "htmx.org";
import DOMPurify from "dompurify";
import type * as type from "../ts/interfaces/i.global";

export const Routes = {
	HOME: "/index.html",
	LIFE_FEED: "/idno",
	GALLERY: "/galeri/index.php",
	UPDATES: "/updates.html",
	ABOUT: "/about.html",
	WORK: "/work.html",
};

export const defaultHtmxOptions = {
	hxget: "",
	hxtrigger: "click",
	hxswap: "innerHTML transition:true",
	hxpushurl: true,
	hxtarget: "main",
};

export const NavLinkHtmxOptions = {
	[Routes.HOME]: { ...defaultHtmxOptions, hxget: Routes.HOME },
	[Routes.LIFE_FEED]: { ...defaultHtmxOptions, hxget: Routes.LIFE_FEED },
	[Routes.GALLERY]: { ...defaultHtmxOptions, hxget: Routes.GALLERY },
	[Routes.UPDATES]: { ...defaultHtmxOptions, hxget: Routes.UPDATES },
	[Routes.ABOUT]: { ...defaultHtmxOptions, hxget: Routes.ABOUT },
	[Routes.WORK]: { ...defaultHtmxOptions, hxget: Routes.WORK },
};

export class HtmxControls {
	constructor(private options: type.HTMXOptions) {}

	public render(): string {
		if (!this.options) {
			throw new Error(
				"At least one HTMX options must be selected. Now quitting...",
			);
		}

		const { hxget, hxtrigger, hxswap, hxpushurl, hxtarget } = this.options;
		const base: string = `
            hx-get="${hxget}"
            hx-trigger="${hxtrigger}"
            hx-swap="${hxswap}"
            hx-push-url="${hxpushurl}"
            hx-target="${hxtarget ?? defaultHtmxOptions.hxtarget}"
        `;

		const sanitizedHTML = DOMPurify.sanitize(base);
		return sanitizedHTML.trim();
	}
}

function findAnimationRoot(elt: Element | null): HTMLElement | null {
	let node: Element | null = elt;
	while (node) {
		if (
			node.id === "swappable" ||
			node.classList.contains("htmx-anim") ||
			node.classList.contains("htmx-animation")
		) {
			return node as HTMLElement;
		}
		node = node.parentElement;
	}
	return null;
}

let htmxInit = false;

export function initHtmx(): void {
	if (htmxInit || typeof document === "undefined") {
		return;
	}
	htmxInit = true;
	document.addEventListener("htmx:afterSwap", (evt: Event) => {
		const target = evt.target instanceof Element ? evt.target : null;
		const root = findAnimationRoot(target);
		if (root) {
			root.classList.remove("htmx-animation");
			void root.offsetWidth;
			root.classList.add("htmx-animation");
		}
	});
}

initHtmx();
