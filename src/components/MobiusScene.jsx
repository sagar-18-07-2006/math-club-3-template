import { useEffect, useRef } from 'react';
import * as THREE from 'three';

function mobiusPoint(u, v) {
  const R = 2.35;
  const half = u / 2;
  return new THREE.Vector3(
    (R + v * Math.cos(half)) * Math.cos(u),
    (R + v * Math.cos(half)) * Math.sin(u),
    v * Math.sin(half)
  );
}

function buildMobiusGeometry(segments = 220, widthSegments = 22) {
  const vertices = [];
  const colors = [];
  const indices = [];
  const colorA = new THREE.Color('#60f2ff');
  const colorB = new THREE.Color('#a855f7');
  const colorC = new THREE.Color('#fff2a8');

  for (let i = 0; i <= segments; i++) {
    const u = (i / segments) * Math.PI * 2;
    for (let j = 0; j <= widthSegments; j++) {
      const v = ((j / widthSegments) - 0.5) * 1.08;
      const point = mobiusPoint(u, v);
      vertices.push(point.x, point.y, point.z);
      const mix = i / segments;
      const c = colorA.clone().lerp(colorB, mix).lerp(colorC, Math.sin(u * 4.5) * 0.10 + 0.10);
      colors.push(c.r, c.g, c.b);
    }
  }

  const row = widthSegments + 1;
  for (let i = 0; i < segments; i++) {
    for (let j = 0; j < widthSegments; j++) {
      const a = i * row + j;
      const b = (i + 1) * row + j;
      const c = (i + 1) * row + j + 1;
      const d = i * row + j + 1;
      indices.push(a, b, d, b, c, d);
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

function makeParticleCloud(count = 170) {
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const sizes = new Float32Array(count);
  const palette = ['#60f2ff', '#a855f7', '#fff2a8', '#ffffff'].map(c => new THREE.Color(c));

  for (let i = 0; i < count; i++) {
    const u = (i / count) * Math.PI * 2;
    const v = Math.sin(i * 1.7) * 0.5;
    const p = mobiusPoint(u, v);
    positions.set([p.x, p.y, p.z], i * 3);
    const color = palette[i % palette.length];
    colors.set([color.r, color.g, color.b], i * 3);
    sizes[i] = 0.035 + Math.random() * 0.045;
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));
  return geometry;
}

export default function MobiusScene({ active = false, compact = false, polytron = false }) {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount || window.matchMedia('(max-width: 720px)').matches) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(48, mount.clientWidth / mount.clientHeight, 0.1, 100);
    camera.position.set(0, -6.3, 3.25);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.6));
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    mount.appendChild(renderer.domElement);

    const strip = new THREE.Mesh(
      buildMobiusGeometry(),
      new THREE.MeshStandardMaterial({
        vertexColors: true,
        side: THREE.DoubleSide,
        roughness: 0.26,
        metalness: 0.38,
        transparent: true,
        opacity: compact ? 0.64 : 0.9
      })
    );
    strip.rotation.x = -0.45;
    scene.add(strip);

    const wire = new THREE.LineSegments(
      new THREE.WireframeGeometry(strip.geometry),
      new THREE.LineBasicMaterial({ color: '#ffffff', transparent: true, opacity: polytron ? 0.16 : 0.08 })
    );
    strip.add(wire);

    const orbGroup = new THREE.Group();
    scene.add(orbGroup);

    const core = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.23, 1),
      new THREE.MeshStandardMaterial({ color: '#fff2a8', emissive: '#ffba4d', emissiveIntensity: 1.9, roughness: 0.22, metalness: 0.35 })
    );
    orbGroup.add(core);

    const shell = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.46, 0),
      new THREE.MeshStandardMaterial({ color: '#60f2ff', emissive: '#60f2ff', emissiveIntensity: 0.55, transparent: true, opacity: 0.18, wireframe: true })
    );
    orbGroup.add(shell);

    const chipMaterial = new THREE.MeshStandardMaterial({ color: '#a855f7', emissive: '#7c3aed', emissiveIntensity: 0.8, roughness: 0.4, metalness: 0.2 });
    const chips = [];
    const chipGeo = new THREE.TetrahedronGeometry(0.045, 0);
    for (let i = 0; i < 38; i++) {
      const chip = new THREE.Mesh(chipGeo, chipMaterial.clone());
      const a = (i / 38) * Math.PI * 2;
      const r = 0.58 + Math.random() * 0.26;
      chip.position.set(Math.cos(a) * r, Math.sin(a * 1.7) * 0.28, Math.sin(a) * r);
      chip.rotation.set(Math.random() * 3, Math.random() * 3, Math.random() * 3);
      chips.push(chip);
      orbGroup.add(chip);
    }

    const particles = new THREE.Points(
      makeParticleCloud(polytron ? 260 : 150),
      new THREE.PointsMaterial({ size: polytron ? 0.052 : 0.035, vertexColors: true, transparent: true, opacity: polytron ? 0.82 : 0.52, blending: THREE.AdditiveBlending, depthWrite: false })
    );
    scene.add(particles);

    const lightOne = new THREE.PointLight('#8be9fd', 2.6, 12);
    lightOne.position.set(-3.5, -4, 4.2);
    scene.add(lightOne);
    const lightTwo = new THREE.PointLight('#bd93f9', 2.5, 12);
    lightTwo.position.set(4, 2.6, 3.6);
    scene.add(lightTwo);
    scene.add(new THREE.AmbientLight('#ffffff', 0.58));

    let frameId;
    const start = performance.now();
    const animate = (now) => {
      const t = (now - start) * 0.001;
      strip.rotation.z = t * (active ? 0.5 : 0.16);
      strip.rotation.y = Math.sin(t * 0.45) * 0.3;
      particles.rotation.z = -t * 0.16;
      particles.rotation.x = Math.sin(t * 0.24) * 0.14;

      const u = (t * (active ? 1.65 : 0.5)) % (Math.PI * 2);
      const p = mobiusPoint(u, 0.12 * Math.sin(t * 4.2));
      orbGroup.position.copy(p);
      orbGroup.scale.setScalar(polytron ? 1.05 + Math.sin(t * 6) * 0.05 : 0.8);
      orbGroup.rotation.x += 0.018;
      orbGroup.rotation.y += 0.026;
      orbGroup.rotation.z += 0.013;
      chips.forEach((chip, i) => {
        chip.rotation.x += 0.01 + i * 0.0002;
        chip.rotation.y += 0.016;
        chip.position.multiplyScalar(1 + Math.sin(t * 4 + i) * 0.0008);
      });

      renderer.render(scene, camera);
      frameId = requestAnimationFrame(animate);
    };
    frameId = requestAnimationFrame(animate);

    const resize = () => {
      if (!mount.clientWidth || !mount.clientHeight) return;
      camera.aspect = mount.clientWidth / mount.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(mount.clientWidth, mount.clientHeight);
    };
    window.addEventListener('resize', resize);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', resize);
      renderer.dispose();
      strip.geometry.dispose();
      strip.material.dispose();
      wire.geometry.dispose();
      wire.material.dispose();
      core.geometry.dispose();
      core.material.dispose();
      shell.geometry.dispose();
      shell.material.dispose();
      particles.geometry.dispose();
      particles.material.dispose();
      chipGeo.dispose();
      chips.forEach(chip => chip.material.dispose());
      if (renderer.domElement.parentNode) renderer.domElement.parentNode.removeChild(renderer.domElement);
    };
  }, [active, compact, polytron]);

  return <div ref={mountRef} className="mobius-canvas" aria-hidden="true" />;
}
