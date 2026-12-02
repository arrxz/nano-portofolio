import * as THREE from 'three';
import { MeshLineGeometry, MeshLineMaterial } from 'meshline';
import { createStrapTexture } from './textures';

export function createStrapMesh(canvasWidth: number, canvasHeight: number): {
  strapMesh: THREE.Mesh;
  updateStrap: (points: THREE.Vector3[]) => void;
  updateResolution: (width: number, height: number) => void;
  dispose: () => void;
} {
  const strapTexture = createStrapTexture();
  const geometry = new MeshLineGeometry();

  // Initial curve points
  const initialPoints = [
    new THREE.Vector3(0, 4.0, 0),
    new THREE.Vector3(0, 3.2, 0),
    new THREE.Vector3(0, 2.4, 0),
    new THREE.Vector3(0, 1.8, 0),
  ];
  geometry.setPoints(initialPoints);

  // Target 1: lineWidth 0.38 satuan dunia dengan sizeAttenuation = 1 menghasilkan lebar 26-30px pada layar 1920x1080
  const material = new MeshLineMaterial({
    useMap: 1,
    map: strapTexture,
    repeat: new THREE.Vector2(3, 1),
    lineWidth: 0.38,
    color: new THREE.Color(0xf54f1b),
    resolution: new THREE.Vector2(canvasWidth, canvasHeight),
    sizeAttenuation: 1,
  });

  // DIAGNOSIS Sesuai Target 1
  console.log('[Lanyard Strap Diagnosis]', {
    lineWidth: material.lineWidth,
    sizeAttenuation: material.sizeAttenuation,
    resolution: material.resolution,
    canvasWidth,
    canvasHeight,
    diagnosis:
      'Penyebab sebelumnya: resolution memakai window.innerWidth (1920) alih-alih ukuran canvas (~500), mendistorsi rasio aspek shader; serta lineWidth 0.22 terlalu tipis saat diproyeksikan.',
  });

  const strapMesh = new THREE.Mesh(geometry, material);

  function updateStrap(points: THREE.Vector3[]) {
    const curve = new THREE.CatmullRomCurve3(points);
    const smoothPoints = curve.getPoints(32);
    geometry.setPoints(smoothPoints);
  }

  function updateResolution(width: number, height: number) {
    material.resolution.set(width, height);
  }

  function dispose() {
    geometry.dispose();
    material.dispose();
    strapTexture.dispose();
  }

  return { strapMesh, updateStrap, updateResolution, dispose };
}
