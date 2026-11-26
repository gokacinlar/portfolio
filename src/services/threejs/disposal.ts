import * as THREE from "three";

// Dispose an animation
export function disposeObject3D(root: THREE.Object3D): void {
	root.traverse((object) => {
		const mesh = object as THREE.Mesh;
		mesh.geometry?.dispose();

		const material = mesh.material;

		if (!material) {
			return;
		}

		const materials = Array.isArray(material) ? material : [material];

		for (const eachMaterial of materials) {
			for (const value of Object.values(eachMaterial)) {
				if (value instanceof THREE.Texture) {
					value.dispose();
				}
			}
			eachMaterial.dispose();
		}
	});
}

export function disposeScene(scene: THREE.Scene): void {
	disposeObject3D(scene);
	scene.clear();
}
