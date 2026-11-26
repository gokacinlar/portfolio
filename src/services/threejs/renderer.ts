import * as THREE from "three";

export interface RendererSetup {
	renderer: THREE.WebGLRenderer;
	dispose: () => void;
}

export function createRenderer(containerSelector: string): RendererSetup {
	const container = document.querySelector(containerSelector);
	if (!container) {
		throw new Error(
			`Unable to find target container "${containerSelector}" for 3JS renderer.`,
		);
	}

	const renderer = new THREE.WebGLRenderer();
	renderer.setSize(window.innerWidth, window.innerHeight);
	renderer.setClearColor(0x000000, 0);
	container.appendChild(renderer.domElement);

	const dispose = (): void => {
		renderer.dispose();
		renderer.forceContextLoss();
		renderer.domElement.remove();
	};

	return { renderer, dispose };
}
