import type * as THREE from "three";
import type { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { IntersectionObserverHelper } from "../../utils/helpers/intersectionObserver";
import {
	RENDER_VISIBILITY_ROOT_MARGIN,
	RENDER_VISIBILITY_THRESHOLD,
} from "./config";
import { disposeScene } from "./disposal";
import { loadModel } from "./model";
import { createRenderer } from "./renderer";
import { RenderLoop } from "./renderLoop";
import { createControls, createScene } from "./scene";

class ThreeJs {
	private readonly loader = new GLTFLoader();
	private readonly scene: THREE.Scene;
	private readonly camera: THREE.PerspectiveCamera;
	private readonly renderer: THREE.WebGLRenderer;
	private readonly controls: OrbitControls;
	private readonly renderLoop: RenderLoop;
	private readonly disposeRenderer: () => void;
	private visibilityObserver: IntersectionObserverHelper | null = null;
	private isDisposed: boolean = false;
	private readonly handleResize = (): void => this.onWindowResize();

	constructor(containerSelector: string) {
		const rendererSetup = createRenderer(containerSelector);
		const { scene, camera } = createScene();

		this.scene = scene;
		this.camera = camera;
		this.renderer = rendererSetup.renderer;
		this.disposeRenderer = rendererSetup.dispose;
		this.controls = createControls(this.camera, this.renderer.domElement);
		this.renderLoop = new RenderLoop(() => {
			this.controls.update();
			this.renderer.render(this.scene, this.camera);
		});

		window.addEventListener("resize", this.handleResize);
		this.observeElement(containerSelector);
	}

	public loadModel(modelPath: string): void {
		if (this.isDisposed) return;

		loadModel({
			loader: this.loader,
			scene: this.scene,
			modelPath,
			isDisposed: () => this.isDisposed,
		});
	}

	public stopAnimation(): void {
		this.renderLoop.stop();
	}

	public observeElement(targetSelector: string): void {
		const targetElement = document.querySelector(targetSelector);

		if (!targetElement) {
			console.error(`Element with selector "${targetSelector}" not found.`);
			return;
		}

		this.visibilityObserver?.disconnect();
		this.visibilityObserver = new IntersectionObserverHelper({
			rootMargin: RENDER_VISIBILITY_ROOT_MARGIN,
			threshold: RENDER_VISIBILITY_THRESHOLD,
			onEnter: () => this.renderLoop.start(),
			onExit: () => this.renderLoop.stop(),
		});
		this.visibilityObserver.observe(targetElement);
	}

	private onWindowResize(): void {
		if (this.isDisposed) return;

		const width = window.innerWidth;
		const height = window.innerHeight;
		this.camera.aspect = width / height;
		this.camera.updateProjectionMatrix();
		this.renderer.setSize(width, height);
	}

	public dispose(): void {
		if (this.isDisposed) return;
		this.isDisposed = true;

		this.renderLoop.stop();
		this.visibilityObserver?.disconnect();
		this.visibilityObserver = null;

		window.removeEventListener("resize", this.handleResize);

		this.controls.dispose();
		disposeScene(this.scene);
		this.disposeRenderer();
	}
}

export default ThreeJs;