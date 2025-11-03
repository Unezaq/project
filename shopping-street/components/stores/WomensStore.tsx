"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Text } from "@react-three/drei";
import * as THREE from "three";

function Mannequin({ position, outfit }: { position: [number, number, number]; outfit: "dress" | "elegant" | "casual" }) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.15;
    }
  });

  const colors = {
    dress: { body: "#ec4899", accent: "#f9a8d4" },
    elegant: { body: "#be185d", accent: "#fbcfe8" },
    casual: { body: "#db2777", accent: "#fce7f3" },
  };

  return (
    <group ref={groupRef} position={position}>
      {/* Head */}
      <mesh position={[0, 1.7, 0]}>
        <sphereGeometry args={[0.15, 16, 16]} />
        <meshStandardMaterial color="#f5d0c5" />
      </mesh>

      {/* Body - Dress Shape */}
      <mesh position={[0, 1.1, 0]}>
        <cylinderGeometry args={[0.15, 0.35, 0.9, 16]} />
        <meshStandardMaterial
          color={colors[outfit].body}
          roughness={0.4}
          metalness={0.1}
        />
      </mesh>

      {/* Arms */}
      <mesh position={[-0.25, 1.3, 0]} rotation={[0, 0, 0.4]}>
        <cylinderGeometry args={[0.05, 0.05, 0.6, 8]} />
        <meshStandardMaterial color={colors[outfit].body} />
      </mesh>
      <mesh position={[0.25, 1.3, 0]} rotation={[0, 0, -0.4]}>
        <cylinderGeometry args={[0.05, 0.05, 0.6, 8]} />
        <meshStandardMaterial color={colors[outfit].body} />
      </mesh>

      {/* Skirt Detail */}
      <mesh position={[0, 0.65, 0]}>
        <cylinderGeometry args={[0.35, 0.4, 0.05, 32]} />
        <meshStandardMaterial
          color={colors[outfit].accent}
          emissive={colors[outfit].accent}
          emissiveIntensity={0.2}
        />
      </mesh>

      {/* Legs */}
      <mesh position={[-0.1, 0.3, 0]}>
        <cylinderGeometry args={[0.06, 0.06, 0.6, 8]} />
        <meshStandardMaterial color="#f5d0c5" />
      </mesh>
      <mesh position={[0.1, 0.3, 0]}>
        <cylinderGeometry args={[0.06, 0.06, 0.6, 8]} />
        <meshStandardMaterial color="#f5d0c5" />
      </mesh>

      {/* Platform */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[0.4, 0.4, 0.05, 32]} />
        <meshStandardMaterial
          color="#fce7f3"
          metalness={0.6}
          roughness={0.3}
        />
      </mesh>

      <pointLight position={[0, 2, 0.5]} intensity={1} distance={3} color={colors[outfit].body} />
    </group>
  );
}

function ClothingRack({ position, items = 5 }: { position: [number, number, number]; items?: number }) {
  return (
    <group position={position}>
      {/* Rack Structure */}
      <mesh position={[0, 1, 0]}>
        <cylinderGeometry args={[0.02, 0.02, 2, 8]} />
        <meshStandardMaterial color="#fce7f3" metalness={0.7} />
      </mesh>
      <mesh position={[0, 2, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.02, 0.02, 1.5, 8]} />
        <meshStandardMaterial color="#fce7f3" metalness={0.7} />
      </mesh>

      {/* Hanging Clothes */}
      {Array.from({ length: items }).map((_, i) => {
        const x = -0.6 + (i * 1.2) / items;
        const colors = ["#ec4899", "#db2777", "#be185d", "#f472b6", "#f9a8d4"];
        return (
          <mesh key={i} position={[x, 1.7, 0]}>
            <boxGeometry args={[0.15, 0.4, 0.05]} />
            <meshStandardMaterial
              color={colors[i % colors.length]}
              roughness={0.5}
              metalness={0.2}
            />
          </mesh>
        );
      })}
    </group>
  );
}

function AccessoryDisplay({ position, type }: { position: [number, number, number]; type: "bags" | "jewelry" }) {
  return (
    <group position={position}>
      {/* Display Case */}
      <mesh position={[0, 0.5, 0]}>
        <boxGeometry args={[1.2, 1, 0.6]} />
        <meshStandardMaterial
          color="#fce7f3"
          transparent
          opacity={0.3}
          metalness={0.9}
          roughness={0.1}
        />
      </mesh>

      {/* Base */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[1.3, 0.05, 0.7]} />
        <meshStandardMaterial color="#ec4899" metalness={0.6} roughness={0.4} />
      </mesh>

      {type === "bags" && (
        <>
          {[-0.3, 0.3].map((x, i) => (
            <group key={i} position={[x, 0.5, 0]}>
              <mesh position={[0, 0.1, 0]}>
                <boxGeometry args={[0.25, 0.3, 0.15]} />
                <meshStandardMaterial color="#be185d" metalness={0.3} roughness={0.6} />
              </mesh>
              <mesh position={[0, 0.3, 0]} rotation={[0, 0, Math.PI / 2]}>
                <torusGeometry args={[0.08, 0.015, 8, 16, Math.PI]} />
                <meshStandardMaterial color="#f9a8d4" metalness={0.7} />
              </mesh>
            </group>
          ))}
        </>
      )}

      {type === "jewelry" && (
        <>
          <mesh position={[-0.3, 0.5, 0]}>
            <torusGeometry args={[0.08, 0.02, 16, 32]} />
            <meshStandardMaterial
              color="#fbbf24"
              metalness={1}
              roughness={0.1}
              emissive="#fbbf24"
              emissiveIntensity={0.3}
            />
          </mesh>
          <mesh position={[0, 0.5, 0]}>
            <torusGeometry args={[0.06, 0.015, 16, 32]} />
            <meshStandardMaterial
              color="#fbbf24"
              metalness={1}
              roughness={0.1}
              emissive="#fbbf24"
              emissiveIntensity={0.3}
            />
          </mesh>
          <mesh position={[0.3, 0.5, 0]}>
            <sphereGeometry args={[0.05, 16, 16]} />
            <meshStandardMaterial
              color="#f9a8d4"
              metalness={0.8}
              roughness={0.2}
            />
          </mesh>
        </>
      )}
    </group>
  );
}

function Mirror({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh>
        <boxGeometry args={[1.5, 2.5, 0.1]} />
        <meshStandardMaterial
          color="#fce7f3"
          metalness={1}
          roughness={0}
        />
      </mesh>
      <mesh position={[0, 0, -0.06]}>
        <boxGeometry args={[1.6, 2.6, 0.05]} />
        <meshStandardMaterial color="#ec4899" metalness={0.8} roughness={0.2} />
      </mesh>
    </group>
  );
}

export default function WomensStore() {
  return (
    <>
      <ambientLight intensity={0.6} />
      <pointLight position={[0, 6, 0]} intensity={1.5} color="#ec4899" distance={15} />
      <spotLight
        position={[0, 8, -5]}
        angle={0.5}
        penumbra={0.6}
        intensity={1.8}
        castShadow
        color="#f9a8d4"
      />

      {/* Floor - Marble Effect */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[20, 20]} />
        <meshStandardMaterial color="#fce7f3" roughness={0.2} metalness={0.8} />
      </mesh>

      {/* Floor Pattern */}
      {Array.from({ length: 5 }).map((_, i) =>
        Array.from({ length: 5 }).map((_, j) => (
          <mesh
            key={`${i}-${j}`}
            rotation={[-Math.PI / 2, 0, 0]}
            position={[-8 + i * 4, 0.01, -8 + j * 4]}
          >
            <planeGeometry args={[3.8, 3.8]} />
            <meshStandardMaterial
              color={(i + j) % 2 === 0 ? "#fbcfe8" : "#fce7f3"}
              roughness={0.3}
              metalness={0.6}
            />
          </mesh>
        ))
      )}

      {/* Walls */}
      <mesh position={[0, 5, -10]}>
        <planeGeometry args={[20, 10]} />
        <meshStandardMaterial color="#1e1b4b" />
      </mesh>
      <mesh position={[-10, 5, 0]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[20, 10]} />
        <meshStandardMaterial color="#1e1b4b" />
      </mesh>
      <mesh position={[10, 5, 0]} rotation={[0, -Math.PI / 2, 0]}>
        <planeGeometry args={[20, 10]} />
        <meshStandardMaterial color="#1e1b4b" />
      </mesh>

      {/* Ceiling */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 10, 0]}>
        <planeGeometry args={[20, 20]} />
        <meshStandardMaterial color="#0f0a1e" />
      </mesh>

      {/* Store Sign */}
      <Text
        position={[0, 8, -9.9]}
        fontSize={0.8}
        color="#ec4899"
        anchorX="center"
        anchorY="middle"
      >
        WOMEN&apos;S BOUTIQUE
      </Text>

      {/* Mannequins */}
      <Mannequin position={[-4, 0, -6]} outfit="dress" />
      <Mannequin position={[0, 0, -6]} outfit="elegant" />
      <Mannequin position={[4, 0, -6]} outfit="casual" />

      {/* Clothing Racks */}
      <ClothingRack position={[-6, 0, -2]} items={6} />
      <ClothingRack position={[-6, 0, 2]} items={5} />
      <ClothingRack position={[6, 0, -2]} items={6} />
      <ClothingRack position={[6, 0, 2]} items={5} />

      {/* Accessory Displays */}
      <AccessoryDisplay position={[-3, 0, 3]} type="bags" />
      <AccessoryDisplay position={[3, 0, 3]} type="jewelry" />

      {/* Mirrors */}
      <Mirror position={[-8, 1.25, -5]} />
      <Mirror position={[8, 1.25, -5]} />

      {/* Accent Lighting */}
      <pointLight position={[-4, 3, -6]} intensity={1.5} distance={4} color="#ec4899" />
      <pointLight position={[0, 3, -6]} intensity={1.5} distance={4} color="#f9a8d4" />
      <pointLight position={[4, 3, -6]} intensity={1.5} distance={4} color="#ec4899" />

      {/* Decorative Ceiling Lights */}
      {[-4, 0, 4].map((x, i) => (
        <group key={i} position={[x, 9, -3]}>
          <mesh>
            <sphereGeometry args={[0.3, 16, 16]} />
            <meshStandardMaterial
              color="#ec4899"
              emissive="#ec4899"
              emissiveIntensity={1}
              transparent
              opacity={0.8}
            />
          </mesh>
          <pointLight position={[0, 0, 0]} intensity={2} distance={6} color="#f9a8d4" />
        </group>
      ))}

      {/* Wall Accent */}
      <mesh position={[0, 5, -9.9]}>
        <boxGeometry args={[12, 0.15, 0.1]} />
        <meshStandardMaterial
          color="#ec4899"
          emissive="#ec4899"
          emissiveIntensity={0.8}
        />
      </mesh>
    </>
  );
}
