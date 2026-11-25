"use client";

import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { AdaptiveDpr } from "@react-three/drei";
import { AdditiveBlending, BackSide, BufferGeometry, Color, Float32BufferAttribute, MathUtils, Object3D, ShaderMaterial, Sphere, Vector3 } from "three";
import { motion, useReducedMotion } from "framer-motion";
import { Code2, ShoppingBag, Workflow } from "lucide-react";
import "./DigitalGlobe.css";

const LAND_POLYGONS = [
  [[-168, 72], [-137, 71], [-124, 57], [-111, 51], [-96, 50], [-82, 27], [-97, 16], [-111, 25], [-128, 31], [-146, 53]],
  [[-81, 12], [-63, 9], [-49, -2], [-36, -12], [-50, -31], [-67, -56], [-76, -35], [-80, -7]],
  [[-12, 36], [-8, 49], [8, 58], [24, 61], [39, 53], [34, 42], [20, 36], [5, 35]],
  [[-18, 35], [8, 38], [34, 31], [49, 10], [40, -12], [31, -34], [17, -35], [4, -16], [-7, 4], [-16, 19]],
  [[38, 54], [48, 68], [81, 73], [111, 68], [143, 60], [163, 53], [151, 40], [127, 34], [116, 22], [101, 8], [81, 8], [69, 25], [52, 28]],
  [[68, 25], [88, 25], [91, 8], [79, 4]],
  [[112, -10], [132, -10], [154, -19], [151, -38], [132, -44], [115, -31]],
  [[-53, 83], [-35, 82], [-22, 73], [-38, 59], [-52, 63]],
  [[-8, 58], [2, 59], [8, 54], [4, 49], [-3, 50]],
];

function isLand(lon, lat) {
  return LAND_POLYGONS.some((polygon) => {
    let inside = false;
    for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
      const [xi, yi] = polygon[i];
      const [xj, yj] = polygon[j];
      const intersects = yi > lat !== yj > lat && lon < ((xj - xi) * (lat - yi)) / (yj - yi) + xi;
      if (intersects) inside = !inside;
    }
    return inside;
  });
}

function toSphere(lon, lat, radius) {
  const longitude = (lon * Math.PI) / 180;
  const latitude = (lat * Math.PI) / 180;
  const cosLat = Math.cos(latitude);
  return [
    -radius * cosLat * Math.cos(longitude),
    radius * Math.sin(latitude),
    radius * cosLat * Math.sin(longitude),
  ];
}

function normalizeToRadius(point, radius) {
  const length = Math.hypot(point[0], point[1], point[2]) || 1;
  return point.map((value) => (value / length) * radius);
}

function createGlobeData(sampleCount) {
  const surfacePoints = [];
  const landPoints = [];
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));

  for (let i = 0; i < sampleCount; i += 1) {
    const y = 1 - (2 * (i + 0.5)) / sampleCount;
    const radius = Math.sqrt(1 - y * y);
    const theta = goldenAngle * i;
    const x = Math.cos(theta) * radius;
    const z = Math.sin(theta) * radius;
    const lat = (Math.asin(y) * 180) / Math.PI;
    const lon = (Math.atan2(z, x) * 180) / Math.PI;
    surfacePoints.push([x * 1.491, y * 1.491, z * 1.491]);
    if (isLand(lon, lat)) landPoints.push([x * 1.503, y * 1.503, z * 1.503]);
  }

  const nodeCount = Math.min(160, landPoints.length);
  const networkNodes = Array.from({ length: nodeCount }, (_, index) =>
    landPoints[Math.floor((index * landPoints.length) / nodeCount)],
  );
  const edgeSet = new Set();
  const edges = [];
  networkNodes.forEach((point, index) => {
    const neighbors = networkNodes
      .map((candidate, candidateIndex) => ({
        candidate,
        candidateIndex,
        distance: Math.hypot(point[0] - candidate[0], point[1] - candidate[1], point[2] - candidate[2]),
      }))
      .filter(({ candidateIndex, distance }) => candidateIndex !== index && distance < 0.68)
      .sort((a, b) => a.distance - b.distance)
      .slice(0, index % 3 === 0 ? 3 : 2);

    neighbors.forEach(({ candidate, candidateIndex }) => {
      const edgeKey = `${Math.min(index, candidateIndex)}-${Math.max(index, candidateIndex)}`;
      if (edgeSet.has(edgeKey)) return;
      edgeSet.add(edgeKey);
      edges.push([point, candidate]);
    });
  });

  const linePositions = [];
  const edgePaths = edges.map(([start, end]) => {
    const steps = 9;
    const path = [];
    for (let step = 0; step <= steps; step += 1) {
      const t = step / steps;
      const point = normalizeToRadius(
        start.map((value, axis) => value + (end[axis] - value) * t),
        1.512,
      );
      path.push(point);
      if (step > 0) linePositions.push(...path[step - 1], ...point);
    }
    return path;
  });

  const surfaceGeometry = new BufferGeometry();
  surfaceGeometry.setAttribute("position", new Float32BufferAttribute(surfacePoints.flat(), 3));
  const dotGeometry = new BufferGeometry();
  dotGeometry.setAttribute("position", new Float32BufferAttribute(landPoints.flat(), 3));
  const lineGeometry = new BufferGeometry();
  lineGeometry.setAttribute("position", new Float32BufferAttribute(linePositions, 3));

  return { landPoints, networkNodes, edgePaths, surfaceGeometry, dotGeometry, lineGeometry };
}

function NetworkNodes({ positions, reducedMotion, pulseRef, pointerTarget, pointerActive }) {
  const meshRef = useRef(null);
  const dummy = useMemo(() => new Object3D(), []);

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    const time = clock.elapsedTime;
    positions.forEach((position, index) => {
      const pulse = reducedMotion ? 0 : (Math.sin(time * (1.4 + (index % 5) * 0.18) + index) + 1) * 0.5;
      const distanceToPointer = Math.hypot(
        position[0] - pointerTarget.current.x,
        position[1] - pointerTarget.current.y,
        position[2] - pointerTarget.current.z,
      );
      const nearPointer = Math.max(0, 1 - distanceToPointer / 0.62);
      const tapGlow = pulseRef.current > performance.now() / 1000 ? nearPointer * 0.85 : 0;
      const hoverGlow = pointerActive.current ? nearPointer * 0.45 : 0;
      const scale = 0.55 + pulse * 0.55 + tapGlow + hoverGlow;
      dummy.position.set(...position);
      dummy.scale.setScalar(scale);
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(index, dummy.matrix);
    });
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, positions.length]}>
      <sphereGeometry args={[0.015, 5, 5]} />
      <meshBasicMaterial color="#22D3EE" toneMapped={false} blending={AdditiveBlending} />
    </instancedMesh>
  );
}

function MovingPackets({ paths, reducedMotion, target, pointerActive }) {
  const refs = useRef([]);
  const packetPaths = paths.filter((_, index) => index % 7 === 0).slice(0, 14);

  useFrame(({ clock }) => {
    if (reducedMotion) return;
    packetPaths.forEach((path, index) => {
      const packet = refs.current[index];
      if (!packet || path.length < 2) return;
      const progress = (clock.elapsedTime * (0.14 + index * 0.012) + index / packetPaths.length) % 1;
      const stepPosition = progress * (path.length - 1);
      const step = Math.floor(stepPosition);
      const mix = stepPosition - step;
      const pointA = path[step];
      const pointB = path[Math.min(step + 1, path.length - 1)];
      const next = new Vector3(...pointA).lerp(new Vector3(...pointB), mix);
      if (pointerActive.current) next.lerp(target.current, 0.3);
      packet.position.copy(next);
      const pulse = 0.85 + (Math.sin(clock.elapsedTime * 5 + index) + 1) * 0.25;
      packet.scale.setScalar(pulse);
    });
  });

  return packetPaths.map((_, index) => (
    <mesh key={`packet-${index}`} ref={(node) => { refs.current[index] = node; }}>
      <sphereGeometry args={[0.014, 5, 5]} />
      <meshBasicMaterial color={index % 2 ? "#22D3EE" : "#FFFFFF"} toneMapped={false} blending={AdditiveBlending} />
    </mesh>
  ));
}

function OrbitRing({ radius, tube, rotation, speed, reducedMotion, color, opacity }) {
  const ringRef = useRef(null);
  useFrame((_, delta) => {
    if (!reducedMotion && ringRef.current) ringRef.current.rotation.y += delta * speed;
  });
  return (
    <group ref={ringRef} rotation={rotation}>
      <mesh>
        <torusGeometry args={[radius, tube, 8, 180]} />
        <meshBasicMaterial color={color} transparent opacity={opacity} depthWrite={false} blending={AdditiveBlending} />
      </mesh>
      <mesh position={[radius, 0, 0]}>
        <sphereGeometry args={[tube * 5, 10, 10]} />
        <meshBasicMaterial color={color} transparent opacity={opacity * 1.25} toneMapped={false} blending={AdditiveBlending} />
      </mesh>
    </group>
  );
}

function GlobeScene({ reducedMotion, compact }) {
  const globeRef = useRef(null);
  const pointerTarget = useRef(new Vector3(0, 0, 1.52));
  const pointerActive = useRef(false);
  const { size } = useThree();
  const isCompact = compact || size.width < 540;
  const data = useMemo(() => createGlobeData(isCompact ? 6200 : 15000), [isCompact]);
  const worldPointMaterial = useMemo(() => new ShaderMaterial({
    transparent: true,
    depthWrite: false,
    toneMapped: false,
    uniforms: {
      uColor: { value: new Color("#3B82F6") },
      uOpacity: { value: isCompact ? 0.8 : 0.86 },
      uSize: { value: isCompact ? 1.4 : 1.7 },
      uHover: { value: 0 },
      uPointer: { value: new Vector3(0, 0, 1.52) },
    },
    vertexShader: `
      uniform float uSize;
      uniform float uHover;
      uniform vec3 uPointer;
      varying float vHoverGlow;
      void main() {
        vec4 viewPosition = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * viewPosition;
        float distanceToPointer = distance(position, uPointer);
        vHoverGlow = uHover * (1.0 - smoothstep(0.12, 0.72, distanceToPointer));
        gl_PointSize = uSize * (1.0 + vHoverGlow * 0.8);
      }
    `,
    fragmentShader: `
      uniform vec3 uColor;
      uniform float uOpacity;
      varying float vHoverGlow;
      void main() {
        float d = length(gl_PointCoord - vec2(0.5));
        float alpha = 1.0 - smoothstep(0.3, 0.5, d);
        vec3 color = uColor * (1.0 + vHoverGlow * 1.2);
        gl_FragColor = vec4(color, alpha * min(1.0, uOpacity + vHoverGlow * 0.12));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
  }), [isCompact]);
  const landPointMaterial = useMemo(() => new ShaderMaterial({
    transparent: true,
    depthWrite: false,
    toneMapped: false,
    blending: AdditiveBlending,
    uniforms: {
      uColor: { value: new Color("#22D3EE") },
      uOpacity: { value: 1 },
      uSize: { value: isCompact ? 2 : 2.4 },
      uHover: { value: 0 },
      uPointer: { value: new Vector3(0, 0, 1.52) },
    },
    vertexShader: `
      uniform float uSize;
      uniform float uHover;
      uniform vec3 uPointer;
      varying float vHoverGlow;
      void main() {
        vec4 viewPosition = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * viewPosition;
        float distanceToPointer = distance(position, uPointer);
        vHoverGlow = uHover * (1.0 - smoothstep(0.08, 0.58, distanceToPointer));
        gl_PointSize = uSize * (1.0 + vHoverGlow * 1.25);
      }
    `,
    fragmentShader: `
      uniform vec3 uColor;
      uniform float uOpacity;
      varying float vHoverGlow;
      void main() {
        float distanceFromCenter = length(gl_PointCoord - vec2(0.5));
        float alpha = 1.0 - smoothstep(0.32, 0.5, distanceFromCenter);
        float centerGlow = 1.0 - smoothstep(0.0, 0.34, distanceFromCenter);
        vec3 color = uColor * (0.9 + centerGlow * 0.55 + vHoverGlow * 1.8);
        gl_FragColor = vec4(color, alpha * uOpacity);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
  }), [isCompact]);
  const hoverGlow = useRef(0);
  const globeSurface = useMemo(() => new Sphere(new Vector3(0, 0, 0), 1.48), []);
  const worldHit = useMemo(() => new Vector3(), []);
  const pulseRef = useRef(0);

  useFrame((state, delta) => {
    if (pointerActive.current && globeRef.current && !reducedMotion) {
      state.raycaster.setFromCamera(state.pointer, state.camera);
      const hit = state.raycaster.ray.intersectSphere(globeSurface, worldHit);
      if (hit) pointerTarget.current.copy(globeRef.current.worldToLocal(worldHit.clone())).setLength(1.52);
    }

    const hoverTarget = pointerActive.current ? 1 : 0;
    hoverGlow.current = reducedMotion
      ? hoverTarget
      : MathUtils.damp(hoverGlow.current, hoverTarget, 5, delta);
    worldPointMaterial.uniforms.uHover.value = hoverGlow.current;
    landPointMaterial.uniforms.uHover.value = hoverGlow.current;
    worldPointMaterial.uniforms.uPointer.value.copy(pointerTarget.current);
    landPointMaterial.uniforms.uPointer.value.copy(pointerTarget.current);

    if (!globeRef.current || reducedMotion) return;
    globeRef.current.rotation.y += delta * 0.075;
    const pointer = state.pointer;
    globeRef.current.rotation.x = MathUtils.damp(globeRef.current.rotation.x, pointer.y * 0.09, 2.5, delta);
    globeRef.current.rotation.z = MathUtils.damp(globeRef.current.rotation.z, -pointer.x * 0.035, 2.5, delta);
  });

  const recordPointer = (event) => {
    event.stopPropagation();
    pointerActive.current = true;
    if (globeRef.current) {
      pointerTarget.current.copy(globeRef.current.worldToLocal(event.point.clone())).setLength(1.52);
    }
  };

  const clearPointer = () => {
    pointerActive.current = false;
  };

  const pulseGlobe = (event) => {
    recordPointer(event);
    pulseRef.current = performance.now() / 1000 + 0.8;
    window.setTimeout(clearPointer, 850);
  };

  return (
    <>
      <ambientLight intensity={0.78} color="#93C5FD" />
      <pointLight position={[3, 2, 4]} intensity={7} distance={8} color="#3B82F6" />
      <pointLight position={[-3, -1, -2]} intensity={4} distance={7} color="#22D3EE" />

      <group>
        <OrbitRing radius={1.78} tube={0.005} rotation={[0.55, 0.1, -0.4]} speed={0.22} reducedMotion={reducedMotion} color="#60A5FA" opacity={0.48} />
        <OrbitRing radius={2.02} tube={0.004} rotation={[-0.6, 0.2, 0.35]} speed={-0.16} reducedMotion={reducedMotion} color="#22D3EE" opacity={0.38} />
        <OrbitRing radius={2.18} tube={0.0035} rotation={[0.2, -0.5, 0.75]} speed={0.09} reducedMotion={reducedMotion} color="#93C5FD" opacity={0.3} />

        <group ref={globeRef} rotation={[0.08, 0, 0.04]}>
          <mesh onPointerMove={recordPointer} onPointerOut={clearPointer} onPointerDown={pulseGlobe}>
            <sphereGeometry args={[1.48, 48, 48]} />
            <meshStandardMaterial color="#0B1830" emissive="#0B1830" emissiveIntensity={1.05} roughness={0.68} metalness={0.1} />
          </mesh>

          <mesh scale={1.055}>
            <sphereGeometry args={[1.48, 40, 40]} />
            <meshBasicMaterial color="#22D3EE" transparent opacity={0.105} side={BackSide} depthWrite={false} />
          </mesh>

          <points geometry={data.surfaceGeometry} material={worldPointMaterial} />
          <points geometry={data.dotGeometry} material={landPointMaterial}>
          </points>

          <lineSegments geometry={data.lineGeometry}>
            <lineBasicMaterial color="#3B82F6" transparent opacity={0.3} depthWrite={false} />
          </lineSegments>

          <NetworkNodes
            positions={data.networkNodes}
            reducedMotion={reducedMotion}
            pulseRef={pulseRef}
            pointerTarget={pointerTarget}
            pointerActive={pointerActive}
          />
          <MovingPackets paths={data.edgePaths} reducedMotion={reducedMotion} target={pointerTarget} pointerActive={pointerActive} />
        </group>
      </group>
    </>
  );
}

function GlobeFallback() {
  return (
    <div className="digital-globe-fallback" role="img" aria-label="Illustration of a connected digital globe">
      <div className="digital-globe-fallback__sphere">
        <span />
        <i />
        <b />
      </div>
    </div>
  );
}

export default function DigitalGlobe() {
  const reducedMotion = useReducedMotion();
  const compact = typeof window !== "undefined" && window.innerWidth < 640;

  return (
    <div className="digital-globe-frame relative aspect-square w-full" aria-label="Interactive A2IT digital globe">
      <Canvas
        dpr={compact ? [1, 1.15] : [1, 1.5]}
        camera={{ position: [0, 0, 5.5], fov: 46 }}
        gl={{ alpha: true, antialias: !compact, powerPreference: "high-performance" }}
        frameloop={reducedMotion ? "demand" : "always"}
        fallback={<GlobeFallback />}
        performance={{ min: 0.55 }}
      >
        <Suspense fallback={null}>
          <GlobeScene reducedMotion={Boolean(reducedMotion)} compact={compact} />
          <AdaptiveDpr pixelated />
        </Suspense>
      </Canvas>

      <div className="digital-globe-label digital-globe-label--web">
        <Code2 aria-hidden="true" />
        <span>Web &amp; software</span>
      </div>
      <div className="digital-globe-label digital-globe-label--commerce">
        <ShoppingBag aria-hidden="true" />
        <span>eCommerce</span>
      </div>
      <div className="digital-globe-label digital-globe-label--solutions">
        <Workflow aria-hidden="true" />
        <span>Digital solutions</span>
      </div>
    </div>
  );
}
