import type { IntersectionObserverHelperOptions } from "../../ts/interfaces/i.global";

// IntersectionObserver API Wrapper Class
export class IntersectionObserverHelper {
	private observer: IntersectionObserver | null = null;
	private readonly targets: Set<Element> = new Set();
	private readonly options: IntersectionObserverHelperOptions;

	constructor(options: IntersectionObserverHelperOptions = {}) {
		this.options = options;
	}

	/**
	 * Start observing a target.
	 *
	 * @returns A cleanup function that stops observing only this target.
	 */
	public observe(target: Element | string | null): () => void {
		const element = this.resolveTarget(target);

		if (!element) {
			return () => { };
		}

		if (typeof IntersectionObserver === "undefined") {
			this.options.onEnter?.(null);
			return () => { };
		}

		if (!this.observer) {
			this.observer = new IntersectionObserver(
				(entries) => this.handleEntries(entries),
				{
					root: this.options.root ?? null,
					rootMargin: this.options.rootMargin ?? "0px",
					threshold: this.options.threshold ?? 0,
				},
			);
		}

		this.targets.add(element);
		this.observer.observe(element);

		return () => this.unobserve(element);
	}

	/** Stop observing one target. */
	public unobserve(target: Element | string | null): void {
		const element = this.resolveTarget(target);
		if (!element) {
			return;
		}

		this.targets.delete(element);
		this.observer?.unobserve(element);

		if (this.targets.size === 0) {
			this.disconnect();
		}
	}

	/** Stop observing every target and release the observer. */
	public disconnect(): void {
		this.observer?.disconnect();
		this.observer = null;
		this.targets.clear();
	}

	/** Number of targets currently being observed. */
	public get size(): number {
		return this.targets.size;
	}

	private resolveTarget(target: Element | string | null): Element | null {
		if (!target) {
			console.error("IntersectionObserverHelper requires a target element.");
			return null;
		}

		if (typeof target === "string") {
			return document.querySelector(target);
		}

		return target;
	}

	private handleEntries(entries: IntersectionObserverEntry[]): void {
		for (const entry of entries) {
			if (entry.isIntersecting) {
				this.options.onEnter?.(entry);
				if (this.options.once) {
					this.unobserve(entry.target);
				}
			} else {
				this.options.onExit?.(entry);
			}
		}
	}
}
