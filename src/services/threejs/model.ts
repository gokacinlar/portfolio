import * as THREE from "three";
import type { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { AMBIENT_COLOR, MODEL_AMBIENT_LIGHT_INTENSITY } from "./config";
import { disposeObject3D } from "./disposal";

export interface LoadModelOptions {
	loader: GLTFLoader;
	scene: THREE.Scene;
	modelPath: string;
	isDisposed: () => boolean;
}

// NOTE: no DRACOLoader / MeshoptDecoder on purpose. Both need WebAssembly
// (meshopt_decoder.module.js calls WebAssembly.instantiate() on import,
// DRACOLoader fetches a .wasm binary + spawns blob: workers), which our
// CSP deliberately blocks (no 'unsafe-eval' / 'wasm-unsafe-eval').
// desk.glb uses neither KHR_draco_mesh_compression nor EXT_meshopt_compression,
// so plain GLTFLoader is all it needs. If a future model IS compressed,
// re-encode it without compression (see npm run optimize:glb) instead of
// loosening the CSP.
export function loadModel({
	loader,
	scene,
	modelPath,
	isDisposed,
}: LoadModelOptions): void {
	loader.load(
		modelPath,
		(gltf) => {
			if (isDisposed()) {
				disposeObject3D(gltf.scene);
				return;
			}

			const model = gltf.scene;
			const ambientLight = new THREE.AmbientLight(
				AMBIENT_COLOR,
				MODEL_AMBIENT_LIGHT_INTENSITY,
			);
			scene.add(model);
			scene.add(ambientLight);

			centerAndScaleModel(model);
		},
		undefined,
		(error) => {
			console.error("Error loading GLTF model:", error);
		},
	);
}

function centerAndScaleModel(model: THREE.Group): void {
	const box = new THREE.Box3().setFromObject(model);
	const center = box.getCenter(new THREE.Vector3());
	model.position.sub(center);

	const size = box.getSize(new THREE.Vector3());
	const maxDim = Math.max(size.x, size.y, size.z);
	const scale = 6 / maxDim; // A little bit smaller is preffered
	model.scale.multiplyScalar(scale);
}
