"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls, PerspectiveCamera } from "@react-three/drei";
import { Suspense } from "react";
import StreetScene from "./StreetScene";
import ElectronicsStore from "./stores/ElectronicsStore";
import MensStore from "./stores/MensStore";
import WomensStore from "./stores/WomensStore";

interface ShoppingStreetProps {
  currentView: "street" | "electronics" | "mens" | "womens";
  setCurrentView: (view: "street" | "electronics" | "mens" | "womens") => void;
}

export default function ShoppingStreet({ currentView, setCurrentView }: ShoppingStreetProps) {
  return (
    <Canvas shadows>
      <PerspectiveCamera makeDefault position={[0, 2, 15]} fov={60} />
      
      <Suspense fallback={null}>
        {currentView === "street" && <StreetScene setCurrentView={setCurrentView} />}
        {currentView === "electronics" && <ElectronicsStore />}
        {currentView === "mens" && <MensStore />}
        {currentView === "womens" && <WomensStore />}
      </Suspense>

      <OrbitControls
        enableZoom={currentView === "street"}
        enablePan={false}
        maxPolarAngle={Math.PI / 2.2}
        minPolarAngle={Math.PI / 3}
        maxDistance={20}
        minDistance={10}
      />
    </Canvas>
  );
}
