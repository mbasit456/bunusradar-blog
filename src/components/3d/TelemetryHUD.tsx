'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Volume2, VolumeX, Compass, Activity, ArrowLeft, Maximize2, Minimize2, Sparkles } from 'lucide-react';
import { soundEngine } from './SoundEngine';

interface TelemetryHUDProps {
  cameraPos: [number, number, number];
  velocity: number;
  activeZone: number;
  fps: number;
  scrollProgress: number;
  onJumpToSector: (sectorIndex: number) => void;
  clickedObject: string | null;
  onClearClickedObject: () => void;
}

const SECTOR_NAMES = [
  'Sector 01: Quantum Singularity',
  'Sector 02: Neural Nexus',
  'Sector 03: Monolith Array',
  'Sector 04: Warp Hyperspace',
  'Sector 05: The Event Horizon',
];

export default function TelemetryHUD({
  cameraPos,
  velocity,
  activeZone,
  fps,
  scrollProgress,
  onJumpToSector,
  clickedObject,
  onClearClickedObject,
}: TelemetryHUDProps) {
  const [isMuted, setIsMuted] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    setIsMuted(soundEngine.getIsMuted());
  }, []);

  const toggleAudio = () => {
    const isNowActive = soundEngine.toggleMute();
    setIsMuted(!isNowActive);
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
      setIsFullscreen(true);
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
      }
      setIsFullscreen(false);
    }
  };

  const percent = Math.round(scrollProgress * 100);

  return (
    <div className="fixed inset-0 pointer-events-none z-40 select-none font-mono">
      {/* Top Header Bar */}
      <header className="absolute top-0 left-0 right-0 p-4 md:p-6 flex items-center justify-between">
        {/* Left: Brand & Return */}
        <div className="pointer-events-auto flex items-center gap-3">
          <Link
            href="/"
            className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-950/70 border border-slate-700/60 backdrop-blur-md text-slate-300 hover:text-white hover:border-cyan-400 transition-all text-xs"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Main Site</span>
          </Link>

          <div className="hidden sm:flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/40 border border-cyan-500/30 backdrop-blur-md text-cyan-300 text-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
            <span className="font-semibold tracking-wider">GRAVITY 3D ENGINE</span>
            <span className="text-cyan-600">v2.4</span>
          </div>
        </div>

        {/* Center: Active Sector Pill */}
        <div className="pointer-events-auto hidden md:flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-950/80 border border-slate-800 backdrop-blur-md shadow-lg shadow-black/40">
          <Compass className="w-3.5 h-3.5 text-cyan-400 animate-spin" style={{ animationDuration: '12s' }} />
          <span className="text-xs text-slate-400">Current Vector:</span>
          <span className="text-xs text-cyan-300 font-semibold uppercase tracking-wider">
            {SECTOR_NAMES[activeZone] || SECTOR_NAMES[0]}
          </span>
        </div>

        {/* Right: Audio & Fullscreen controls */}
        <div className="pointer-events-auto flex items-center gap-2">
          {/* Audio Synthesizer Toggle */}
          <button
            onClick={toggleAudio}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-full border backdrop-blur-md text-xs transition-all ${
              !isMuted
                ? 'bg-cyan-950/80 border-cyan-400 text-cyan-300 shadow-[0_0_15px_rgba(6,182,212,0.3)]'
                : 'bg-slate-950/70 border-slate-800 text-slate-400 hover:text-slate-200'
            }`}
            title="Toggle Ambient Audio Synth"
          >
            {!isMuted ? (
              <>
                <Volume2 className="w-3.5 h-3.5 text-cyan-400" />
                <span className="hidden sm:inline">Audio On</span>
                {/* Visualizer bars */}
                <span className="flex items-end gap-0.5 h-3">
                  <span className="w-0.5 bg-cyan-400 h-2 animate-bounce" />
                  <span className="w-0.5 bg-cyan-400 h-3 animate-bounce [animation-delay:0.15s]" />
                  <span className="w-0.5 bg-cyan-400 h-1.5 animate-bounce [animation-delay:0.3s]" />
                </span>
              </>
            ) : (
              <>
                <VolumeX className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Audio Off</span>
              </>
            )}
          </button>

          {/* Fullscreen Toggle */}
          <button
            onClick={toggleFullscreen}
            className="p-1.5 rounded-full bg-slate-950/70 border border-slate-800 backdrop-blur-md text-slate-400 hover:text-white transition-all text-xs"
            title="Toggle Fullscreen"
          >
            {isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
          </button>
        </div>
      </header>

      {/* Left Sidebar: Real-time Telemetry Readout */}
      <div className="absolute left-4 md:left-6 bottom-20 md:bottom-8 pointer-events-auto hidden sm:block">
        <div className="p-3.5 rounded-xl bg-slate-950/85 border border-slate-800/80 backdrop-blur-md shadow-2xl text-[11px] text-slate-300 space-y-2 min-w-[210px]">
          <div className="flex items-center justify-between border-b border-slate-800/80 pb-1.5 text-slate-400">
            <span className="flex items-center gap-1.5">
              <Activity className="w-3 h-3 text-cyan-400" />
              <span>FLIGHT TELEMETRY</span>
            </span>
            <span className="text-emerald-400">{fps} FPS</span>
          </div>

          <div className="space-y-1 font-mono text-[10px]">
            <div className="flex justify-between">
              <span className="text-slate-500">CAM.X:</span>
              <span className="text-cyan-300">{cameraPos[0].toFixed(2)}m</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">CAM.Y:</span>
              <span className="text-cyan-300">{cameraPos[1].toFixed(2)}m</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">CAM.Z:</span>
              <span className="text-cyan-300">{cameraPos[2].toFixed(2)}m</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">VELOCITY:</span>
              <span className="text-amber-400">{Math.abs(velocity).toFixed(2)} km/s</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">QUANTUM PROGRESS:</span>
              <span className="text-purple-300">{percent}%</span>
            </div>
          </div>

          {/* Mini progress bar */}
          <div className="w-full bg-slate-800 rounded-full h-1 overflow-hidden mt-1">
            <div
              className="bg-gradient-to-r from-cyan-400 via-purple-500 to-amber-400 h-full transition-all duration-150"
              style={{ width: `${percent}%` }}
            />
          </div>
        </div>
      </div>

      {/* Right Sidebar: Sector Fast-Jumper */}
      <div className="absolute right-4 md:right-6 top-1/2 -translate-y-1/2 pointer-events-auto flex flex-col gap-2">
        <div className="hidden lg:block text-[9px] uppercase tracking-widest text-slate-500 text-right pr-2 mb-1">
          Waypoints
        </div>
        {[0, 1, 2, 3, 4].map((secIdx) => {
          const isActive = activeZone === secIdx;
          return (
            <button
              key={secIdx}
              onClick={() => onJumpToSector(secIdx)}
              className={`group flex items-center justify-end gap-2.5 transition-all text-right`}
            >
              <span
                className={`hidden lg:inline text-[11px] transition-all opacity-0 group-hover:opacity-100 ${
                  isActive ? 'opacity-100 text-cyan-300 font-semibold' : 'text-slate-400'
                }`}
              >
                0{secIdx + 1}
              </span>
              <div
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 border ${
                  isActive
                    ? 'bg-cyan-400 border-cyan-300 scale-125 shadow-[0_0_10px_#06b6d4]'
                    : 'bg-slate-900 border-slate-700 hover:border-slate-400'
                }`}
              />
            </button>
          );
        })}
      </div>

      {/* Bottom Center: Scroll Hint Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 pointer-events-none flex flex-col items-center gap-2">
        {scrollProgress < 0.95 ? (
          <div className="flex flex-col items-center gap-1.5 opacity-80 animate-pulse">
            <span className="text-[10px] uppercase tracking-widest text-slate-400">Scroll to Explore Dimensions</span>
            <div className="w-5 h-8 rounded-full border-2 border-slate-600 flex items-start justify-center p-1">
              <div className="w-1 h-2 rounded-full bg-cyan-400 animate-bounce" />
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 text-xs">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Event Horizon Reached</span>
          </div>
        )}
      </div>

      {/* Click Engagement Modal Notification */}
      {clickedObject && (
        <div className="absolute bottom-20 left-1/2 -translate-x-1/2 pointer-events-auto z-50">
          <div className="px-5 py-3 rounded-2xl bg-slate-950/90 border border-cyan-500/60 backdrop-blur-xl shadow-[0_0_30px_rgba(6,182,212,0.4)] flex items-center gap-4 text-xs text-slate-200">
            <div className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-ping" />
            <div>
              <div className="text-[10px] text-cyan-400 uppercase tracking-widest">Quantum Telemetry Engaged</div>
              <div className="font-semibold text-white">{clickedObject}</div>
            </div>
            <button
              onClick={onClearClickedObject}
              className="ml-3 px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 text-[10px] transition-colors"
            >
              Dismiss
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
