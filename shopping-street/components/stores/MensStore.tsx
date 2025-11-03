"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Text } from "@react-three/drei";
import * as THREE from "three";

function Mannequin({ position, outfit }: { position: [number, number, number]; outfit: "suit" | "casual" | "sport" }) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.1;
    }
  });

  const colors = {
    suit: { body: "#1e293b", accent: "#f59e0b" },
    casual: { body: "#374151", accent: "#fbbf24" },
    sport: { body: "#1f2937", accent: "#fb923c" },
  };

  return (
    <group ref={groupRef} position={position}>
      {/* Head */}
      <mesh position={[0, 1.7, 0]}>
        <sphereGeometry args={[0.15, 16, 16]} />
        <meshStandardMaterial color="#d4a574" />
      </mesh>

      {/* Body */}
      <mesh position={[0, 1.2, 0]}>
        <cylinderGeometry args={[0.2, 0.25, 0.8, 16]} />
        <meshStandardMaterial color={colors[outfit].body} roughness={0.6} />
      </mesh>

      {/* Arms */}
      <mesh position={[-0.3, 1.2, 0]} rotation={[0, 0, 0.3]}>
        <cylinderGeometry args={[0.06, 0.06, 0.7, 8]} />
        <meshStandardMaterial color={colors[outfit].body} />
      </mesh>
      <mesh position={[0.3, 1.2, 0]} rotation={[0, 0, -0.3]}>
        <cylinderGeometry args={[0.06, 0.06, 0.7, 8]} />
        <meshStandardMaterial color={colors[outfit].body} />
      </mesh>

      {/* Legs */}
      <mesh position={[-0.12, 0.4, 0]}>
        <cylinderGeometry args={[0.08, 0.08, 0.8, 8]} />
        <meshStandardMaterial color="#1e293b" />
      </mesh>
      <mesh position={[0.12, 0.4, 0]}>
        <cylinderGeometry args={[0.08, 0.08, 0.8, 8]} />
        <meshStandardMaterial color="#1e293b" />
      </mesh>

      {/* Accent (tie/stripe) */}
      <mesh position={[0, 1.2, 0.21]}>
        <boxGeometry args={[0.05, 0.4, 0.02]} />
        <meshStandardMaterial
          color={colors[outfit].accent}
          emissive={colors[outfit].accent}
          emissiveIntensity={0.3}
        />
      </mesh>

      {/* Platform */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[0.4, 0.4, 0.05, 32]} />
        <meshStandardMaterial color="#78350f" metalness={0.5} roughness={0.5} />
      </mesh>

      <pointLight position={[0, 2, 0.5]} intensity={0.8} distance={3} color={colors[outfit].accent} />
    </group>
  );
}

function ClothingRack({ position, items = 5 }: { position: [number, number, number]; items?: number }) {
  return (
    <group position={position}>
      {/* Rack Structure */}
      <mesh position={[0, 1, 0]}>
        <cylinderGeometry args={[0.02, 0.02, 2, 8]} />
        <meshStandardMaterial color="#78350f" metalness={0.6} />
      </mesh>
      <mesh position={[0, 2, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.02, 0.02, 1.5, 8]} />
        <meshStandardMaterial color="#78350f" metalness={0.6} />
      </mesh>

      {/* Hanging Clothes */}
      {Array.from({ length: items }).map((_, i) => {
        const x = -0.6 + (i * 1.2) / items;
        const colors = ["#1e293b", "#374151", "#1f2937", "#292524", "#0f172a"];
        return (
          <mesh key={i} position={[x, 1.7, 0]}>
            <boxGeometry args={[0.15, 0.4, 0.05]} />
            <meshStandardMaterial color={colors[i % colors.length]} roughness={0.7} />
          </mesh>
        );
      })}
    </group>
  );
}

function ShoeDisplay({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      {/* Shelf */}
      <mesh position={[0, 0.5, 0]}>
        <boxGeometry args={[1.5, 0.05, 0.4]} />
        <meshStandardMaterial color="#78350f" metalness={0.4} roughness={0.6} />
      </mesh>

      {/* Shoes */}
      {[-0.5, 0, 0.5].map((x, i) => (
        <group key={i} position={[x, 0.6, 0]}>
          <mesh position={[0, 0, 0.05]} rotation={[-Math.PI / 12, 0, 0]}>
            <boxGeometry args={[0.15, 0.08, 0.25]} />
            <meshStandardMaterial color="#0f172a" metalness={0.7} roughness={0.3} />
          </mesh>
          <mesh position={[0, 0.04, -0.05]}>
            <boxGeometry args={[0.15, 0.02, 0.1]} />
            <meshStandardMaterial color="#fbbf24" />
          </mesh>
        </group>
      ))}
    </group>
  );
}

export default function MensStore() {
  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[0, 6, 0]} intensity={1.2} color="#f59e0b" distance={15} />
      <spotLight
        position={[0, 8, -5]}
        angle={0.5}
        penumbra={0.5}
        intensity={1.5}
        castShadow
        color="#fbbf24"
      />

      {/* Floor - Wood */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[20, 20]} />
        <meshStandardMaterial color="#451a03" roughness={0.8} metalness={0.1} />
      </mesh>

      {/* Floor Pattern */}
      {Array.from({ length: 10 }).map((_, i) => (
        <mesh key={i} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, -8 + i * 2]}>
          <planeGeometry args={[20, 0.1]} />
          <meshStandardMaterial color="#78350f" />
        </mesh>
      ))}

      {/* Walls */}
      <mesh position={[0, 5, -10]}>
        <planeGeometry args={[20, 10]} />
        <meshStandardMaterial color="#292524" />
      </mesh>
      <mesh position={[-10, 5, 0]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[20, 10]} />
        <meshStandardMaterial color="#292524" />
      </mesh>
      <mesh position={[10, 5, 0]} rotation={[0, -Math.PI / 2, 0]}>
        <planeGeometry args={[20, 10]} />
        <meshStandardMaterial color="#292524" />
      </mesh>

      {/* Ceiling */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 10, 0]}>
        <planeGeometry args={[20, 20]} />
        <meshStandardMaterial color="#1c1917" />
      </mesh>

      {/* Store Sign */}
      <Text
        position={[0, 8, -9.9]}
        fontSize={0.8}
        color="#f59e0b"
        anchorX="center"
        anchorY="middle"
      >
        MEN&apos;S COLLECTION
      </Text>

      {/* Mannequins */}
      <Mannequin position={[-4, 0, -6]} outfit="suit" />
      <Mannequin position={[0, 0, -6]} outfit="casual" />
      <Mannequin position={[4, 0, -6]} outfit="sport" />

      {/* Clothing Racks */}
      <ClothingRack position={[-6, 0, -2]} items={6} />
      <ClothingRack position={[-6, 0, 2]} items={5} />
      <ClothingRack position={[6, 0, -2]} items={6} />
      <ClothingRack position={[6, 0, 2]} items={5} />

      {/* Shoe Displays */}
      <ShoeDisplay position={[-3, 0, 3]} />
      <ShoeDisplay position={[3, 0, 3]} />

      {/* Accent Lighting */}
      <pointLight position={[-4, 3, -6]} intensity={1.2} distance={4} color="#f59e0b" />
      <pointLight position={[0, 3, -6]} intensity={1.2} distance={4} color="#fbbf24" />
      <pointLight position={[4, 3, -6]} intensity={1.2} distance={4} color="#f59e0b" />

      {/* Wall Accent Strips */}
      <mesh position={[0, 6, -9.9]}>
        <boxGeometry args={[15, 0.1, 0.1]} />
        <meshStandardMaterial
          color="#f59e0b"
          emissive="#f59e0b"
          emissiveIntensity={0.5}
        />
      </mesh>
      <mesh position={[0, 4, -9.9]}>
        <boxGeometry args={[15, 0.1, 0.1]} />
        <meshStandardMaterial
          color="#fbbf24"
          emissive="#fbbf24"
          emissiveIntensity={0.5}
        />
      </mesh>
    </>
  );
}
