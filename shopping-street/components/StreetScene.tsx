"use client";

import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Text } from "@react-three/drei";
import * as THREE from "three";

interface StreetSceneProps {
  setCurrentView: (view: "street" | "electronics" | "mens" | "womens") => void;
}

function Store({
  position,
  color,
  accentColor,
  label,
  onClick,
}: {
  position: [number, number, number];
  color: string;
  accentColor: string;
  label: string;
  onClick: () => void;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);
  const glowRef = useRef<THREE.PointLight>(null);

  useFrame((state) => {
    if (glowRef.current) {
      glowRef.current.intensity = hovered ? 3 + Math.sin(state.clock.elapsedTime * 3) * 0.5 : 2;
    }
  });

  return (
    <group position={position}>
      {/* Building Base */}
      <mesh
        ref={meshRef}
        position={[0, 2.5, 0]}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        onClick={onClick}
        castShadow
      >
        <boxGeometry args={[3, 5, 2]} />
        <meshStandardMaterial
          color={color}
          metalness={0.3}
          roughness={0.7}
          emissive={hovered ? accentColor : "#000000"}
          emissiveIntensity={hovered ? 0.3 : 0}
        />
      </mesh>

      {/* Roof */}
      <mesh position={[0, 5.2, 0]} castShadow>
        <boxGeometry args={[3.2, 0.4, 2.2]} />
        <meshStandardMaterial color="#1a1a1a" metalness={0.8} roughness={0.2} />
      </mesh>

      {/* Door */}
      <mesh position={[0, 1.2, 1.01]}>
        <boxGeometry args={[1, 2.4, 0.1]} />
        <meshStandardMaterial color="#0a0a0a" metalness={0.5} roughness={0.5} />
      </mesh>

      {/* Door Frame Glow */}
      <mesh position={[0, 1.2, 1.05]}>
        <boxGeometry args={[1.1, 2.5, 0.05]} />
        <meshStandardMaterial
          color={accentColor}
          emissive={accentColor}
          emissiveIntensity={hovered ? 1 : 0.5}
          transparent
          opacity={0.6}
        />
      </mesh>

      {/* Windows */}
      <mesh position={[-0.8, 3.5, 1.01]}>
        <boxGeometry args={[0.6, 0.8, 0.05]} />
        <meshStandardMaterial
          color={accentColor}
          emissive={accentColor}
          emissiveIntensity={0.8}
          transparent
          opacity={0.7}
        />
      </mesh>
      <mesh position={[0.8, 3.5, 1.01]}>
        <boxGeometry args={[0.6, 0.8, 0.05]} />
        <meshStandardMaterial
          color={accentColor}
          emissive={accentColor}
          emissiveIntensity={0.8}
          transparent
          opacity={0.7}
        />
      </mesh>

      {/* Store Sign */}
      <mesh position={[0, 5.8, 0.5]} rotation={[0, 0, 0]}>
        <boxGeometry args={[2.5, 0.6, 0.1]} />
        <meshStandardMaterial
          color="#000000"
          emissive={accentColor}
          emissiveIntensity={0.5}
        />
      </mesh>

      {/* Text Label */}
      <Text
        position={[0, 5.8, 0.56]}
        fontSize={0.25}
        color="white"
        anchorX="center"
        anchorY="middle"
        font="/fonts/inter-bold.woff"
      >
        {label}
      </Text>

      {/* Portal Glow Light */}
      <pointLight
        ref={glowRef}
        position={[0, 1.5, 1.5]}
        color={accentColor}
        intensity={2}
        distance={5}
      />

      {/* Hover Indicator */}
      {hovered && (
        <Text
          position={[0, 0.3, 1.5]}
          fontSize={0.2}
          color="white"
          anchorX="center"
          anchorY="middle"
        >
          ENTER
        </Text>
      )}
    </group>
  );
}

export default function StreetScene({ setCurrentView }: StreetSceneProps) {
  return (
    <>
      {/* Ambient Lighting */}
      <ambientLight intensity={0.3} />
      
      {/* Main Street Light */}
      <directionalLight
        position={[10, 20, 10]}
        intensity={1}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-far={50}
        shadow-camera-left={-20}
        shadow-camera-right={20}
        shadow-camera-top={20}
        shadow-camera-bottom={-20}
      />

      {/* Atmospheric Fog Light */}
      <pointLight position={[0, 5, 5]} intensity={0.5} color="#4a5568" distance={30} />

      {/* Street Ground */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[50, 50]} />
        <meshStandardMaterial color="#1a1a1a" roughness={0.8} metalness={0.2} />
      </mesh>

      {/* Street Lines */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 5]}>
        <planeGeometry args={[0.2, 30]} />
        <meshStandardMaterial color="#ffcc00" emissive="#ffcc00" emissiveIntensity={0.3} />
      </mesh>

      {/* Sidewalk */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.05, -3]} receiveShadow>
        <planeGeometry args={[20, 3]} />
        <meshStandardMaterial color="#2d3748" roughness={0.9} />
      </mesh>

      {/* Electronics Store - Left */}
      <Store
        position={[-6, 0, -4]}
        color="#1e293b"
        accentColor="#06b6d4"
        label="ELECTRONICS"
        onClick={() => setCurrentView("electronics")}
      />

      {/* Men's Store - Center */}
      <Store
        position={[0, 0, -4]}
        color="#292524"
        accentColor="#f59e0b"
        label="MEN'S"
        onClick={() => setCurrentView("mens")}
      />

      {/* Women's Store - Right */}
      <Store
        position={[6, 0, -4]}
        color="#1e1b4b"
        accentColor="#ec4899"
        label="WOMEN'S"
        onClick={() => setCurrentView("womens")}
      />

      {/* Street Lamps */}
      {[-8, -4, 0, 4, 8].map((x, i) => (
        <group key={i} position={[x, 0, 2]}>
          <mesh position={[0, 2.5, 0]}>
            <cylinderGeometry args={[0.05, 0.05, 5]} />
            <meshStandardMaterial color="#0a0a0a" metalness={0.8} />
          </mesh>
          <mesh position={[0, 5.2, 0]}>
            <sphereGeometry args={[0.2]} />
            <meshStandardMaterial
              color="#fbbf24"
              emissive="#fbbf24"
              emissiveIntensity={1}
            />
          </mesh>
          <pointLight position={[0, 5, 0]} intensity={1} distance={8} color="#fbbf24" />
        </group>
      ))}

      {/* Background Buildings */}
      {[-12, -9, 9, 12].map((x, i) => (
        <mesh key={i} position={[x, 4, -10]} castShadow>
          <boxGeometry args={[2, 8, 2]} />
          <meshStandardMaterial color="#0f172a" roughness={0.8} />
        </mesh>
      ))}
    </>
  );
}
