"use client";
import React, { useEffect, useRef } from 'react';

interface ModuleNode {
  cx: number;
  cy: number;
  up: boolean;
  openFactor: number;
  phase: number;
  spinDir: number;
  currentSpin: number;
  currentProx: number;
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

    let SIZE = window.innerWidth < 640 ? 34 : 78;
    let H = (SIZE * Math.sqrt(3)) / 2;
    let modules: ModuleNode[] = [];

    const buildGrid = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      SIZE = width < 640 ? 34 : 78;
      H = (SIZE * Math.sqrt(3)) / 2;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      modules = [];
      const cols = Math.ceil(width / (SIZE * 0.5)) + 10;
      const rows = Math.ceil(height / H) + 10;
      const aScale = width < 640 ? width * 0.48 : Math.min(width, height) * 0.42;

      for (let r = -5; r < rows; r++) {
        for (let c = -5; c < cols; c++) {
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
            spinDir: frac > 0.5 ? 1 : -1,
            currentSpin: 0,
            currentProx: 0,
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

    // Fixed wall projection: no global camera tilt so the wall stays anchored edge-to-edge
    const project = (x: number, y: number, z: number) => {
      const fov = 950;
      const dx = x - width * 0.5;
      const dy = y - height * 0.5;
      const scale = fov / (fov + z + 140);
      return {
        x: width * 0.5 + dx * scale,
        y: height * 0.5 + dy * scale,
        z,
      };
    };

    let prevTime = performance.now();

    const render = (timeMs: number) => {
      const t = timeMs * 0.001;
      const dt = Math.min(0.05, (timeMs - prevTime) * 0.001);
      prevTime = timeMs;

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

      const mScreenX = (mouseX * 0.5 + 0.5) * width;
      const mScreenY = (mouseY * 0.5 + 0.5) * height;

      for (let i = 0; i < modules.length; i++) {
        const m = modules[i];
        const bx = m.cx;
        const by = m.cy;

        if (bx < -SIZE * 2 || bx > width + SIZE * 2 || by < -SIZE * 2 || by > height + SIZE * 2) {
          continue;
        }

        const distMouse = Math.hypot(bx - mScreenX, by - mScreenY);
        const targetProx = Math.max(0, 1 - distMouse / 220);
        m.currentProx += (targetProx - m.currentProx) * 0.12;
        const proximity = m.currentProx;

        // Spin in place only when hovered; smoothly realign to nearest 2π when unhovered so wall stays connected
        if (targetProx > 0.02) {
          m.currentSpin += dt * m.spinDir * (1.8 + targetProx * 3.2);
        } else {
          const restAngle = Math.round(m.currentSpin / (Math.PI * 2)) * (Math.PI * 2);
          m.currentSpin += (restAngle - m.currentSpin) * 0.1;
        }

        const spinAngle = m.currentSpin;
        const cosS = Math.cos(spinAngle);
        const sinS = Math.sin(spinAngle);

        const breath = Math.sin(t * 0.9 + m.phase + scrollY * 0.003) * 8;
        const apexZ = (36 + breath + proximity * 45) * m.openFactor * (SIZE / 78);

        // Exact tessellating triangle base vertices so all pyramids connect edge-to-edge at rest
        const rTop = m.up ? -H * 0.66 : H * 0.66;
        const rBot = m.up ? H * 0.34 : -H * 0.34;
        const localBase = [
          { x: 0, y: rTop },
          { x: SIZE * 0.5, y: rBot },
          { x: -SIZE * 0.5, y: rBot },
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
          x: bx + mouseX * 14 - (bx - mScreenX) * 0.04 * proximity,
          y: by + mouseY * 14 - (by - mScreenY) * 0.04 * proximity,
          z: apexZ,
        };

        const p0 = project(v0.x, v0.y, v0.z);
        const p1 = project(v1.x, v1.y, v1.z);
        const p2 = project(v2.x, v2.y, v2.z);
        const pa = project(apex.x, apex.y, apex.z);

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
