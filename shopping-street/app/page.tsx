"use client";

import { useState } from "react";
import ShoppingStreet from "@/components/ShoppingStreet";

export default function Home() {
  const [currentView, setCurrentView] = useState<"street" | "electronics" | "mens" | "womens">("street");

  return (
    <div className="w-full h-screen bg-black overflow-hidden">
      <ShoppingStreet currentView={currentView} setCurrentView={setCurrentView} />
      
      {currentView !== "street" && (
        <button
          onClick={() => setCurrentView("street")}
          className="absolute top-8 left-8 z-50 px-6 py-3 bg-white/10 backdrop-blur-md text-white rounded-full hover:bg-white/20 transition-all duration-300 border border-white/20"
        >
          ← Back to Street
        </button>
      )}

      <div className="absolute top-8 right-8 z-50">
        <h1 className="text-white text-2xl font-bold tracking-wider">SHOPPING DISTRICT</h1>
      </div>

      {currentView === "street" && (
        <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 z-50 text-center">
          <p className="text-white/70 text-sm mb-4">Click on any store to enter</p>
          <div className="flex gap-6 justify-center">
            <div className="text-white/50 text-xs">
              <div className="w-3 h-3 bg-cyan-400 rounded-full mx-auto mb-1"></div>
              Electronics
            </div>
            <div className="text-white/50 text-xs">
              <div className="w-3 h-3 bg-amber-400 rounded-full mx-auto mb-1"></div>
              Men&apos;s
            </div>
            <div className="text-white/50 text-xs">
              <div className="w-3 h-3 bg-pink-400 rounded-full mx-auto mb-1"></div>
              Women&apos;s
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
