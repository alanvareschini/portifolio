import * as THREE from 'three';

type InitWebGLScrollLineOptions = {
  wrapper: HTMLElement;
  canvas: HTMLCanvasElement;
  scrollContainer?: HTMLElement;
  onProgress?: (progress: number) => void;
};

type Cleanup = () => void;

const LINE_COLOR = '#83CDEE'; // Change the main line color here.
const TUBE_RADIUS = 14; // Change thickness here.
const VIBRATION_INTENSITY = 2.2; // Change vibration strength here.
const GLOW_RADIUS_MULTIPLIER = 1.75; // Change glow size here.

const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));
const smoothstep = (value: number) => {
  const progress = clamp(value);
  return progress * progress * (3 - 2 * progress);
};

const createMaterial = (color: string, opacity: number, amplitude: number) => new THREE.ShaderMaterial({
  transparent: true,
  depthWrite: false,
  blending: THREE.AdditiveBlending,
  uniforms: {
    uColor: { value: new THREE.Color(color) },
    uOpacity: { value: opacity },
    uTime: { value: 0 },
    uAmplitude: { value: amplitude },
  },
  vertexShader: `
    uniform float uTime;
    uniform float uAmplitude;
    varying float vProgress;

    void main() {
      vProgress = uv.x;
      float waveA = sin((uv.x * 54.0) + (uTime * 1.35));
      float waveB = sin((uv.x * 113.0) - (uTime * 0.72));
      vec3 displaced = position + normal * ((waveA * 0.65 + waveB * 0.35) * uAmplitude);

      gl_Position = projectionMatrix * modelViewMatrix * vec4(displaced, 1.0);
    }
  `,
  fragmentShader: `
    uniform vec3 uColor;
    uniform float uOpacity;
    varying float vProgress;

    void main() {
      float energy = 0.72 + sin(vProgress * 36.0) * 0.08;
      gl_FragColor = vec4(uColor * energy, uOpacity);
    }
  `,
});

const getCurvePoints = (width: number, height: number) => {
  const w = Math.max(width, 320);
  const h = Math.max(height, 220);
  const loop = Math.min(w * 0.085, h * 0.22);
  const startX = -w * 0.5 + Math.max(TUBE_RADIUS * 1.8, 24);
  const y = h * 0.18;
  const descentY = h * 0.48;
  const endY = h * 0.12;

  // Change these points to alter the line format: hero edge -> descending diagonal -> one loop -> straight.
  return [
    new THREE.Vector3(startX, y, 0),
    new THREE.Vector3(-w * 0.42, h * 0.25, 0),
    new THREE.Vector3(-w * 0.3, h * 0.36, 0),
    new THREE.Vector3(-w * 0.19, descentY, 0),
    new THREE.Vector3(-w * 0.08, descentY + loop, 0),
    new THREE.Vector3(w * 0.05, descentY + loop, 0),
    new THREE.Vector3(w * 0.1, descentY, 0),
    new THREE.Vector3(w * 0.05, descentY - loop, 0),
    new THREE.Vector3(-w * 0.08, descentY - loop, 0),
    new THREE.Vector3(w * 0.02, descentY, 0),
    new THREE.Vector3(w * 0.2, descentY, 0),
    new THREE.Vector3(w * 0.34, endY, 0),
    new THREE.Vector3(w * 0.49, endY, 0),
  ];
};

export function initWebGLScrollLine({
  wrapper,
  canvas,
  scrollContainer,
  onProgress,
}: InitWebGLScrollLineOptions): Cleanup {
  const reducedMotion = typeof window.matchMedia === 'function'
    && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (typeof window.WebGLRenderingContext === 'undefined') {
    wrapper.dataset.webglFallback = 'true';
    return () => undefined;
  }

  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, -1000, 1000);
  const mainMaterial = createMaterial(LINE_COLOR, reducedMotion ? 0.96 : 0.82, reducedMotion ? 0 : VIBRATION_INTENSITY);
  const glowMaterial = createMaterial(LINE_COLOR, reducedMotion ? 0.22 : 0.16, reducedMotion ? 0 : VIBRATION_INTENSITY * 1.6);
  let renderer: THREE.WebGLRenderer;
  let lineMesh: THREE.Mesh<THREE.TubeGeometry, THREE.ShaderMaterial> | null = null;
  let glowMesh: THREE.Mesh<THREE.TubeGeometry, THREE.ShaderMaterial> | null = null;
  let animationFrame = 0;
  let progress = reducedMotion ? 1 : 0;
  let targetProgress = progress;
  let visible = true;
  let disposed = false;

  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
  } catch {
    wrapper.dataset.webglFallback = 'true';
    return () => undefined;
  }

  renderer.setClearColor(0x000000, 0);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));

  const disposeGeometry = () => {
    lineMesh?.geometry.dispose();
    glowMesh?.geometry.dispose();
  };

  const setDrawRange = (value: number) => {
    if (!lineMesh || !glowMesh) return;

    const reveal = reducedMotion ? 1 : smoothstep(value);
    const lineCount = Math.floor((lineMesh.geometry.index?.count ?? 0) * reveal);
    const glowCount = Math.floor((glowMesh.geometry.index?.count ?? 0) * reveal);

    lineMesh.geometry.setDrawRange(0, lineCount);
    glowMesh.geometry.setDrawRange(0, glowCount);
    onProgress?.(reveal);
  };

  const rebuildGeometry = () => {
    const width = wrapper.clientWidth;
    const height = wrapper.clientHeight;
    const mobile = width < 720;
    const points = getCurvePoints(width, height);
    const curve = new THREE.CatmullRomCurve3(points, false, 'centripetal', 0.48);
    const tubeSegments = mobile ? 118 : 178;
    const radialSegments = mobile ? 10 : 16;
    const radius = mobile ? TUBE_RADIUS * 0.58 : TUBE_RADIUS;
    const glowRadius = radius * GLOW_RADIUS_MULTIPLIER;
    const geometry = new THREE.TubeGeometry(curve, tubeSegments, radius, radialSegments, false);
    const glowGeometry = new THREE.TubeGeometry(curve, tubeSegments, glowRadius, radialSegments, false);

    disposeGeometry();
    scene.remove(...scene.children);

    lineMesh = new THREE.Mesh(geometry, mainMaterial);
    glowMesh = new THREE.Mesh(glowGeometry, glowMaterial);
    glowMesh.renderOrder = 0;
    lineMesh.renderOrder = 1;

    scene.add(glowMesh, lineMesh);
    setDrawRange(progress);
  };

  const resize = () => {
    const width = Math.max(wrapper.clientWidth, 1);
    const height = Math.max(wrapper.clientHeight, 1);

    renderer.setSize(width, height, false);
    camera.left = -width / 2;
    camera.right = width / 2;
    camera.top = height / 2;
    camera.bottom = -height / 2;
    camera.position.set(0, 0, 500);
    camera.lookAt(0, 0, 0);
    camera.updateProjectionMatrix();
    rebuildGeometry();
  };

  const updateScroll = () => {
    const target = scrollContainer ?? wrapper;
    const rect = target.getBoundingClientRect();
    const vh = window.innerHeight;
    // Draw only during the sticky phase: 0 when container top hits viewport top,
    // 1 when scrolled 1 viewport through the container.
    const raw = -rect.top / vh;

    targetProgress = reducedMotion ? 1 : clamp(raw);
    visible = rect.bottom > 0 && rect.top < vh * 2;
  };

  const tick = () => {
    if (disposed) return;

    animationFrame = window.requestAnimationFrame(tick);
    progress += (targetProgress - progress) * (reducedMotion ? 1 : 0.12);

    if (!visible && Math.abs(targetProgress - progress) < 0.002) return;

    mainMaterial.uniforms.uTime.value += reducedMotion ? 0 : 0.016;
    glowMaterial.uniforms.uTime.value += reducedMotion ? 0 : 0.016;
    mainMaterial.uniforms.uOpacity.value = 0.32 + progress * 0.52;
    glowMaterial.uniforms.uOpacity.value = 0.08 + progress * 0.14;
    setDrawRange(progress);
    renderer.render(scene, camera);
  };

  const requestScrollUpdate = () => window.requestAnimationFrame(updateScroll);

  resize();
  updateScroll();
  tick();

  window.addEventListener('scroll', requestScrollUpdate, { passive: true });
  window.addEventListener('resize', resize);

  return () => {
    disposed = true;
    window.cancelAnimationFrame(animationFrame);
    window.removeEventListener('scroll', requestScrollUpdate);
    window.removeEventListener('resize', resize);
    disposeGeometry();
    mainMaterial.dispose();
    glowMaterial.dispose();
    renderer.dispose();
  };
}
