import * as THREE from 'three';
import { createCardTextures } from './textures';

export function createCardMesh(maxAnisotropy: number = 1): {
  cardMesh: THREE.Group;
  materials: THREE.Material[];
} {
  const group = new THREE.Group();
  const { front, back } = createCardTextures(maxAnisotropy);

  // Target 3: Perbesar 1.55x (2.5 lebar x 3.5 tinggi x 0.03 tebal, tinggi tampil >= 320px di 1920x1080)
  const cardWidth = 2.5;
  const cardHeight = 3.5;
  const cardDepth = 0.03;

  const cardGeo = new THREE.BoxGeometry(cardWidth, cardHeight, cardDepth);

  const edgeMaterial = new THREE.MeshStandardMaterial({
    color: 0x161412,
    roughness: 0.8,
  });

  const frontMaterial = new THREE.MeshStandardMaterial({
    map: front,
    roughness: 0.35,
    metalness: 0.05,
  });

  const backMaterial = new THREE.MeshStandardMaterial({
    map: back,
    roughness: 0.35,
    metalness: 0.05,
  });

  // BoxGeometry face order: right (+X), left (-X), top (+Y), bottom (-Y), front (+Z), back (-Z)
  const materials = [
    edgeMaterial,
    edgeMaterial,
    edgeMaterial,
    edgeMaterial,
    frontMaterial,
    backMaterial,
  ];

  const cardBody = new THREE.Mesh(cardGeo, materials);
  cardBody.castShadow = true;
  cardBody.receiveShadow = true;
  group.add(cardBody);

  // Metal clip holding the card to the strap at joint anchor (y ≈ 1.93)
  const clipGroup = new THREE.Group();

  // Horizontal clip bar
  const clipBarGeo = new THREE.CylinderGeometry(0.06, 0.06, 0.48, 16);
  const clipMat = new THREE.MeshStandardMaterial({
    color: 0xd9d9d9,
    metalness: 0.9,
    roughness: 0.25,
  });
  const clipBar = new THREE.Mesh(clipBarGeo, clipMat);
  clipBar.rotation.z = Math.PI / 2;
  clipBar.position.set(0, cardHeight / 2 + 0.12, 0);
  clipGroup.add(clipBar);

  // Vertical swivel ring connecting to strap
  const ringGeo = new THREE.TorusGeometry(0.12, 0.035, 12, 24);
  const ringMesh = new THREE.Mesh(ringGeo, clipMat);
  ringMesh.position.set(0, cardHeight / 2 + 0.24, 0);
  clipGroup.add(ringMesh);

  group.add(clipGroup);

  return { cardMesh: group, materials: [...materials, clipMat] };
}
