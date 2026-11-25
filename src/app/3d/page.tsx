'use client';

import React, { useState, useEffect, useCallback } from 'react';
import dynamic from 'next/dynamic';
import TelemetryHUD from '@/components/3d/TelemetryHUD';
import ScrollStoryOverlay from '@/components/3d/ScrollStoryOverlay';

// Dynamically import GravityScene to ensure WebGL/Three runs only on client
const GravityScene = dynamic(() => import('@/components/3d/GravityScene'), {
  ssr: false,
  loading: () => (
    <div className="fixed inset-0 bg-[#060814] flex flex-col items-center justify-center text-cyan-400 font-mono gap-4 z-10">
      <div className="w-12 h-12 border-2 border-cyan-500/20 border-t-cyan-400 rounded-full animate-spin" />
      <div className="text-xs tracking-widest uppercase animate-pulse">Initializing WebGL Engine...</div>
    </div>
  ),
});

export default function ThreeDExperiencePage() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [clickedObject, setClickedObject] = useState<string | null>(null);
  const [telemetry, setTelemetry] = useState({
    cameraPos: [0, 1.5, 18] as [number, number, number],
    velocity: 0,
    activeZone: 0,
    fps: 60,
  });

  const handleScroll = useCallback(() => {
    const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (totalHeight > 0) {
      const progress = Math.min(1, Math.max(0, window.scrollY / totalHeight));
      setScrollProgress(progress);
    }
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  const handleJumpToSector = (sectorIndex: number) => {
    const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
    const targetY = (sectorIndex / 4) * totalHeight;
    window.scrollTo({
      top: targetY,
      behavior: 'smooth',
    });
  };

  const handleExploreClick = () => {
    const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
    window.scrollTo({
      top: totalHeight * 0.25,
      behavior: 'smooth',
    });
  };

  const handleResetJourney = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <main className="relative min-h-[500vh] bg-[#060814] text-slate-100 overflow-x-hidden">
      {/* Fixed 3D Scene Viewport */}
      <div className="fixed inset-0 z-0">
        <GravityScene
          scrollProgress={scrollProgress}
          onTelemetryUpdate={setTelemetry}
          onObjectClick={(name) => setClickedObject(name)}
        />
      </div>

      {/* Fixed HUD Interface */}
      <TelemetryHUD
        cameraPos={telemetry.cameraPos}
        velocity={telemetry.velocity}
        activeZone={telemetry.activeZone}
        fps={telemetry.fps}
        scrollProgress={scrollProgress}
        onJumpToSector={handleJumpToSector}
        clickedObject={clickedObject}
        onClearClickedObject={() => setClickedObject(null)}
      />

      {/* Scrollable Story Layers */}
      <ScrollStoryOverlay
        scrollProgress={scrollProgress}
        onExploreClick={handleExploreClick}
        onResetJourney={handleResetJourney}
      />
    </main>
  );
}
