import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, Sparkles, Stars } from "@react-three/drei";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

const VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  varying vec3 vNormal;
  varying vec3 vViewDir;
  varying vec3 vLocal;
  varying float vWave;

  float ripple(vec3 p) {
    return sin(p.x * 2.1 + uTime * 0.9) * sin(p.y * 2.6 - uTime * 0.7) * sin(p.z * 2.3 + uTime * 0.5);
  }

  void main() {
    vLocal = position;
    float wave = ripple(position * 1.35 + vec3(0.0, uTime * 0.12, 0.0));
    vWave = wave;
    vec3 displaced = position + normal * wave * 0.12;
    vec4 worldPos = modelMatrix * vec4(displaced, 1.0);
    vNormal = normalize(mat3(modelMatrix) * normal);
    vViewDir = normalize(cameraPosition - worldPos.xyz);
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  varying vec3 vNormal;
  varying vec3 vViewDir;
  varying vec3 vLocal;
  varying float vWave;

  void main() {
    vec3 n = normalize(vNormal);
    vec3 v = normalize(vViewDir);
    float fresnel = pow(1.0 - clamp(dot(n, v), 0.0, 1.0), 2.1);

    vec3 cyan = vec3(0.133, 0.827, 0.933);
    vec3 violet = vec3(0.659, 0.333, 0.969);
    vec3 pink = vec3(0.957, 0.447, 0.714);

    float flow = smoothstep(-1.3, 1.3, vLocal.y + sin(uTime * 0.35 + vLocal.x * 1.2) * 0.35);
    vec3 base = mix(cyan, violet, flow);
    base = mix(base, pink, clamp(fresnel * 0.9 + vWave * 0.08, 0.0, 1.0));

    float bands = smoothstep(0.9, 0.99, abs(sin(vLocal.y * 13.0 + uTime * 0.5)));
    float energy = 0.28 + fresnel * 1.85 + bands * 0.14;
    vec3 color = base * energy;

    float alpha = clamp(0.16 + fresnel * 0.82 + bands * 0.06 + abs(vWave) * 0.05, 0.0, 0.96);
    gl_FragColor = vec4(color, alpha);
  }
`;

const GLOW_VERTEX = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const GLOW_FRAGMENT = /* glsl */ `
  uniform float uTime;
  varying vec2 vUv;
  void main() {
    vec2 p = vUv - 0.5;
    float d = length(p) * 2.0;
    float pulse = 0.86 + 0.14 * sin(uTime * 0.7);
    float glow = pow(smoothstep(1.0, 0.0, d), 2.6) * pulse;
    vec3 cyan = vec3(0.133, 0.827, 0.933);
    vec3 violet = vec3(0.659, 0.333, 0.969);
    vec3 col = mix(cyan, violet, smoothstep(-0.2, 0.35, p.x + p.y * 0.5));
    gl_FragColor = vec4(col * glow * 0.5, glow * 0.5);
  }
`;

const GLOW_CYAN = new THREE.Color(0.3, 1.9, 2.6);
const GLOW_VIOLET = new THREE.Color(1.8, 0.8, 2.9);
const GLOW_PINK = new THREE.Color(2.9, 1.1, 2.1);

function CameraRig() {
  const { camera, size } = useThree();
  const aspect = size.width / Math.max(size.height, 1);
  const targetZ = aspect >= 1.05 ? 7.7 : Math.min(18, 8.6 / Math.max(aspect, 0.42));

  useEffect(() => {
    camera.position.z = targetZ;
    camera.lookAt(0, 0, 0);
  }, [camera, targetZ]);

  useFrame((state) => {
    camera.position.z = targetZ + Math.sin(state.clock.elapsedTime * 0.35) * 0.1;
  });

  return null;
}

function Glow() {
  const uniforms = useMemo(() => ({ uTime: { value: 0 } }), []);

  useFrame((state) => {
    uniforms.uTime.value = state.clock.elapsedTime;
  });

  return (
    <mesh position={[0, 0, -1.8]} scale={[8.5, 8.5, 1]}>
      <planeGeometry args={[1, 1]} />
      <shaderMaterial
        vertexShader={GLOW_VERTEX}
        fragmentShader={GLOW_FRAGMENT}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        toneMapped={false}
      />
    </mesh>
  );
}

function Core() {
  const group = useRef<THREE.Group>(null);
  const core = useRef<THREE.Mesh>(null);
  const inner = useRef<THREE.Mesh>(null);
  const shell = useRef<THREE.Mesh>(null);
  const ringA = useRef<THREE.Mesh>(null);
  const ringB = useRef<THREE.Mesh>(null);
  const satellites = useRef<THREE.Group>(null);
  const pointer = useRef({ x: 0, y: 0 });

  const uniforms = useMemo(() => ({ uTime: { value: 0 } }), []);

  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = -((event.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const dt = Math.min(delta, 0.05);
    uniforms.uTime.value = t;

    const g = group.current;
    if (g) {
      g.rotation.y = THREE.MathUtils.damp(g.rotation.y, t * 0.08 + pointer.current.x * 0.38, 2.4, dt);
      g.rotation.x = THREE.MathUtils.damp(g.rotation.x, -pointer.current.y * 0.24 + Math.sin(t * 0.23) * 0.06, 2.4, dt);
    }
    if (core.current) {
      core.current.rotation.y = t * 0.16;
      core.current.rotation.z = t * 0.05;
    }
    if (inner.current) {
      inner.current.rotation.y = -t * 0.32;
      inner.current.rotation.x = t * 0.18;
    }
    if (shell.current) {
      shell.current.rotation.y = -t * 0.09;
      shell.current.rotation.x = t * 0.06;
    }
    if (ringA.current) ringA.current.rotation.z = t * 0.22;
    if (ringB.current) ringB.current.rotation.z = -t * 0.16;
    if (satellites.current) satellites.current.rotation.y = t * 0.42;
  });

  return (
    <group ref={group} scale={0.92}>
      <mesh ref={core}>
        <icosahedronGeometry args={[1.42, 32]} />
        <shaderMaterial
          vertexShader={VERTEX_SHADER}
          fragmentShader={FRAGMENT_SHADER}
          uniforms={uniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
        />
      </mesh>

      <mesh ref={inner}>
        <icosahedronGeometry args={[0.98, 1]} />
        <meshBasicMaterial
          color="#c084fc"
          wireframe
          transparent
          opacity={0.48}
          toneMapped={false}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      <mesh ref={shell}>
        <icosahedronGeometry args={[2.05, 1]} />
        <meshBasicMaterial
          color="#22d3ee"
          wireframe
          transparent
          opacity={0.15}
          toneMapped={false}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      <mesh ref={ringA} rotation={[Math.PI / 2.35, 0.25, 0]}>
        <torusGeometry args={[2.42, 0.008, 8, 220]} />
        <meshBasicMaterial
          color="#67e8f9"
          transparent
          opacity={0.5}
          toneMapped={false}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      <mesh ref={ringB} rotation={[Math.PI / 1.75, -0.5, 0.4]}>
        <torusGeometry args={[2.78, 0.006, 8, 220]} />
        <meshBasicMaterial
          color="#c084fc"
          transparent
          opacity={0.36}
          toneMapped={false}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      <group ref={satellites}>
        <mesh position={[2.42, 0, 0]}>
          <sphereGeometry args={[0.05, 16, 16]} />
          <meshBasicMaterial color={GLOW_CYAN} toneMapped={false} />
        </mesh>
        <mesh position={[-2.4, 0.3, 1.4]}>
          <sphereGeometry args={[0.04, 16, 16]} />
          <meshBasicMaterial color={GLOW_PINK} toneMapped={false} />
        </mesh>
        <mesh position={[0, -0.2, 2.78]}>
          <sphereGeometry args={[0.035, 16, 16]} />
          <meshBasicMaterial color={GLOW_VIOLET} toneMapped={false} />
        </mesh>
      </group>

      <Sparkles count={70} scale={[7.5, 5, 4]} size={2.2} speed={0.22} opacity={0.5} color="#67e8f9" />
      <Sparkles count={40} scale={[8, 5.5, 5]} size={3} speed={0.18} opacity={0.38} color="#c084fc" />
    </group>
  );
}

function Shards() {
  return (
    <>
      <Float speed={1.4} rotationIntensity={0.9} floatIntensity={1.6}>
        <mesh position={[-2.9, 1.7, -1.2]} rotation={[0.5, 0.3, 0.2]}>
          <octahedronGeometry args={[0.34, 0]} />
          <meshBasicMaterial color="#22d3ee" wireframe transparent opacity={0.42} toneMapped={false} />
        </mesh>
      </Float>
      <Float speed={1.1} rotationIntensity={0.7} floatIntensity={1.4}>
        <mesh position={[2.9, -1.6, -0.8]} rotation={[0.2, 0.8, 0.5]}>
          <tetrahedronGeometry args={[0.42, 0]} />
          <meshBasicMaterial color="#f472b6" wireframe transparent opacity={0.36} toneMapped={false} />
        </mesh>
      </Float>
      <Float speed={1.7} rotationIntensity={1} floatIntensity={1.8}>
        <mesh position={[2.5, 2, -2]}>
          <icosahedronGeometry args={[0.28, 0]} />
          <meshBasicMaterial color="#c084fc" wireframe transparent opacity={0.4} toneMapped={false} />
        </mesh>
      </Float>
    </>
  );
}

export default function HeroScene() {
  return (
    <Canvas
      dpr={[1, 1.6]}
      camera={{ position: [0, 0, 7.8], fov: 40, near: 0.1, far: 140 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
    >
      <CameraRig />
      <Glow />
      <Core />
      <Shards />
      <Stars radius={70} depth={45} count={900} factor={3.2} saturation={0} fade speed={0.5} />
    </Canvas>
  );
}
