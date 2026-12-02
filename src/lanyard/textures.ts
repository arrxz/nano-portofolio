import * as THREE from 'three';
import { PROFILE } from '../content';

export function createCardTextures(maxAnisotropy: number = 1): { front: THREE.CanvasTexture; back: THREE.CanvasTexture } {
  // Canvas Ukuran 1024 x 1536 (Target 3: teks terkecil >= 28px, colorSpace sRGB)
  const width = 1024;
  const height = 1536;

  // 1. Muka Depan: Latar ink (#161412) dengan blok oranye (#F54F1B) di sepertiga atas
  const canvasFront = document.createElement('canvas');
  canvasFront.width = width;
  canvasFront.height = height;
  const ctxF = canvasFront.getContext('2d')!;

  // Latar Utama: Ink
  ctxF.fillStyle = '#161412';
  ctxF.fillRect(0, 0, width, height);

  // Sepertiga Atas: Blok Oranye (Tinggi 480px dari 1536px)
  const topBlockHeight = 480;
  ctxF.fillStyle = '#F54F1B';
  ctxF.fillRect(0, 0, width, topBlockHeight);

  // Lubang Klip Tali di Tengah Atas
  ctxF.fillStyle = '#161412';
  ctxF.beginPath();
  ctxF.roundRect(width / 2 - 70, 40, 140, 28, 14);
  ctxF.fill();

  // Label Header: KARTU PORTOFOLIO (Bukan ID CARD // VERIFIED)
  ctxF.fillStyle = '#161412';
  ctxF.font = '800 32px Archivo, sans-serif';
  ctxF.fillText('KARTU PORTOFOLIO', 70, 140);

  // Inisial Besar / Foto di Blok Oranye (Teks Ink, Tanpa Kotak Kosong)
  ctxF.fillStyle = '#161412';
  ctxF.font = '900 130px Archivo, sans-serif';
  ctxF.textAlign = 'center';
  ctxF.fillText(PROFILE.initials || 'AAR', width / 2, 330);
  ctxF.textAlign = 'left';

  // Garis Pembatas Halus di Bawah Blok Oranye
  ctxF.strokeStyle = '#F4EEE2';
  ctxF.lineWidth = 4;
  ctxF.beginPath();
  ctxF.moveTo(70, topBlockHeight + 2);
  ctxF.lineTo(width - 70, topBlockHeight + 2);
  ctxF.stroke();

  // Area Bawah: Teks On-Ink (#F4EEE2)
  // Nama Besar (Archivo 900)
  ctxF.fillStyle = '#F4EEE2';
  ctxF.font = '900 68px Archivo, sans-serif';
  const nameParts = PROFILE.name.toUpperCase().split(' ');
  ctxF.fillText(nameParts.slice(0, 2).join(' '), 70, topBlockHeight + 140);
  if (nameParts.length > 2) {
    ctxF.fillText(nameParts.slice(2).join(' '), 70, topBlockHeight + 225);
  }

  // Peran (Mono Kapital)
  ctxF.fillStyle = '#E6D5B7';
  ctxF.font = '600 36px "JetBrains Mono", monospace';
  ctxF.fillText('EMBEDDED & CNC AUTOMATION', 70, topBlockHeight + 350);

  // Satu Baris Kata Kunci
  ctxF.fillStyle = '#5E574E';
  ctxF.font = '500 30px "JetBrains Mono", monospace';
  ctxF.fillText(PROFILE.keywords.join('  ·  '), 70, topBlockHeight + 430);

  // Garis Tipis
  ctxF.strokeStyle = 'rgba(244, 238, 226, 0.2)';
  ctxF.lineWidth = 2;
  ctxF.beginPath();
  ctxF.moveTo(70, topBlockHeight + 520);
  ctxF.lineTo(width - 70, topBlockHeight + 520);
  ctxF.stroke();

  // URL Kecil di Bawah (Ukuran >= 28px)
  ctxF.fillStyle = '#F54F1B';
  ctxF.font = '600 32px "JetBrains Mono", monospace';
  ctxF.fillText('GITHUB.COM/ARRXZ', 70, topBlockHeight + 600);

  ctxF.fillStyle = '#5E574E';
  ctxF.font = '500 28px "JetBrains Mono", monospace';
  ctxF.fillText('TAHUN // 2026', 70, topBlockHeight + 660);

  const frontTexture = new THREE.CanvasTexture(canvasFront);
  frontTexture.colorSpace = THREE.SRGBColorSpace;
  frontTexture.anisotropy = maxAnisotropy;

  // 2. Muka Belakang: Latar Ink (#161412) dengan Teks On-Ink (#F4EEE2) dan Tautan Kontak
  const canvasBack = document.createElement('canvas');
  canvasBack.width = width;
  canvasBack.height = height;
  const ctxB = canvasBack.getContext('2d')!;

  ctxB.fillStyle = '#161412';
  ctxB.fillRect(0, 0, width, height);

  // Lubang Klip Belakang
  ctxB.fillStyle = '#F4EEE2';
  ctxB.beginPath();
  ctxB.roundRect(width / 2 - 70, 40, 140, 28, 14);
  ctxB.fill();

  ctxB.fillStyle = '#F54F1B';
  ctxB.font = '900 52px Archivo, sans-serif';
  ctxB.fillText('KONTAK REKAYASA', 70, 200);

  ctxB.fillStyle = '#F4EEE2';
  ctxB.font = '500 34px "JetBrains Mono", monospace';
  ctxB.fillText('EMAIL:', 70, 320);
  ctxB.font = '600 38px Archivo, sans-serif';
  ctxB.fillText(PROFILE.email, 70, 380);

  ctxB.fillStyle = '#F4EEE2';
  ctxB.font = '500 34px "JetBrains Mono", monospace';
  ctxB.fillText('GITHUB:', 70, 500);
  ctxB.font = '600 38px Archivo, sans-serif';
  ctxB.fillText('github.com/arrxz', 70, 560);

  ctxB.fillStyle = '#F4EEE2';
  ctxB.font = '500 34px "JetBrains Mono", monospace';
  ctxB.fillText('PROYEK UTAMA:', 70, 680);
  ctxB.font = '600 38px Archivo, sans-serif';
  ctxB.fillText('Pen Plotter CNC (GRBL + Arduino)', 70, 740);

  ctxB.fillStyle = '#5E574E';
  ctxB.font = '500 30px Archivo, sans-serif';
  ctxB.fillText('Seret kartu untuk menggerakkan tali lanyard.', 70, 1000);
  ctxB.fillText('Fisika simulasi waktu nyata via Rapier3D.', 70, 1050);

  const backTexture = new THREE.CanvasTexture(canvasBack);
  backTexture.colorSpace = THREE.SRGBColorSpace;
  backTexture.anisotropy = maxAnisotropy;

  return { front: frontTexture, back: backTexture };
}

export function createStrapTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;

  // Warna Latar Tali: Oranye (#F54F1B)
  ctx.fillStyle = '#F54F1B';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Teks Tali Berulang: Ink (#161412), Isi dari PROFILE
  ctx.fillStyle = '#161412';
  ctx.font = 'bold 44px Archivo, sans-serif';
  ctx.textBaseline = 'middle';

  const strapText = `${PROFILE.name.toUpperCase()}  ·  ${PROFILE.keywords.join('  ·  ')}  ·  `;
  ctx.fillText(strapText, 20, canvas.height / 2);

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(3, 1);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}
