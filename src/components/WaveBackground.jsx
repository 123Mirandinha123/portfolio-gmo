import React, { useRef, useMemo, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { EffectComposer, Bloom } from '@react-three/postprocessing';

// --- LIGAMENTO POR PONTO---
const PlexusLayer = () => {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let frame;
    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    window.addEventListener("resize", resize); resize();
    const nodes = Array.from({ length: 60 }, () => ({
      x: Math.random() * canvas.width, y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.4, vy: (Math.random() - 0.5) * 0.4,
    }));
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.strokeStyle = "rgba(255, 30, 30, 0.15)";
      ctx.fillStyle = "rgba(255, 0, 0, 0.3)";
      nodes.forEach(n => {
        n.x += n.vx; n.y += n.vy;
        if (n.x < 0 || n.x > canvas.width) n.vx *= -1;
        if (n.y < 0 || n.y > canvas.height) n.vy *= -1;
        ctx.beginPath(); ctx.arc(n.x, n.y, 1.2, 0, Math.PI * 2); ctx.fill();
      });
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const d = Math.hypot(nodes[i].x - nodes[j].x, nodes[i].y - nodes[j].y);
          if (d < 180) {
            ctx.beginPath(); ctx.globalAlpha = 1 - d / 180;
            ctx.moveTo(nodes[i].x, nodes[i].y); ctx.lineTo(nodes[j].x, nodes[j].y); ctx.stroke();
          }
        }
      }
      frame = requestAnimationFrame(draw);
    };
    draw(); return () => { window.removeEventListener("resize", resize); cancelAnimationFrame(frame); };
  }, []);
  return <canvas ref={canvasRef} className="absolute inset-0 z-20 pointer-events-none" />;
};

// --- NEBULA WAVE ---
const NebulaWave = ({ color, curve, size, opacity = 0.8 }) => {
  const material = useMemo(() => new THREE.ShaderMaterial({
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    uniforms: {
      uTime: { value: 0 },
      uColor: { value: new THREE.Color(color) },
      uOpacity: { value: opacity }
    },
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      varying vec2 vUv;
      uniform vec3 uColor;
      uniform float uOpacity;
      void main() {
        float dist = distance(vUv, vec2(vUv.x, 0.5));
        float mask = smoothstep(0.5, 0.0, dist);
        
        // Reduzi o POW para 1.5 para a onda ficar mais "cheia" e sólida
        float strength = pow(mask, 1.5);
        
        float edgeFade = smoothstep(0.0, 0.1, vUv.x) * smoothstep(1.0, 0.9, vUv.x);
        
        // Multipliquei a cor por 1.5 para brilhar mais forte
        gl_FragColor = vec4(uColor * 1.5, strength * uOpacity * edgeFade);
      }
    `
  }), [color, opacity]);

  useFrame((state) => {
    material.uniforms.uTime.value = state.clock.getElapsedTime();
  });

  return (
    <mesh>
      <tubeGeometry args={[curve, 120, size, 12, false]} />
      <primitive object={material} />
    </mesh>
  );
};

const VolumetricScene = () => {
  const curves = useMemo(() => {
    const left = new THREE.CatmullRomCurve3([
      new THREE.Vector3(5, -1.0, -0.5), new THREE.Vector3(2, 0.8, 0.2),
      new THREE.Vector3(-1, -1.5, 0.5), new THREE.Vector3(-5, 0.8, -0.5),
    ]);
    const center = new THREE.CatmullRomCurve3([
      new THREE.Vector3(4.5, -0.9, 0), new THREE.Vector3(2, 1.2, 0.4),
      new THREE.Vector3(-1.5, -1.3, 0.4), new THREE.Vector3(-4.5, 1.2, 0),
    ]);
    const right = new THREE.CatmullRomCurve3([
      new THREE.Vector3(4, -0.7, 0.5), new THREE.Vector3(1.6, 1.3, 0.8),
      new THREE.Vector3(-2, -1.0, 0.8), new THREE.Vector3(-5, 1.1, 0.5),
    ]);
    return { left, center, right };
  }, []);

  return (
    <group rotation={[0.1, 0, 0]}>
      {/* Opacidades aumentadas para maior visibilidade */}
      <NebulaWave curve={curves.left} color="#ff0022" size={0.18} opacity={0.6} />
      <NebulaWave curve={curves.center} color="#ff0000" size={0.25} opacity={0.8} />
      <NebulaWave curve={curves.right} color="#ff4400" size={0.35} opacity={0.7} />
    </group>
  );
};

export const WaveBackground = () => {
  return (
    <div className="fixed inset-0 -z-10 w-full h-full bg-[#050000] overflow-hidden">
      <PlexusLayer />
      <div className="absolute inset-0 z-10">
        <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
          <VolumetricScene />
          <EffectComposer>
            <Bloom 
              intensity={1.2} 
              luminanceThreshold={0.1} 
              mipmapBlur 
            />
          </EffectComposer>
        </Canvas>
      </div>
    </div>
  );
};