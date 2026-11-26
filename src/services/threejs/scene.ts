import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import {
	AMBIENT_COLOR,
	AMBIENT_LIGHT_INTENSITY,
	CAMERA_FAR,
	CAMERA_FOV,
	CAMERA_NEAR,
	CAMERA_Z,
	CONTROLS_AUTO_ROTATE_SPEED,
	CONTROLS_DAMPING_FACTOR,
	DIRECTIONAL_LIGHT_INTENSITY,
} from "./config";

export interface SceneSetup {
	scene: THREE.Scene;
	camera: THREE.PerspectiveCamera;
}

export function createScene(): SceneSetup {
	const scene = new THREE.Scene();
	const camera = new THREE.PerspectiveCamera(
		CAMERA_FOV,
		window.innerWidth / window.innerHeight,
		CAMERA_NEAR,
		CAMERA_FAR,
	);
	camera.position.z = CAMERA_Z;
	addLighting(scene);

	return { scene, camera };
}

export function createControls(
	camera: THREE.PerspectiveCamera,
	domElement: HTMLCanvasElement,
): OrbitControls {
	const controls = new OrbitControls(camera, domElement);
	controls.enableDamping = true;
	controls.dampingFactor = CONTROLS_DAMPING_FACTOR;
	controls.autoRotate = true;
	controls.autoRotateSpeed = CONTROLS_AUTO_ROTATE_SPEED;

	return controls;
}

function addLighting(scene: THREE.Scene): void {
	const ambientLight = new THREE.AmbientLight(
		AMBIENT_COLOR,
		AMBIENT_LIGHT_INTENSITY,
	);
	scene.add(ambientLight);

	const directionalLight = new THREE.DirectionalLight(
		AMBIENT_COLOR,
		DIRECTIONAL_LIGHT_INTENSITY,
	);
	directionalLight.position.set(5, 5, 5);
	scene.add(directionalLight);
}
