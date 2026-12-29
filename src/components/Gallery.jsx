import GalleryPreview from './GalleryPreview';
import { useLayoutEffect, useRef, useState } from 'react';
import { PerspectiveCamera, Scene, MathUtils, Raycaster, Ray, Matrix4, Vector3 } from 'three';
import { CSS3DObject, CSS3DRenderer } from 'three/addons/renderers/CSS3DRenderer.js';

import { rows, artwork, imagePath, thumbnail } from '../galleryLayout';

const wrap = (value, period) => value - period * Math.round(value / period);

export default function Gallery({ intro, onReady, onOpen }) {
  const [preview, setPreview] = useState(null);
  const playIntro = useRef(intro);
  const ready = useRef(onReady);
  const host = useRef(null);

  useLayoutEffect(() => {
    const container = host.current;
    const renderer = new CSS3DRenderer();
    const scene = new Scene();
    const camera = new PerspectiveCamera(50, 1, 1, 20000);
    container.append(renderer.domElement);

    const planes = rows.flatMap((row, r) => row.map(([id, art, layer, ratio, offset], c) => {
      const image = document.createElement('img');
      image.src = thumbnail(art);
      image.alt = '';
      image.draggable = false;
      const frameElement = document.createElement('div');
      frameElement.className = 'gallery-frame';
      frameElement.dataset.entry = id;
      frameElement.dataset.full = imagePath(art);
      frameElement.append(image);
      const plane = new CSS3DObject(frameElement);
      Object.assign(frameElement.style, {
        width: '500px', height: 500 / ratio + 'px',
        pointerEvents: 'none',
      });
      scene.add(plane);
      return { plane, layer, ratio, x: (c + (r % 2 ? .66 : .31)) / row.length, y: r + offset };
    }));

    // Extra planes continue the field outside its looping bounds during the fly-in.
    const surrounding = [];
    if (playIntro.current) {
      for (const card of planes) {
        for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) {
          if (Math.abs(card.x + dx - .5) > 1.02 || Math.abs(card.y / 4 + dy - .2) > 1.05) continue;
          const copy = new CSS3DObject(card.plane.element.cloneNode(true));
          scene.add(copy);
          surrounding.push({ ...card, plane: copy, dx, dy });
        }
      }
    }
    const field = planes.concat(surrounding);
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let width, height, spanX, spanY, focal;
    let x = 0, y = 0, targetX = 0, targetY = 0;
    let driftX = 0, driftY = 0, frame = 0, last = 0, drag = null;

    let progress = playIntro.current ? 0 : 1;
    function render() {
      // The camera's short translation gives foreground cards more parallax.
      const travel = 1 - MathUtils.smoothstep(progress, .03, 1);
      camera.position.set(x * width * .19, -y * height * .19, focal * travel * 2.6);
      for (const { plane, x: u, y: v, layer, dx = 0, dy = 0 } of field) {
        const depth = 1 + layer * .4;
        // Wrap beyond the frustum, keeping every direction populated indefinitely.
        const px = wrap(u * spanX - .5 - driftX - x * .51, spanX) + dx * spanX;
        const py = wrap(.24 + v * spanY / rows.length - .5 - driftY - y * .48, spanY) + dy * spanY;
        // Curve the outer walls toward the camera as it passes between them.
        const bend = Math.min(1, Math.abs(px) ** 1.6) * travel;
        plane.position.set(px * width * depth * (1 - bend * .18),
          -py * height * depth, focal * (-depth + bend * 1.8));
        plane.element.style.opacity = [0.66, 0.49, 0.31][layer] * (1 - travel * .28);
        plane.rotation.set((py - y * .1) * .27, MathUtils.clamp((x * .1 - px) * (.64 + travel * 1.16), -1.15, 1.15), 0);
      }
      renderer.render(scene, camera);
    }

    // CSS3D planes sit behind the renderer's DOM surface. Test the actual
    // transformed rectangles so perspective and overlap match what is visible.
    const raycaster = new Raycaster();
    const localRay = new Ray();
    const inverse = new Matrix4();
    const point = new Vector3();
    function pick(event) {
      raycaster.setFromCamera({
        x: event.clientX / width * 2 - 1,
        y: 1 - event.clientY / height * 2,
      }, camera);
      let nearest = Infinity, hit = null;
      for (const { plane, ratio } of planes) {
        localRay.copy(raycaster.ray).applyMatrix4(inverse.copy(plane.matrixWorld).invert());
        if (localRay.direction.z >= 0) continue;
        const t = -localRay.origin.z / localRay.direction.z;
        if (t < 0) continue;
        localRay.at(t, point);
        if (Math.abs(point.x) > 250 || Math.abs(point.y) > 250 / ratio) continue;
        const distance = point.applyMatrix4(plane.matrixWorld).distanceToSquared(camera.position);
        if (distance < nearest) {
          nearest = distance;
          hit = plane.element;
        }
      }
      return hit;
    }

    let selected = null;
    function highlight(image) {
      if (image === selected) return;
      selected?.classList.remove('selected-plane');
      selected = image;
      selected?.classList.add('selected-plane');
      container.classList.toggle('previewing', Boolean(selected));
      if (selected) setPreview(selected.dataset.entry);
    }

    function resize() {
      highlight(null);
      width = container.clientWidth;
      height = container.clientHeight;
      if (!width || !height) return;
      const portrait = width < height;
      spanX = portrait ? 2.52 : 1.78;
      spanY = portrait ? 1.28 : 1.48;
      renderer.setSize(width, height);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      focal = height * camera.projectionMatrix.elements[5] / 2;
      for (const { plane, layer, ratio } of field) {
        const size = Math.min(width * spanX * (portrait ? .135 : .115), height * ratio * (portrait ? .205 : .28));
        plane.scale.setScalar(size * (1 + layer * .4) * [1, .81, .64][layer] / 500);
      }
      render();
    }

    const edge = value => Math.sign(value) * Math.max(0, (Math.abs(value) - .68) / .32) ** 2;
    function tick(time) {
      frame = 0;
      const dt = Math.min((time - last) / 1000, .05);
      last = time;
      const alpha = 1 - Math.exp(-6 * dt);
      x += (targetX - x) * alpha;
      y += (targetY - y) * alpha;
      const vx = edge(x), vy = edge(y);
      driftX = wrap(driftX + vx * dt * .38, spanX);
      driftY = wrap(driftY + vy * dt * .38, spanY);
      render();
      if (vx || vy || Math.abs(x - targetX) + Math.abs(y - targetY) > .0001) {
        frame = requestAnimationFrame(tick);
      }
    }

    function flyIn(time) {
      progress = reduced.matches ? 1 : Math.min(1, (time - started) / 4000);
      render();
      if (progress < 1) {
        frame = requestAnimationFrame(flyIn);
        return;
      }
      for (const { plane } of surrounding) scene.remove(plane);
      field.length = planes.length;
      frame = 0;
      ready.current();
      if (targetX || targetY) {
        last = time;
        frame = requestAnimationFrame(tick);
      }
    }

    function stop() {
      highlight(null);
      if (progress < 1) {
        targetX = targetY = 0;
        return;
      }
      cancelAnimationFrame(frame);
      frame = 0;
      drag = null;
    }

    function move(event) {
      if (container.closest('main').querySelector('dialog[open], .expanded')) return;
      if (progress === 1 && event.pointerType === 'mouse' && !drag) {
        const image = container.contains(event.target) && pick(event);
        if (image && container.contains(image)) {
          cancelAnimationFrame(frame);
          frame = 0;
          highlight(image);
          return;
        }
        highlight(null);
      }
      if (drag && drag.id === event.pointerId) {
        driftX = wrap(driftX + (drag.x - event.clientX) / width, spanX);
        driftY = wrap(driftY + (drag.y - event.clientY) / height, spanY);
        drag.x = event.clientX;
        drag.y = event.clientY;
        render();
      } else if (event.pointerType === 'mouse' && !reduced.matches) {
        targetX = MathUtils.clamp(event.clientX / width * 2 - 1, -1, 1);
        targetY = MathUtils.clamp(event.clientY / height * 2 - 1, -1, 1);
        if (!frame) {
          last = performance.now();
          frame = requestAnimationFrame(tick);
        }
      }
    }

    let down = null;
    function click(event) {
      if (progress < 1 || !down || Math.hypot(event.clientX - down.x, event.clientY - down.y) > 6) return;
      const image = pick(event);
      if (image) {
        const id = image.dataset.entry;
        onOpen({ id, artwork: { ...artwork, [id]: image.dataset.full }, origin: image.getBoundingClientRect() });
      }
    }

    function start(event) {
      down = { x: event.clientX, y: event.clientY };
      if (progress < 1 || (event.pointerType === 'mouse' && !reduced.matches)) return;
      stop();
      container.setPointerCapture(event.pointerId);
      drag = { id: event.pointerId, x: event.clientX, y: event.clientY };
    }

    resize();
    const started = performance.now();
    if (progress < 1) frame = requestAnimationFrame(flyIn);
    const observer = new ResizeObserver(resize);
    observer.observe(container);
    container.addEventListener('click', click);
    container.addEventListener('pointerdown', start);
    container.addEventListener('lostpointercapture', stop);
    window.addEventListener('pointermove', move);
    window.addEventListener('blur', stop);
    document.documentElement.addEventListener('pointerleave', stop);
    reduced.addEventListener('change', stop);
    const overlays = new MutationObserver(() => {
      if (container.closest('main').querySelector('dialog, .expanded')) stop();
    });
    overlays.observe(container.closest('main'), { childList: true, subtree: true, attributeFilter: ['class'] });
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      overlays.disconnect();
      container.removeEventListener('click', click);
      container.removeEventListener('pointerdown', start);
      container.removeEventListener('lostpointercapture', stop);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('blur', stop);
      document.documentElement.removeEventListener('pointerleave', stop);
      reduced.removeEventListener('change', stop);
      renderer.domElement.remove();
    };
  }, []);

  return (
    <>
      <div className="composition" ref={host} aria-hidden="true" />
      <GalleryPreview id={preview} />
    </>
  );
}
