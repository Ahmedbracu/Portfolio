"use client";
import React, { useEffect, useRef } from 'react';

interface ModuleNode {
  cx: number;
  cy: number;
  up: boolean;
  openFactor: number;
  phase: number;
  spinSpeed: number;
  perforated: boolean;
}

/**
 * Checks if a normalized point (nx, ny) in [-1, 1] falls inside the
 * stylized stepped geometric "A" cutout (with hollow inner triangle).
 */
function isInsideSteppedA(nx: number, ny: number): boolean {
  // Overall bounds of the "A"
  if (ny < -0.78 || ny > 0.72) return false;

  const t = (ny + 0.78) / 1.5; // 0 at top apex, 1 at bottom feet
  const ax = Math.abs(nx);

  // Outer stepped silhouette of the "A"
  let outerHalfWidth = 0.04 + t * 0.56;
  if (t > 0.35 && t <= 0.62) outerHalfWidth += 0.04; // mid-step
  if (t > 0.62 && t <= 0.82) outerHalfWidth += 0.07; // lower-step
  if (t > 0.82) outerHalfWidth += 0.11; // flared feet

  if (ax > outerHalfWidth) return false;

  // Bottom arch cutout between the two legs
  if (ny > 0.32 && ax < 0.24) return false;

  // Inner triangular hole of the "A" (filled back in as solid wall island)
  if (ny > -0.32 && ny < 0.14) {
    const innerT = (ny + 0.32) / 0.46;
    const innerHalfWidth = 0.02 + innerT * 0.16;
    if (ax < innerHalfWidth) return false;
  }

  return true;
}

export function KineticFacade3D() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    let targetMouseX = 0;
    let targetMouseY = 0;
    let mouseX = 0;
    let mouseY = 0;
    let targetScrollY = window.scrollY;
    let scrollY = window.scrollY;

    const SIZE = 78;
    const H = (SIZE * Math.sqrt(3)) / 2;
    let modules: ModuleNode[] = [];

    const buildGrid = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      modules = [];
      const cols = Math.ceil(width / (SIZE * 0.5)) + 6;
      const rows = Math.ceil(height / H) + 6;
      const aScale = Math.min(width, height) * 0.42;

      for (let r = -3; r < rows; r++) {
        for (let c = -3; c < cols; c++) {
          const up = (r + c) % 2 === 0;
          const cx = c * (SIZE * 0.5);
          const cy = r * H + (up ? H * 0.66 : H * 0.34);

          // Leave the stylized "A" cutout empty in the center of the wall
          const nx = (cx - width * 0.5) / aScale;
          const ny = (cy - height * 0.5) / aScale;
          if (isInsideSteppedA(nx, ny)) continue;

          const hash = Math.sin(r * 12.9898 + c * 78.233) * 43758.5453;
          const frac = hash - Math.floor(hash);

          modules.push({
            cx,
            cy,
            up,
            openFactor: 0.6 + frac * 0.4,
            phase: r * 0.4 + c * 0.3,
            spinSpeed: (frac > 0.5 ? 1 : -1) * (0.35 + frac * 0.45),
            perforated: frac > 0.48,
          });
        }
      }
    };

    buildGrid();

    const onMouseMove = (e: MouseEvent) => {
      targetMouseX = (e.clientX / width) * 2 - 1;
      targetMouseY = (e.clientY / height) * 2 - 1;
    };

    const onScroll = () => {
      targetScrollY = window.scrollY;
    };

    window.addEventListener('resize', buildGrid);
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });

    const project = (x: number, y: number, z: number, camX: number, camY: number) => {
      const fov = 950;
      const dx = x - width * 0.5;
      const dy = y - height * 0.5;

      const rotY = camX * 0.14;
      const rotX = -camY * 0.11;

      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      const x1 = dx * cosY - z * sinY;
      const z1 = dx * sinY + z * cosY;
      const y2 = dy * cosX - z1 * sinX;
      const z2 = dy * sinX + z1 * cosX;

      const scale = fov / (fov + z2 + 220);
      return {
        x: width * 0.5 + x1 * scale,
        y: height * 0.5 + y2 * scale,
        z: z2,
      };
    };

    const render = (timeMs: number) => {
      const t = timeMs * 0.001;

      mouseX += (targetMouseX - mouseX) * 0.07;
      mouseY += (targetMouseY - mouseY) * 0.07;
      scrollY += (targetScrollY - scrollY) * 0.08;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const lx = -0.5 + mouseX * 0.55;
      const ly = -0.45 + mouseY * 0.55;
      const lz = 0.72;
      const lLen = Math.hypot(lx, ly, lz);
      const light = { x: lx / lLen, y: ly / lLen, z: lz / lLen };

      const shiftX = -mouseX * 22;
      const shiftY = -mouseY * 18 - ((scrollY * 0.12) % H);

      const mScreenX = (mouseX * 0.5 + 0.5) * width;
      const mScreenY = (mouseY * 0.5 + 0.5) * height;

      for (let i = 0; i < modules.length; i++) {
        const m = modules[i];
        const bx = m.cx + shiftX;
        const by = m.cy + shiftY;

        if (bx < -SIZE * 1.5 || bx > width + SIZE * 1.5 || by < -SIZE * 1.5 || by > height + SIZE * 1.5) {
          continue;
        }

        const distMouse = Math.hypot(bx - mScreenX, by - mScreenY);
        const proximity = Math.max(0, 1 - distMouse / 320);

        // Continuous 3D spin + mouse/scroll spin boost
        const spinAngle =
          t * m.spinSpeed +
          m.phase +
          (mouseX + mouseY) * 1.15 +
          scrollY * 0.004 +
          proximity * 1.4;
        const cosS = Math.cos(spinAngle);
        const sinS = Math.sin(spinAngle);

        const breath = Math.sin(t * 1.1 + m.phase) * 9;
        const apexZ = (36 + breath + proximity * 42) * m.openFactor;

        // Local 2D base vertices around (0,0) rotated by spinAngle
        const rTop = m.up ? -H * 0.58 : H * 0.58;
        const rBot = m.up ? H * 0.32 : -H * 0.32;
        const localBase = [
          { x: 0, y: rTop },
          { x: SIZE * 0.46, y: rBot },
          { x: -SIZE * 0.46, y: rBot },
        ];

        const v0 = {
          x: bx + (localBase[0].x * cosS - localBase[0].y * sinS),
          y: by + (localBase[0].x * sinS + localBase[0].y * cosS),
          z: 0,
        };
        const v1 = {
          x: bx + (localBase[1].x * cosS - localBase[1].y * sinS),
          y: by + (localBase[1].x * sinS + localBase[1].y * cosS),
          z: 0,
        };
        const v2 = {
          x: bx + (localBase[2].x * cosS - localBase[2].y * sinS),
          y: by + (localBase[2].x * sinS + localBase[2].y * cosS),
          z: 0,
        };
        const apex = {
          x: bx + mouseX * 10 - (bx - mScreenX) * 0.03 * proximity,
          y: by + mouseY * 10 - (by - mScreenY) * 0.03 * proximity,
          z: apexZ,
        };

        const p0 = project(v0.x, v0.y, v0.z, mouseX, mouseY);
        const p1 = project(v1.x, v1.y, v1.z, mouseX, mouseY);
        const p2 = project(v2.x, v2.y, v2.z, mouseX, mouseY);
        const pa = project(apex.x, apex.y, apex.z, mouseX, mouseY);

        const faces: [
          { x: number; y: number; z: number },
          { x: number; y: number; z: number },
          { x: number; y: number; z: number },
          { x: number; y: number },
          { x: number; y: number },
          { x: number; y: number }
        ][] = [
          [v0, v1, apex, p0, p1, pa],
          [v1, v2, apex, p1, p2, pa],
          [v2, v0, apex, p2, p0, pa],
        ];

        for (let f = 0; f < 3; f++) {
          const [a3, b3, c3, a2, b2, c2] = faces[f];

          const ux = b3.x - a3.x;
          const uy = b3.y - a3.y;
          const uz = b3.z - a3.z;
          const vx = c3.x - a3.x;
          const vy = c3.y - a3.y;
          const vz = c3.z - a3.z;

          let nx = uy * vz - uz * vy;
          let ny = uz * vx - ux * vz;
          let nz = ux * vy - uy * vx;
          if (!m.up) {
            nx = -nx;
            ny = -ny;
            nz = -nz;
          }
          const nLen = Math.hypot(nx, ny, nz) || 1;
          nx /= nLen;
          ny /= nLen;
          nz /= nLen;

          const dot = Math.max(0.1, nx * light.x + ny * light.y + nz * light.z);

          const horizBias = bx / width;
          const rCol = Math.round(28 + dot * 54 + proximity * 45 * horizBias);
          const gCol = Math.round(30 + dot * 52 + proximity * 22 * (1 - horizBias));
          const bCol = Math.round(34 + dot * 56 + proximity * 35 * (1 - horizBias));
          const alpha = 0.25 + dot * 0.14 + proximity * 0.12;

          ctx.beginPath();
          ctx.moveTo(a2.x, a2.y);
          ctx.lineTo(b2.x, b2.y);
          ctx.lineTo(c2.x, c2.y);
          ctx.closePath();

          ctx.fillStyle = `rgba(${rCol}, ${gCol}, ${bCol}, ${alpha.toFixed(3)})`;
          ctx.fill();

          ctx.strokeStyle = `rgba(255, 255, 255, ${(0.05 + proximity * 0.08).toFixed(3)})`;
          ctx.lineWidth = 0.75;
          ctx.stroke();

          if (m.perforated && f === 1) {
            const cx2 = (a2.x + b2.x + c2.x) / 3;
            const cy2 = (a2.y + b2.y + c2.y) / 3;
            ctx.fillStyle = 'rgba(11, 11, 13, 0.55)';
            ctx.beginPath();
            ctx.arc(cx2, cy2, 1.3, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', buildGrid);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0 opacity-85"
      aria-hidden="true"
    />
  );
}
