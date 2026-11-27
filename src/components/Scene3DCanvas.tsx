import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { ThemeMode } from '../data/portfolioData';

export type SceneRouteMode = 'home' | 'projects' | 'achievements' | 'certifications';

interface Scene3DCanvasProps {
  routeMode: SceneRouteMode;
  theme: ThemeMode;
  autoRotate: boolean;
}

const SCENE_PALETTES: Record<
  ThemeMode,
  { wire: number; solid: number; accent: number; points: number }
> = {
  paper: {
    wire: 0x1c1b18,
    solid: 0xe6e1d8,
    accent: 0xb44318,
    points: 0x6f6c64,
  },
  charcoal: {
    wire: 0xd6d2c8,
    solid: 0x1f1e1b,
    accent: 0xd96b38,
    points: 0x7b776e,
  },
};

export const Scene3DCanvas: React.FC<Scene3DCanvasProps> = ({
  routeMode,
  theme,
  autoRotate,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const routeModeRef = useRef<SceneRouteMode>(routeMode);
  const autoRotateRef = useRef<boolean>(autoRotate);
  const themeRef = useRef<ThemeMode>(theme);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    routeModeRef.current = routeMode;
  }, [routeMode]);

  useEffect(() => {
    autoRotateRef.current = autoRotate;
  }, [autoRotate]);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const palette = SCENE_PALETTES[themeRef.current];

    const camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 100);
    camera.position.set(0, 0.1, 9.6);

    const ambient = new THREE.AmbientLight(0xffffff, 0.85);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffffff, 0.9);
    keyLight.position.set(5, 6, 6);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(palette.accent, 0.45);
    rimLight.position.set(-5, -3, 2);
    scene.add(rimLight);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    const solidMat = new THREE.MeshStandardMaterial({
      color: palette.solid,
      roughness: 0.72,
      metalness: 0.08,
      flatShading: true,
      transparent: true,
      opacity: 0.72,
    });

    const wireMat = new THREE.MeshBasicMaterial({
      color: palette.wire,
      wireframe: true,
      transparent: true,
      opacity: 0.22,
    });

    const accentMat = new THREE.MeshBasicMaterial({
      color: palette.accent,
      wireframe: true,
      transparent: true,
      opacity: 0.52,
    });

    // 1) Home Core: Precision Architectural Octahedral Frame
    const homeGroup = new THREE.Group();
    const homeCore = new THREE.Mesh(new THREE.IcosahedronGeometry(1.55, 0), solidMat);
    const homeCage = new THREE.Mesh(new THREE.IcosahedronGeometry(2.15, 1), wireMat);
    const homeRing = new THREE.Mesh(new THREE.TorusGeometry(2.65, 0.015, 8, 96), accentMat);
    homeRing.rotation.x = Math.PI * 0.36;
    homeGroup.add(homeCore, homeCage, homeRing);
    rootGroup.add(homeGroup);

    // 2) Projects Core: Nested Structural Cube Lattice
    const projectsGroup = new THREE.Group();
    const projInner = new THREE.Mesh(new THREE.BoxGeometry(1.75, 1.75, 1.75), solidMat);
    const projOuter = new THREE.Mesh(new THREE.BoxGeometry(2.6, 2.6, 2.6, 2, 2, 2), wireMat);
    const projAccent = new THREE.Mesh(new THREE.TorusGeometry(2.35, 0.014, 8, 84), accentMat);
    projAccent.rotation.y = Math.PI * 0.25;
    projectsGroup.add(projInner, projOuter, projAccent);
    rootGroup.add(projectsGroup);

    // 3) Achievements Core: Faceted Spire
    const achievementsGroup = new THREE.Group();
    const achSpire = new THREE.Mesh(new THREE.OctahedronGeometry(1.55, 0), solidMat);
    achSpire.scale.set(0.9, 1.35, 0.9);
    const achWire = new THREE.Mesh(new THREE.OctahedronGeometry(2.1, 1), wireMat);
    const achRing = new THREE.Mesh(new THREE.TorusGeometry(2.45, 0.014, 8, 84), accentMat);
    achRing.rotation.x = Math.PI * 0.42;
    achievementsGroup.add(achSpire, achWire, achRing);
    rootGroup.add(achievementsGroup);

    // 4) Certifications Core: Layered Dodecahedron Seal
    const certsGroup = new THREE.Group();
    const certCore = new THREE.Mesh(new THREE.DodecahedronGeometry(1.42, 0), solidMat);
    const certWire = new THREE.Mesh(new THREE.DodecahedronGeometry(2.05, 0), wireMat);
    const certRing = new THREE.Mesh(new THREE.TorusGeometry(2.55, 0.015, 8, 96), accentMat);
    certRing.rotation.x = Math.PI * 0.3;
    certsGroup.add(certCore, certWire, certRing);
    rootGroup.add(certsGroup);

    const routeGroups: Record<SceneRouteMode, THREE.Group> = {
      home: homeGroup,
      projects: projectsGroup,
      achievements: achievementsGroup,
      certifications: certsGroup,
    };

    // Subtle drafting coordinate dust (sparse, muted, monochrome)
    const particleCount = 180;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      const r = 4.2 + Math.random() * 9.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.7;
      positions[i3 + 2] = r * Math.cos(phi) - 2;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const particleMat = new THREE.PointsMaterial({
      color: palette.points,
      size: 0.04,
      transparent: true,
      opacity: 0.35,
      depthWrite: false,
    });

    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    let targetPointerX = 0;
    let targetPointerY = 0;
    let currentPointerX = 0;
    let currentPointerY = 0;
    let isDragging = false;
    let dragVelocityX = 0;
    let dragVelocityY = 0;
    let lastX = 0;
    let lastY = 0;

    const onPointerMove = (e: PointerEvent) => {
      targetPointerX = (e.clientX / window.innerWidth) * 2 - 1;
      targetPointerY = -(e.clientY / window.innerHeight) * 2 + 1;

      if (isDragging) {
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        dragVelocityY = dx * 0.007;
        dragVelocityX = dy * 0.007;
        rootGroup.rotation.y += dragVelocityY;
        rootGroup.rotation.x += dragVelocityX;
        lastX = e.clientX;
        lastY = e.clientY;
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && target.closest('a, button, input, textarea, select, [data-interactive]')) {
        return;
      }
      isDragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    const groupScales: Record<SceneRouteMode, number> = {
      home: 1,
      projects: 0.001,
      achievements: 0.001,
      certifications: 0.001,
    };

    let lastAppliedTheme: ThemeMode = themeRef.current;
    const clock = new THREE.Clock();
    let frameId = 0;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      if (lastAppliedTheme !== themeRef.current) {
        lastAppliedTheme = themeRef.current;
        const nextP = SCENE_PALETTES[lastAppliedTheme];
        solidMat.color.setHex(nextP.solid);
        wireMat.color.setHex(nextP.wire);
        accentMat.color.setHex(nextP.accent);
        rimLight.color.setHex(nextP.accent);
        particleMat.color.setHex(nextP.points);
      }

      currentPointerX += (targetPointerX - currentPointerX) * 0.045;
      currentPointerY += (targetPointerY - currentPointerY) * 0.045;

      const isWide = window.innerWidth >= 1024;
      const targetOffsetX = isWide ? 2.55 : 0;
      const targetOffsetY = isWide ? 0.1 : 1.1;

      rootGroup.position.x += (targetOffsetX - rootGroup.position.x) * 0.06;
      rootGroup.position.y +=
        (targetOffsetY + Math.sin(elapsed * 0.9) * 0.12 - rootGroup.position.y) * 0.06;

      const scrollFactor = Math.min(window.scrollY / 1000, 1.2);
      camera.position.x += (currentPointerX * 0.35 - camera.position.x) * 0.05;
      camera.position.y += (currentPointerY * 0.25 - scrollFactor * 0.4 + 0.1 - camera.position.y) * 0.05;
      camera.lookAt(0, 0, 0);

      (Object.keys(routeGroups) as SceneRouteMode[]).forEach((mode) => {
        const targetScale = mode === routeModeRef.current ? 1 : 0.001;
        groupScales[mode] += (targetScale - groupScales[mode]) * 0.09;
        const s = groupScales[mode];
        const grp = routeGroups[mode];
        grp.scale.set(s, s, s);
        grp.visible = s > 0.02;
      });

      if (!isDragging) {
        if (autoRotateRef.current) {
          rootGroup.rotation.y += 0.0025;
          rootGroup.rotation.x = Math.sin(elapsed * 0.3) * 0.12 + currentPointerY * 0.16;
        } else {
          rootGroup.rotation.y += dragVelocityY;
          rootGroup.rotation.x += dragVelocityX;
          dragVelocityX *= 0.94;
          dragVelocityY *= 0.94;
        }
      }

      homeGroup.rotation.y = elapsed * 0.18;
      projectsGroup.rotation.y = elapsed * 0.16;
      projectsGroup.rotation.x = elapsed * 0.1;
      achievementsGroup.rotation.y = elapsed * 0.22;
      certsGroup.rotation.z = elapsed * 0.14;

      particles.rotation.y = elapsed * 0.015;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('resize', onResize);

      particleGeo.dispose();
      particleMat.dispose();
      solidMat.dispose();
      wireMat.dispose();
      accentMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (webglFailed) {
    return null;
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="scene-3d-layer"
    />
  );
};
