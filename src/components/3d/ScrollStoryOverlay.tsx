'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowDown, Cpu, Network, Layers, Zap, Sparkles, ExternalLink, RefreshCw } from 'lucide-react';

interface ScrollStoryOverlayProps {
  scrollProgress: number;
  onExploreClick: () => void;
  onResetJourney: () => void;
}

export default function ScrollStoryOverlay({
  scrollProgress,
  onExploreClick,
  onResetJourney,
}: ScrollStoryOverlayProps) {
  return (
    <div className="relative w-full z-20 pointer-events-none">
      {/* SECTION 0: The Quantum Singularity (0 - 20%) */}
      <section className="min-h-screen flex items-center justify-start px-6 md:px-16 lg:px-24">
        <div className="max-w-xl pointer-events-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/40 backdrop-blur-md text-cyan-300 text-xs font-mono mb-4 tracking-wider uppercase">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Interactive 3D Experience</span>
          </div>

          <h1 className="text-4xl md:text-6xl font-black text-white tracking-tight leading-tight drop-shadow-[0_0_35px_rgba(6,182,212,0.4)]">
            GRAVITY <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-400">DIMENSION</span>
          </h1>

          <p className="mt-4 text-base md:text-lg text-slate-300 leading-relaxed font-light backdrop-blur-sm bg-slate-950/20 p-2 rounded-lg">
            A real-time WebGL spatial journey through procedural geometries, dynamic neural topologies, and space-time curvature.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              onClick={onExploreClick}
              className="px-6 py-3 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold text-sm tracking-wide transition-all shadow-[0_0_25px_rgba(6,182,212,0.5)] flex items-center gap-2"
            >
              <span>Begin Spatial Flight</span>
              <ArrowDown className="w-4 h-4" />
            </button>

            <div className="text-xs font-mono text-slate-400 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Real-time Three.js WebGL</span>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 1: Neural Nexus (20 - 45%) */}
      <section className="min-h-screen flex items-center justify-end px-6 md:px-16 lg:px-24">
        <div className="max-w-lg pointer-events-auto text-right">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pink-950/60 border border-pink-500/40 backdrop-blur-md text-pink-300 text-xs font-mono mb-4 tracking-wider uppercase">
            <Network className="w-3.5 h-3.5" />
            <span>Sector 02 &bull; Synapse Matrix</span>
          </div>

          <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight leading-snug drop-shadow-md">
            NEURAL <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-rose-300 to-purple-400">SYNAPSE</span> NEXUS
          </h2>

          <p className="mt-4 text-sm md:text-base text-slate-300 leading-relaxed font-light backdrop-blur-sm bg-slate-950/40 p-4 rounded-xl border border-slate-800">
            A dynamic web of interconnected 3D nodes simulating high-dimensional neural pathways. Every node maintains continuous proximity awareness, dynamically weaving energetic pathways across Euclidean space.
          </p>

          <div className="mt-6 flex justify-end gap-3 font-mono text-xs text-slate-400">
            <span className="px-3 py-1 rounded-md bg-slate-900/80 border border-slate-800">38 Synaptic Nodes</span>
            <span className="px-3 py-1 rounded-md bg-slate-900/80 border border-slate-800">Dynamic Graph Topology</span>
          </div>
        </div>
      </section>

      {/* SECTION 2: Monolith Grid (45 - 70%) */}
      <section className="min-h-screen flex items-center justify-start px-6 md:px-16 lg:px-24">
        <div className="max-w-lg pointer-events-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-950/60 border border-amber-500/40 backdrop-blur-md text-amber-300 text-xs font-mono mb-4 tracking-wider uppercase">
            <Layers className="w-3.5 h-3.5" />
            <span>Sector 03 &bull; Structural Foundations</span>
          </div>

          <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight leading-snug drop-shadow-md">
            SPACE-TIME <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-400">MONOLITHS</span>
          </h2>

          <p className="mt-4 text-sm md:text-base text-slate-300 leading-relaxed font-light backdrop-blur-sm bg-slate-950/40 p-4 rounded-xl border border-slate-800">
            Towering cybernetic pillars anchoring the undulating fabric of space-time. The underlying mesh calculates harmonic wave functions in real time, reacting to temporal distortions as you descend deeper.
          </p>

          <div className="mt-6 flex flex-wrap gap-2 text-xs font-mono">
            <span className="px-2.5 py-1 rounded bg-slate-900/90 border border-slate-800 text-cyan-300">Harmonic Deformations</span>
            <span className="px-2.5 py-1 rounded bg-slate-900/90 border border-slate-800 text-amber-300">High-Purity Reflections</span>
          </div>
        </div>
      </section>

      {/* SECTION 3: Hyperspace Warp (70 - 90%) */}
      <section className="min-h-screen flex items-center justify-center px-6 md:px-16 text-center">
        <div className="max-w-2xl pointer-events-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-950/70 border border-indigo-500/40 backdrop-blur-md text-indigo-300 text-xs font-mono mb-4 tracking-wider uppercase shadow-[0_0_20px_rgba(99,102,241,0.3)]">
            <Zap className="w-3.5 h-3.5 text-indigo-400" />
            <span>Sector 04 &bull; Velocity Threshold</span>
          </div>

          <h2 className="text-4xl md:text-6xl font-black text-white tracking-tight drop-shadow-lg">
            HYPERSPACE <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-sky-300 to-cyan-400">WARP DRIVE</span>
          </h2>

          <p className="mt-4 text-sm md:text-base text-slate-300 max-w-lg mx-auto font-light backdrop-blur-sm bg-slate-950/40 p-3 rounded-xl border border-slate-800/80">
            Speed lines stretch and warp rings expand as scroll momentum surges. Web Audio oscillators synthesize Doppler shifts and resonant low-frequency harmonics.
          </p>
        </div>
      </section>

      {/* SECTION 4: Event Horizon & Destination (90 - 100%) */}
      <section className="min-h-screen flex items-center justify-center px-6 md:px-16 text-center">
        <div className="max-w-2xl pointer-events-auto p-8 md:p-12 rounded-3xl bg-slate-950/85 border border-cyan-500/40 backdrop-blur-2xl shadow-[0_0_60px_rgba(6,182,212,0.25)]">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-mono mb-6 uppercase tracking-widest">
            <Cpu className="w-3.5 h-3.5" />
            <span>Destination Achieved</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight">
            THE EVENT <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-orange-300 to-cyan-400">HORIZON</span>
          </h2>

          <p className="mt-4 text-sm md:text-base text-slate-300 max-w-lg mx-auto leading-relaxed font-light">
            You have traversed the entire gravity continuum. Explore our intelligent tools, high-impact research, and autonomous systems ecosystem.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/tools"
              className="px-6 py-3 rounded-full bg-gradient-to-r from-cyan-400 to-blue-600 hover:from-cyan-300 hover:to-blue-500 text-slate-950 font-bold text-sm tracking-wide transition-all shadow-[0_0_20px_rgba(6,182,212,0.4)] flex items-center gap-2"
            >
              <span>Explore AI Tools</span>
              <ExternalLink className="w-4 h-4" />
            </Link>

            <Link
              href="/blog"
              className="px-6 py-3 rounded-full bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-slate-500 text-slate-200 font-semibold text-sm transition-all flex items-center gap-2"
            >
              <span>Read Intelligence Posts</span>
            </Link>

            <button
              onClick={onResetJourney}
              className="px-5 py-3 rounded-full bg-slate-950 hover:bg-slate-900 border border-cyan-500/30 text-cyan-300 hover:text-white text-sm font-mono transition-all flex items-center gap-2"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Replay Voyage</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
