"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Text } from "@react-three/drei";
import * as THREE from "three";

function Product({
  position,
  type,
}: {
  position: [number, number, number];
  type: "laptop" | "phone" | "tablet" | "headphones" | "watch";
}) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.2;
    }
  });

  return (
    <group ref={groupRef} position={position}>
      {type === "laptop" && (
        <>
          <mesh position={[0, 0, 0]} rotation={[-Math.PI / 6, 0, 0]}>
            <boxGeometry args={[0.8, 0.5, 0.02]} />
            <meshStandardMaterial color="#1e293b" metalness={0.8} roughness={0.2} />
          </mesh>
          <mesh position={[0, -0.25, 0.25]} rotation={[0, 0, 0]}>
            <boxGeometry args={[0.8, 0.02, 0.5]} />
            <meshStandardMaterial color="#334155" metalness={0.6} roughness={0.3} />
          </mesh>
          <mesh position={[0, 0.01, -0.01]} rotation={[-Math.PI / 6, 0, 0]}>
            <planeGeometry args={[0.7, 0.4]} />
            <meshStandardMaterial
              color="#06b6d4"
              emissive="#06b6d4"
              emissiveIntensity={0.5}
            />
          </mesh>
        </>
      )}

      {type === "phone" && (
        <>
          <mesh>
            <boxGeometry args={[0.15, 0.3, 0.01]} />
            <meshStandardMaterial color="#0f172a" metalness={0.9} roughness={0.1} />
          </mesh>
          <mesh position={[0, 0, 0.006]}>
            <planeGeometry args={[0.13, 0.26]} />
            <meshStandardMaterial
              color="#06b6d4"
              emissive="#06b6d4"
              emissiveIntensity={0.6}
            />
          </mesh>
        </>
      )}

      {type === "tablet" && (
        <>
          <mesh>
            <boxGeometry args={[0.4, 0.3, 0.01]} />
            <meshStandardMaterial color="#1e293b" metalness={0.8} roughness={0.2} />
          </mesh>
          <mesh position={[0, 0, 0.006]}>
            <planeGeometry args={[0.36, 0.26]} />
            <meshStandardMaterial
              color="#0ea5e9"
              emissive="#0ea5e9"
              emissiveIntensity={0.5}
            />
          </mesh>
        </>
      )}

      {type === "headphones" && (
        <>
          <mesh position={[0, 0.15, 0]}>
            <torusGeometry args={[0.15, 0.02, 16, 32, Math.PI]} />
            <meshStandardMaterial color="#0f172a" metalness={0.9} roughness={0.1} />
          </mesh>
          <mesh position={[-0.15, 0, 0]}>
            <sphereGeometry args={[0.06]} />
            <meshStandardMaterial color="#1e293b" metalness={0.7} roughness={0.3} />
          </mesh>
          <mesh position={[0.15, 0, 0]}>
            <sphereGeometry args={[0.06]} />
            <meshStandardMaterial color="#1e293b" metalness={0.7} roughness={0.3} />
          </mesh>
        </>
      )}

      {type === "watch" && (
        <>
          <mesh>
            <cylinderGeometry args={[0.08, 0.08, 0.02, 32]} />
            <meshStandardMaterial color="#0f172a" metalness={0.9} roughness={0.1} />
          </mesh>
          <mesh position={[0, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <ringGeometry args={[0.06, 0.075, 32]} />
            <meshStandardMaterial
              color="#06b6d4"
              emissive="#06b6d4"
              emissiveIntensity={0.7}
            />
          </mesh>
        </>
      )}

      <pointLight position={[0, 0.5, 0]} intensity={0.5} distance={2} color="#06b6d4" />
    </group>
  );
}

function DisplayPedestal({ position, height = 1 }: { position: [number, number, number]; height?: number }) {
  return (
    <group position={position}>
      <mesh position={[0, height / 2, 0]}>
        <cylinderGeometry args={[0.3, 0.35, height, 32]} />
        <meshStandardMaterial color="#1e293b" metalness={0.6} roughness={0.4} />
      </mesh>
      <mesh position={[0, height, 0]}>
        <cylinderGeometry args={[0.35, 0.35, 0.05, 32]} />
        <meshStandardMaterial
          color="#06b6d4"
          emissive="#06b6d4"
          emissiveIntensity={0.3}
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>
    </group>
  );
}

export default function ElectronicsStore() {
  return (
    <>
      <ambientLight intensity={0.4} />
      <pointLight position={[0, 5, 0]} intensity={1.5} color="#06b6d4" distance={15} />
      <spotLight
        position={[0, 8, 0]}
        angle={0.6}
        penumbra={0.5}
        intensity={2}
        castShadow
        color="#0ea5e9"
      />

      {/* Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[20, 20]} />
        <meshStandardMaterial color="#0f172a" metalness={0.7} roughness={0.3} />
      </mesh>

      {/* Walls */}
      <mesh position={[0, 5, -10]}>
        <planeGeometry args={[20, 10]} />
        <meshStandardMaterial color="#1e293b" />
      </mesh>
      <mesh position={[-10, 5, 0]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[20, 10]} />
        <meshStandardMaterial color="#1e293b" />
      </mesh>
      <mesh position={[10, 5, 0]} rotation={[0, -Math.PI / 2, 0]}>
        <planeGeometry args={[20, 10]} />
        <meshStandardMaterial color="#1e293b" />
      </mesh>

      {/* Ceiling */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 10, 0]}>
        <planeGeometry args={[20, 20]} />
        <meshStandardMaterial color="#0a0a0a" />
      </mesh>

      {/* Store Sign */}
      <Text
        position={[0, 8, -9.9]}
        fontSize={0.8}
        color="#06b6d4"
        anchorX="center"
        anchorY="middle"
      >
        ELECTRONICS
      </Text>

      {/* Display Pedestals and Products */}
      <DisplayPedestal position={[-4, 0, -5]} height={1.2} />
      <Product position={[-4, 1.5, -5]} type="laptop" />

      <DisplayPedestal position={[-2, 0, -3]} height={1} />
      <Product position={[-2, 1.3, -3]} type="tablet" />

      <DisplayPedestal position={[0, 0, -5]} height={1.3} />
      <Product position={[0, 1.6, -5]} type="phone" />

      <DisplayPedestal position={[2, 0, -3]} height={0.9} />
      <Product position={[2, 1.2, -3]} type="watch" />

      <DisplayPedestal position={[4, 0, -5]} height={1.1} />
      <Product position={[4, 1.4, -5]} type="headphones" />

      {/* Additional Products */}
      <DisplayPedestal position={[-4, 0, 0]} height={1} />
      <Product position={[-4, 1.3, 0]} type="phone" />

      <DisplayPedestal position={[4, 0, 0]} height={1} />
      <Product position={[4, 1.3, 0]} type="tablet" />

      {/* Accent Lights */}
      <pointLight position={[-4, 3, -5]} intensity={1} distance={3} color="#06b6d4" />
      <pointLight position={[0, 3, -5]} intensity={1} distance={3} color="#0ea5e9" />
      <pointLight position={[4, 3, -5]} intensity={1} distance={3} color="#06b6d4" />

      {/* Neon Lines */}
      {[-8, -4, 0, 4, 8].map((x, i) => (
        <mesh key={i} position={[x, 5, -9.8]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.05, 0.05, 10]} />
          <meshStandardMaterial
            color="#06b6d4"
            emissive="#06b6d4"
            emissiveIntensity={1}
          />
        </mesh>
      ))}
    </>
  );
}
