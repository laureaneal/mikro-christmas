import React, { useEffect, useRef } from 'react';
import * as T from 'three';

export default function ChristmasScene({ started }) {
  const host = useRef(null);
  const start = useRef(started);

  useEffect(() => {
    start.current = started;
  }, [started]);

  useEffect(() => {
    const el = host.current;
    const scene = new T.Scene();
    scene.fog = new T.FogExp2(0x080d0c, 0.045);

    const camera = new T.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.set(8, 5, 13);
    camera.lookAt(0, 2.7, 0);

    const renderer = new T.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.6));
    renderer.setClearColor(0x080d0c, 0);
    el.appendChild(renderer.domElement);

    scene.add(new T.HemisphereLight(0xffefd0, 0x18382b, 2));
    const light = new T.PointLight(0xffcf76, 45, 30);
    light.position.set(3, 6, 4);
    scene.add(light);

    const gold = new T.MeshStandardMaterial({
      color: 0xd9a63c,
      metalness: 0.75,
      roughness: 0.25,
      emissive: 0x664000,
      emissiveIntensity: 0.5,
    });
    const red = new T.MeshStandardMaterial({
      color: 0x9d1228,
      metalness: 0.4,
      roughness: 0.25,
    });

    const circle = new T.Group();
    scene.add(circle);
    const glow = new T.MeshBasicMaterial({
      color: 0xffcf68,
      transparent: true,
      opacity: 0.85,
    });
    for (const radius of [2.3, 2.48, 2.85, 3.05]) {
      const ring = new T.Mesh(new T.TorusGeometry(radius, 0.012, 6, 160), glow);
      ring.rotation.x = -Math.PI / 2;
      circle.add(ring);
    }
    for (let i = 0; i < 48; i++) {
      const angle = i * Math.PI / 24;
      const mark = new T.Mesh(
        new T.BoxGeometry(0.025, 0.018, i % 4 === 0 ? 0.32 : 0.13),
        glow,
      );
      mark.position.set(Math.cos(angle) * 2.66, 0.02, Math.sin(angle) * 2.66);
      mark.rotation.y = -angle + Math.PI / 2;
      circle.add(mark);
    }
    for (let j = 0; j < 2; j++) {
      const points = [];
      for (let i = 0; i <= 6; i++) {
        const angle = i * Math.PI / 3 + j * Math.PI / 6;
        points.push(new T.Vector3(Math.cos(angle) * 2.3, 0.025, Math.sin(angle) * 2.3));
      }
      circle.add(new T.Line(
        new T.BufferGeometry().setFromPoints(points),
        new T.LineBasicMaterial({ color: 0xb98a42, transparent: true, opacity: 0.45 }),
      ));
    }

    const tree = new T.Group();
    scene.add(tree);
    const count = 22000;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const random = () => Math.random();
    for (let i = 0; i < count; i++) {
      const y = 0.48 + random() * 4.5;
      const tier = (y - 0.48) % 0.48;
      const radius = (1 - (y - 0.48) / 4.65) * 1.85 * (0.65 + 0.35 * (1 - tier / 0.48));
      const angle = random() * Math.PI * 2;
      const distance = radius * Math.sqrt(random());
      positions.set([
        Math.cos(angle) * distance,
        y + (random() - 0.5) * 0.13,
        Math.sin(angle) * distance,
      ], i * 3);
      const color = new T.Color().setHSL(
        0.29 + random() * 0.12,
        0.45 + random() * 0.35,
        0.13 + random() * 0.22,
      );
      colors.set([color.r, color.g, color.b], i * 3);
    }

    const treeGeometry = new T.BufferGeometry();
    treeGeometry.setAttribute('position', new T.BufferAttribute(positions, 3));
    treeGeometry.setAttribute('color', new T.BufferAttribute(colors, 3));
    const needles = new T.Points(
      treeGeometry,
      new T.PointsMaterial({ size: 0.055, vertexColors: true }),
    );
    tree.add(needles);

    const trunk = new T.Mesh(
      new T.CylinderGeometry(0.12, 0.2, 0.7, 12),
      new T.MeshStandardMaterial({ color: 0x51321d }),
    );
    trunk.position.y = 0.35;
    tree.add(trunk);

    const ornaments = new T.Group();
    tree.add(ornaments);
    const ornamentMaterials = [
      red,
      gold,
      new T.MeshStandardMaterial({
        color: 0x1595bd,
        metalness: 0.55,
        roughness: 0.2,
        emissive: 0x063347,
        emissiveIntensity: 0.35,
      }),
      new T.MeshStandardMaterial({
        color: 0x8e3dad,
        metalness: 0.5,
        roughness: 0.22,
        emissive: 0x290d3b,
        emissiveIntensity: 0.3,
      }),
      new T.MeshStandardMaterial({
        color: 0x29a763,
        metalness: 0.45,
        roughness: 0.2,
        emissive: 0x0b3018,
        emissiveIntensity: 0.3,
      }),
      new T.MeshStandardMaterial({
        color: 0xd9e8f2,
        metalness: 0.8,
        roughness: 0.16,
      }),
    ];

    for (let i = 0; i < 125; i++) {
      const y = 0.65 + random() * 3.95;
      const angle = random() * Math.PI * 2;
      const distance = (1 - (y - 0.48) / 4.65) * 1.76;
      const size = 0.065 + random() * 0.055;
      const ornament = new T.Mesh(
        new T.SphereGeometry(size, 14, 12),
        ornamentMaterials[i % ornamentMaterials.length],
      );
      ornament.position.set(Math.cos(angle) * distance, y, Math.sin(angle) * distance);
      ornaments.add(ornament);
    }

    const lightPositions = [];
    const lightColors = [];
    const lightPalette = [0xff4858, 0xffd25c, 0x55e58b, 0x54cfff, 0xd786ff];
    for (let i = 0; i < 420; i++) {
      const y = 0.55 + (i / 420) * 4.25;
      const angle = i * 0.15;
      const distance = (1 - (y - 0.48) / 4.65) * 1.83;
      lightPositions.push(Math.cos(angle) * distance, y, Math.sin(angle) * distance);
      const color = new T.Color(lightPalette[i % lightPalette.length]);
      lightColors.push(color.r, color.g, color.b);
    }
    const lightsGeometry = new T.BufferGeometry();
    lightsGeometry.setAttribute('position', new T.Float32BufferAttribute(lightPositions, 3));
    lightsGeometry.setAttribute('color', new T.Float32BufferAttribute(lightColors, 3));
    const lights = new T.Points(
      lightsGeometry,
      new T.PointsMaterial({
        color: 0xffffff,
        size: 0.09,
        vertexColors: true,
        transparent: true,
        blending: T.AdditiveBlending,
        depthWrite: false,
      }),
    );
    ornaments.add(lights);

    const starShape = new T.Shape();
    for (let i = 0; i < 10; i++) {
      const angle = Math.PI / 2 + i * Math.PI / 5;
      const distance = i % 2 ? 0.16 : 0.36;
      const x = Math.cos(angle) * distance;
      const y = Math.sin(angle) * distance;
      if (i) starShape.lineTo(x, y);
      else starShape.moveTo(x, y);
    }
    starShape.closePath();
    const star = new T.Mesh(
      new T.ExtrudeGeometry(starShape, {
        depth: 0.07,
        bevelEnabled: true,
        bevelSize: 0.025,
        bevelThickness: 0.025,
        bevelSegments: 2,
      }),
      gold,
    );
    star.position.y = 5.15;
    tree.add(star);

    const gifts = new T.Group();
    scene.add(gifts);
    for (let i = 0; i < 8; i++) {
      const angle = i * 6.283 / 8;
      const size = 0.36 + random() * 0.38;
      const gift = new T.Group();
      gift.position.set(Math.cos(angle) * 1.95, size / 2, Math.sin(angle) * 1.95);
      gift.rotation.y = angle;
      const body = new T.Mesh(
        new T.BoxGeometry(size, size, size),
        i % 2 ? red : new T.MeshStandardMaterial({ color: 0x14513b, roughness: 0.45 }),
      );
      gift.add(body);
      for (const dimensions of [
        [size * 0.16, size + 0.015, size + 0.015],
        [size + 0.015, size + 0.015, size * 0.16],
      ]) {
        gift.add(new T.Mesh(new T.BoxGeometry(...dimensions), gold));
      }
      for (const direction of [-1, 1]) {
        const bow = new T.Mesh(new T.TorusGeometry(size * 0.16, 0.025, 8, 24), gold);
        bow.position.set(direction * size * 0.12, size * 0.62, 0);
        bow.scale.y = 0.6;
        bow.rotation.z = direction * 0.35;
        gift.add(bow);
      }
      gifts.add(gift);
    }

    const snowGeometry = new T.BufferGeometry();
    const snowPositions = new Float32Array(1500);
    for (let i = 0; i < 500; i++) {
      snowPositions.set([(random() - 0.5) * 15, random() * 10, (random() - 0.5) * 12], i * 3);
    }
    snowGeometry.setAttribute('position', new T.BufferAttribute(snowPositions, 3));
    const snow = new T.Points(
      snowGeometry,
      new T.PointsMaterial({ color: 0xfff4d9, size: 0.035, transparent: true, opacity: 0.75 }),
    );
    scene.add(snow);

    const magicGeometry = new T.BufferGeometry();
    const magicPositions = new Float32Array(420 * 3);
    magicGeometry.setAttribute('position', new T.BufferAttribute(magicPositions, 3));
    const magic = new T.Points(
      magicGeometry,
      new T.PointsMaterial({
        color: 0xd7bd83,
        size: 0.045,
        transparent: true,
        blending: T.AdditiveBlending,
        depthWrite: false,
      }),
    );
    scene.add(magic);

    let startTime = null;
    let frame;
    const clamp = (value) => Math.max(0, Math.min(1, value));

    function resize() {
      const width = el.clientWidth;
      const height = el.clientHeight;
      camera.aspect = width / height;
      camera.position.set(width / height < 0.8 ? 9 : 8, width / height < 0.8 ? 6 : 5, width / height < 0.8 ? 20 : 13);
      camera.lookAt(0, 2.65, 0);
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    }

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(el);
    resize();

    function animate(now) {
      frame = requestAnimationFrame(animate);
      if (start.current && startTime === null) startTime = now;
      if (!start.current) startTime = null;
      const time = startTime === null ? -1 : (now - startTime) / 1000;

      circle.visible = time >= 0;
      circle.scale.setScalar(Math.max(0.001, clamp(time / 3)));
      circle.rotation.y = now * 0.00012;
      tree.visible = time >= 3;
      const progress = clamp((time - 3) / 5);
      tree.scale.set(1, Math.max(0.001, progress), 1);
      treeGeometry.setDrawRange(0, Math.floor(count * progress));
      ornaments.visible = time >= 8;
      ornaments.scale.setScalar(Math.max(0.001, clamp((time - 8) / 3)));
      lights.material.opacity = 0.58 + 0.4 * (0.5 + 0.5 * Math.sin(now * 0.008));
      lights.material.size = 0.075 + 0.025 * (0.5 + 0.5 * Math.sin(now * 0.014));
      star.visible = time >= 13;
      star.rotation.y = now * 0.001;
      gifts.visible = time >= 11;
      gifts.children.forEach((gift, i) => {
        gift.scale.setScalar(Math.max(0.001, clamp((time - 11 - i * 0.12) / 0.8)));
      });
      snow.visible = time >= 13;
      for (let i = 0; i < 500; i++) {
        snowPositions[i * 3 + 1] -= 0.014;
        if (snowPositions[i * 3 + 1] < 0) snowPositions[i * 3 + 1] = 10;
      }
      snowGeometry.attributes.position.needsUpdate = true;
      magic.visible = time >= 0;
      for (let i = 0; i < 420; i++) {
        const progress = (i / 420 + now * 0.00012) % 1;
        const angle = i * 2.399 + now * 0.001;
        const y = progress * 5 * clamp((time + 1) / 8);
        const distance = (1 - progress) * 2.7;
        magicPositions.set([Math.cos(angle) * distance, y, Math.sin(angle) * distance], i * 3);
      }
      magicGeometry.attributes.position.needsUpdate = true;
      magic.material.opacity = time > 13 ? 0.2 : 0.4;
      renderer.render(scene, camera);
    }

    frame = requestAnimationFrame(animate);
    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      scene.traverse((object) => {
        object.geometry?.dispose();
        if (object.material) object.material.dispose();
      });
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div className="scene" ref={host} />;
}
