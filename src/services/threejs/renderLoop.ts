export class RenderLoop {
	private animationId: number | null = null;

	constructor(private readonly render: () => void) { }

	public start(): void {
		if (this.animationId !== null) return;

		const animate = (): void => {
			this.animationId = requestAnimationFrame(animate);
			this.render();
		};

		animate();
	}

	public stop(): void {
		if (this.animationId !== null) {
			cancelAnimationFrame(this.animationId);
			this.animationId = null;
		}
	}

	public get isRunning(): boolean {
		return this.animationId !== null;
	}
}
