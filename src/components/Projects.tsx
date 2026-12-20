'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import {
  Cpu,
  Bot,
  Brain,
  ExternalLink,
  Maximize2,
  X,
  CheckCircle2,
  Sparkles,
  Layers,
  Gauge,
  Activity,
  Camera,
  Sliders,
  Play,
  BarChart3,
  ShieldCheck,
  Wifi
} from 'lucide-react';
import { GithubIcon } from './Icons';
import { projectsData } from '../data/portfolioData';
import AluSimulator from './AluSimulator';

type FilterTab = 'All' | 'VLSI / RTL' | 'Robotics & Control' | 'Deep Learning';

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState<FilterTab>('All');
  const [activeModalImage, setActiveModalImage] = useState<{ src: string; caption: string } | null>(null);
  const [tiltAngle, setTiltAngle] = useState<number>(4);

  const aluProject = projectsData.find((p) => p.id === 'alu-8bit')!;
  const robotProject = projectsData.find((p) => p.id === 'self-balancing-robot')!;
  const roverProject = projectsData.find((p) => p.id === 'agri-rover')!;
  const dlProject = projectsData.find((p) => p.id === 'deep-learning-projects')!;

  const filters: { id: FilterTab; label: string; count: number }[] = [
    { id: 'All', label: 'All Projects', count: 4 },
    { id: 'VLSI / RTL', label: 'VLSI / RTL', count: 1 },
    { id: 'Robotics & Control', label: 'Robotics & Control', count: 2 },
    { id: 'Deep Learning', label: 'Deep Learning', count: 1 },
  ];

  const showProject = (category: string) =>
    activeFilter === 'All' || activeFilter === category;

  // Illustrative PID response calculation for interactive balance widget
  const kp = 14.5;
  const ki = 0.8;
  const kd = 2.4;
  const pTerm = tiltAngle * kp;
  const iTerm = tiltAngle * 0.25 * ki;
  const dTerm = tiltAngle * 0.35 * kd;
  const pwmCommand = Math.max(-255, Math.min(255, Math.round(pTerm + iTerm + dTerm)));
  const motorDirection = pwmCommand === 0 ? 'HOLD (BALANCED)' : pwmCommand > 0 ? 'DRIVE FORWARD' : 'DRIVE REVERSE';

  return (
    <section id="projects" className="relative py-20 sm:py-32 bg-slate-50/50 dark:bg-[#060912] transition-colors duration-300 overflow-hidden">
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">

        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-14 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-700 dark:text-indigo-300 text-xs font-semibold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Latest Engineering Work</span>
          </div>
          <h2 className="font-heading font-extrabold text-3xl sm:text-5xl text-slate-900 dark:text-white tracking-tight">
            Flagship <span className="bg-gradient-to-r from-indigo-600 via-sky-600 to-cyan-600 dark:from-indigo-400 dark:via-sky-300 dark:to-cyan-300 bg-clip-text text-transparent">Projects &amp; Builds</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl font-normal leading-relaxed">
            Four featured projects spanning synthesizable Verilog RTL, closed-loop PID robotics, autonomous rover hardware, and TensorFlow/Keras deep learning benchmarks.
          </p>

          {/* Filter Pills */}
          <div className="mt-8 flex flex-wrap justify-center gap-2">
            {filters.map((f) => (
              <button
                key={f.id}
                onClick={() => setActiveFilter(f.id)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 inline-flex items-center gap-1.5 ${
                  activeFilter === f.id
                    ? 'bg-gradient-to-r from-indigo-600 to-cyan-600 text-white shadow-lg shadow-indigo-500/25 scale-[1.02]'
                    : 'bg-white dark:bg-white/[0.04] text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/[0.08] border border-slate-200 dark:border-white/[0.06] shadow-sm'
                }`}
              >
                <span>{f.label}</span>
                <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded-full ${
                  activeFilter === f.id
                    ? 'bg-white/20 text-white'
                    : 'bg-slate-100 dark:bg-white/[0.06] text-slate-500 dark:text-slate-400'
                }`}>
                  {f.count}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-14">

          {/* ========================================================
              PROJECT 1: ADVANCED 8-BIT ALU
              ======================================================== */}
          {showProject(aluProject.category) && (
            <div className="rounded-3xl glass-panel p-6 sm:p-10 shadow-2xl glass-panel-hover">

              {/* Card Top Header */}
              <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-white/[0.08]">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5 mb-2">
                    <span className="px-3 py-1 rounded-lg bg-indigo-500/15 border border-indigo-500/30 text-indigo-700 dark:text-indigo-300 text-xs font-semibold">
                      01 • VLSI &amp; RTL DESIGN
                    </span>
                    <span className="text-xs font-mono text-emerald-600 dark:text-emerald-400 flex items-center gap-1 font-medium">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400 animate-pulse" />
                      {aluProject.status}
                    </span>
                  </div>
                  <h3 className="font-heading font-extrabold text-2xl sm:text-4xl text-slate-900 dark:text-white">
                    {aluProject.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                    {aluProject.subtitle}
                  </p>
                </div>

                {aluProject.githubUrl && (
                  <a
                    href={aluProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-white/[0.06] dark:hover:bg-white/[0.12] border border-slate-200 dark:border-white/10 text-xs font-semibold text-slate-800 dark:text-white transition shadow-sm"
                  >
                    <GithubIcon className="w-4 h-4 fill-current" />
                    <span>GitHub Repository</span>
                    <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
                  </a>
                )}
              </div>

              {/* Project Details Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 my-8 items-start">

                {/* Left: Description & Key Highlights (7 Cols) */}
                <div className="lg:col-span-7 space-y-6">
                  <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
                    {aluProject.description}
                  </p>

                  <div>
                    <h4 className="font-heading font-bold text-sm uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-3 flex items-center gap-2">
                      <Cpu className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                      <span>Key Architectural Features</span>
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {aluProject.highlights.map((feature, idx) => (
                        <div
                          key={idx}
                          className="p-3 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/[0.06] flex items-start gap-2.5 text-xs text-slate-700 dark:text-slate-300"
                        >
                          <CheckCircle2 className="w-4 h-4 text-cyan-600 dark:text-cyan-400 flex-shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Specs Strip */}
                  {aluProject.specifications && (
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                      {aluProject.specifications.map((spec) => (
                        <div key={spec.label} className="p-2.5 rounded-xl bg-slate-100/80 dark:bg-white/[0.02] border border-slate-200/80 dark:border-white/[0.05]">
                          <span className="text-[10px] font-mono uppercase text-slate-500 dark:text-slate-400 block">{spec.label}</span>
                          <span className="text-[11px] font-semibold text-slate-800 dark:text-slate-200">{spec.value}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 pt-1">
                    {aluProject.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 text-xs font-mono rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-indigo-700 dark:text-indigo-300 font-medium"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Right: Verification Screenshots Gallery (5 Cols) */}
                <div className="lg:col-span-5 space-y-3">
                  <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2 flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400" />
                    <span>Simulation Waveforms &amp; Logs</span>
                  </div>

                  <div className="space-y-3.5">
                    {(aluProject.images || []).map((shot, sIdx) => {
                      const windowTitles = ['gtkwave_sim.vcd — Timing Waveform', 'testbench_sim.log — Icarus Verilog', 'alu_8bit.v — VS Code Hierarchy'];
                      return (
                        <div
                          key={sIdx}
                          onClick={() => setActiveModalImage({ src: shot.src, caption: shot.caption })}
                          className="group relative rounded-2xl overflow-hidden border border-slate-200 dark:border-white/[0.08] hover:border-indigo-400/50 bg-slate-100 dark:bg-[#080d1a] cursor-pointer transition-all duration-300 hover:shadow-2xl hover:-translate-y-0.5"
                        >
                          <div className="flex items-center justify-between px-3.5 py-2 bg-slate-200/80 dark:bg-[#0a0e1c] border-b border-slate-300/80 dark:border-white/[0.06] text-[11px] font-mono">
                            <div className="flex items-center gap-1.5">
                              <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
                              <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
                              <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
                            </div>
                            <span className="text-slate-600 dark:text-slate-400 text-[10px] truncate max-w-[200px]">
                              {windowTitles[sIdx] || shot.caption}
                            </span>
                            <span className="text-[10px] text-cyan-600 dark:text-cyan-400 font-semibold group-hover:translate-x-0.5 transition-transform">
                              Inspect &rarr;
                            </span>
                          </div>

                          <div className="relative h-28 sm:h-32 w-full overflow-hidden bg-black/40">
                            <Image
                              src={shot.src}
                              alt={shot.caption}
                              fill
                              className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                            <div className="absolute bottom-2 left-3 right-3 flex items-center justify-between text-[11px] text-slate-200 font-mono">
                              <span className="truncate pr-2">{shot.caption}</span>
                              <Maximize2 className="w-3.5 h-3.5 text-white/80 flex-shrink-0" />
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

              </div>

              {/* Embedded Interactive Silicon Lab for ALU */}
              <div className="mt-10 pt-8 border-t border-slate-200 dark:border-white/[0.08]">
                <AluSimulator />
              </div>

            </div>
          )}

          {/* ========================================================
              PROJECT 2: TWO-WHEELED SELF-BALANCING ROBOT (NEW)
              ======================================================== */}
          {showProject(robotProject.category) && (
            <div className="rounded-3xl glass-panel p-6 sm:p-10 shadow-2xl glass-panel-hover">

              <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-white/[0.08]">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5 mb-2">
                    <span className="px-3 py-1 rounded-lg bg-amber-500/15 border border-amber-500/30 text-amber-700 dark:text-amber-300 text-xs font-semibold">
                      02 • EMBEDDED &amp; CONTROL
                    </span>
                    <span className="text-xs font-mono text-emerald-600 dark:text-emerald-400 flex items-center gap-1 font-medium">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400 animate-pulse" />
                      {robotProject.status}
                    </span>
                  </div>
                  <h3 className="font-heading font-extrabold text-2xl sm:text-4xl text-slate-900 dark:text-white">
                    {robotProject.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                    {robotProject.subtitle}
                  </p>
                </div>

                {robotProject.liveUrl && (
                  <a
                    href={robotProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-radiant inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-white shadow-lg shadow-indigo-500/20 transition"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>{robotProject.liveLabel || 'Watch Demo'}</span>
                    <ExternalLink className="w-3.5 h-3.5 text-white/80" />
                  </a>
                )}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 my-8 items-start">

                {/* Left: Details */}
                <div className="lg:col-span-7 space-y-6">
                  <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
                    {robotProject.description}
                  </p>

                  <div>
                    <h4 className="font-heading font-bold text-sm uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-3 flex items-center gap-2">
                      <Gauge className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                      <span>Control &amp; Firmware Architecture</span>
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {robotProject.highlights.map((feature, idx) => (
                        <div
                          key={idx}
                          className="p-3 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/[0.06] flex items-start gap-2.5 text-xs text-slate-700 dark:text-slate-300"
                        >
                          <CheckCircle2 className="w-4 h-4 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Closed-Loop Signal Path */}
                  <div className="p-4 rounded-2xl bg-slate-100 dark:bg-[#060912] border border-slate-200 dark:border-white/[0.08] text-xs font-mono text-slate-800 dark:text-slate-300">
                    <span className="text-amber-600 dark:text-amber-400 font-bold block mb-1.5">100 Hz Closed-Loop Signal Path:</span>
                    <p className="text-slate-600 dark:text-slate-400 text-[11px] leading-relaxed">
                      MPU6050 (Accel + Gyro) &rarr; I²C &rarr; Complementary Filter &rarr; ESP32-S3 100 Hz PID Loop &rarr; PWM &rarr; L298N H-Bridge &rarr; N20 Encoder Motors
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {robotProject.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 text-xs font-mono rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-700 dark:text-amber-300 font-medium"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Right: Interactive PID Loop Visualizer */}
                <div className="lg:col-span-5">
                  <div className="rounded-2xl p-6 bg-slate-50 dark:bg-[#0a0e1c] border border-amber-500/30 shadow-xl">
                    <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-200 dark:border-white/[0.08] text-xs">
                      <div className="flex items-center gap-2 text-amber-700 dark:text-amber-300 font-bold font-heading">
                        <Sliders className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                        <span>PID LOOP VISUALIZER</span>
                      </div>
                      <span className="px-2 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-700 dark:text-amber-300 text-[10px] font-mono font-semibold">
                        100 Hz
                      </span>
                    </div>

                    {/* Visual Tilt Indicator */}
                    <div className="flex flex-col items-center justify-center py-4 mb-4 rounded-xl bg-white dark:bg-black/40 border border-slate-200 dark:border-white/[0.06]">
                      <div className="relative h-24 w-full flex items-end justify-center overflow-hidden">
                        {/* Reference vertical line */}
                        <div className="absolute bottom-3 h-20 w-px border-l border-dashed border-slate-300 dark:border-slate-700" />
                        {/* Tilting Robot Body */}
                        <div
                          className="relative flex flex-col items-center origin-bottom transition-transform duration-150"
                          style={{ transform: `rotate(${tiltAngle}deg)` }}
                        >
                          <div className="w-7 h-14 rounded-lg bg-gradient-to-b from-indigo-500 to-cyan-500 border border-white/40 shadow-md flex items-center justify-center">
                            <div className="w-3 h-3 rounded-full bg-white/90" />
                          </div>
                          <div className="w-5 h-5 -mt-1.5 rounded-full bg-slate-800 dark:bg-slate-200 border-2 border-amber-400 shadow" />
                        </div>
                        {/* Ground */}
                        <div className="absolute bottom-2.5 inset-x-8 h-0.5 rounded-full bg-slate-300 dark:bg-slate-700" />
                      </div>
                      <div className="text-[11px] font-mono text-slate-600 dark:text-slate-300 mt-1">
                        Pitch Angle: <span className="font-bold text-amber-600 dark:text-amber-400">{tiltAngle > 0 ? `+${tiltAngle}` : tiltAngle}°</span>
                      </div>
                    </div>

                    {/* Interactive Slider */}
                    <div className="mb-4">
                      <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 font-mono mb-1.5">
                        <span>-15° Tilt</span>
                        <span>Simulate Disturbance</span>
                        <span>+15° Tilt</span>
                      </div>
                      <input
                        type="range"
                        min={-15}
                        max={15}
                        step={1}
                        value={tiltAngle}
                        onChange={(e) => setTiltAngle(Number(e.target.value))}
                        className="w-full accent-amber-500 cursor-pointer"
                        aria-label="Simulate robot tilt angle"
                      />
                    </div>

                    {/* Output Readout */}
                    <div className="grid grid-cols-2 gap-2.5 text-xs font-mono">
                      <div className="p-2.5 rounded-xl bg-white dark:bg-white/[0.03] border border-slate-200 dark:border-white/[0.06]">
                        <span className="text-[10px] text-slate-500 dark:text-slate-400 block uppercase">PWM Output</span>
                        <span className="text-sm font-bold text-slate-900 dark:text-white">{pwmCommand} / 255</span>
                      </div>
                      <div className="p-2.5 rounded-xl bg-white dark:bg-white/[0.03] border border-slate-200 dark:border-white/[0.06]">
                        <span className="text-[10px] text-slate-500 dark:text-slate-400 block uppercase">Motor Action</span>
                        <span className={`text-[11px] font-bold ${
                          pwmCommand === 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600 dark:text-amber-400'
                        }`}>
                          {motorDirection}
                        </span>
                      </div>
                    </div>
                    <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-3 text-center">
                      Interactive conceptual loop demonstrating proportional corrective drive (illustrative gains).
                    </p>
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* ========================================================
              PROJECT 3: AUTONOMOUS AGRICULTURAL ROVER
              ======================================================== */}
          {showProject(roverProject.category) && (
            <div className="rounded-3xl glass-panel p-6 sm:p-10 shadow-2xl glass-panel-hover">

              <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-white/[0.08]">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5 mb-2">
                    <span className="px-3 py-1 rounded-lg bg-cyan-500/15 border border-cyan-500/30 text-cyan-700 dark:text-cyan-300 text-xs font-semibold">
                      03 • AUTONOMOUS ROBOTICS
                    </span>
                    <span className="text-xs font-mono text-indigo-600 dark:text-indigo-400 flex items-center gap-1 font-medium">
                      <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 dark:bg-indigo-400 animate-pulse" />
                      {roverProject.status}
                    </span>
                  </div>
                  <h3 className="font-heading font-extrabold text-2xl sm:text-4xl text-slate-900 dark:text-white">
                    {roverProject.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                    {roverProject.subtitle}
                  </p>
                </div>

                {roverProject.githubUrl && (
                  <a
                    href={roverProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-white/[0.06] dark:hover:bg-white/[0.12] border border-slate-200 dark:border-white/10 text-xs font-semibold text-slate-800 dark:text-white transition shadow-sm"
                  >
                    <GithubIcon className="w-4 h-4 fill-current" />
                    <span>View GitHub</span>
                    <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
                  </a>
                )}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 my-8 items-start">

                {/* Left */}
                <div className="lg:col-span-7 space-y-6">
                  <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
                    {roverProject.description}
                  </p>

                  <div>
                    <h4 className="font-heading font-bold text-sm uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-3 flex items-center gap-2">
                      <Bot className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
                      <span>Hardware Integration &amp; Team Scope</span>
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {roverProject.highlights.map((feature, idx) => (
                        <div
                          key={idx}
                          className="p-3 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/[0.06] flex items-start gap-2.5 text-xs text-slate-700 dark:text-slate-300"
                        >
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 flex-shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-1">
                    {roverProject.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 text-xs font-mono rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-cyan-700 dark:text-cyan-300 font-medium"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Right: Authentic Rover Subsystem Specs */}
                <div className="lg:col-span-5">
                  <div className="rounded-2xl p-6 bg-slate-50 dark:bg-[#0a0e1c] border border-cyan-500/30 shadow-xl">
                    <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-200 dark:border-white/[0.08] text-xs">
                      <div className="flex items-center gap-2 text-cyan-700 dark:text-cyan-300 font-bold font-heading">
                        <Activity className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
                        <span>ROVER SUBSYSTEM STACK</span>
                      </div>
                      <span className="px-2 py-0.5 rounded-full bg-indigo-500/15 border border-indigo-500/30 text-indigo-700 dark:text-indigo-300 text-[10px] font-mono font-semibold">
                        TEAM A
                      </span>
                    </div>

                    <div className="space-y-2.5">
                      {[
                        { icon: ShieldCheck, label: 'Mobility Chassis', value: 'Rocker-Bogie Suspension Frame', color: 'text-cyan-600 dark:text-cyan-400' },
                        { icon: Cpu, label: 'Compute & Control', value: 'Raspberry Pi + ESP32 / Arduino', color: 'text-indigo-600 dark:text-indigo-400' },
                        { icon: Sliders, label: 'Motor Actuation', value: 'L293D H-Bridge Motor Driver', color: 'text-amber-600 dark:text-amber-400' },
                        { icon: Camera, label: 'Vision & Sensing', value: 'OpenCV Camera, Ultrasonic & Servo', color: 'text-emerald-600 dark:text-emerald-400' },
                        { icon: Wifi, label: 'Operator Interface', value: 'Web-Based Remote Control', color: 'text-sky-600 dark:text-sky-400' },
                      ].map((sub) => (
                        <div
                          key={sub.label}
                          className="flex items-center gap-3 p-3 rounded-xl bg-white dark:bg-white/[0.03] border border-slate-200 dark:border-white/[0.06]"
                        >
                          <div className="p-2 rounded-lg bg-slate-100 dark:bg-white/[0.05] flex-shrink-0">
                            <sub.icon className={`w-4 h-4 ${sub.color}`} />
                          </div>
                          <div className="min-w-0">
                            <span className="text-[10px] font-mono uppercase text-slate-500 dark:text-slate-400 block">{sub.label}</span>
                            <span className="text-xs font-semibold text-slate-900 dark:text-white">{sub.value}</span>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="mt-4 pt-3 border-t border-slate-200 dark:border-white/[0.08] flex items-center justify-between text-[11px] font-mono text-slate-500 dark:text-slate-400">
                      <span>ConnexIon 20-Day Challenge</span>
                      <span className="text-cyan-700 dark:text-cyan-300 font-semibold">3 Teams • 28 Builders</span>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* ========================================================
              PROJECT 4: DEEP LEARNING PROJECTS (NEW)
              ======================================================== */}
          {showProject(dlProject.category) && (
            <div className="rounded-3xl glass-panel p-6 sm:p-10 shadow-2xl glass-panel-hover">

              <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-white/[0.08]">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5 mb-2">
                    <span className="px-3 py-1 rounded-lg bg-violet-500/15 border border-violet-500/30 text-violet-700 dark:text-violet-300 text-xs font-semibold">
                      04 • ML &amp; DEEP LEARNING
                    </span>
                    <span className="text-xs font-mono text-emerald-600 dark:text-emerald-400 flex items-center gap-1 font-medium">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400 animate-pulse" />
                      {dlProject.status}
                    </span>
                  </div>
                  <h3 className="font-heading font-extrabold text-2xl sm:text-4xl text-slate-900 dark:text-white">
                    {dlProject.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                    {dlProject.subtitle}
                  </p>
                </div>

                {dlProject.githubUrl && (
                  <a
                    href={dlProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-white/[0.06] dark:hover:bg-white/[0.12] border border-slate-200 dark:border-white/10 text-xs font-semibold text-slate-800 dark:text-white transition shadow-sm"
                  >
                    <GithubIcon className="w-4 h-4 fill-current" />
                    <span>GitHub Repository</span>
                    <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
                  </a>
                )}
              </div>

              <div className="my-8 space-y-6">
                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-4xl">
                  {dlProject.description}
                </p>

                {/* Benchmark Cards Grid */}
                <div>
                  <h4 className="font-heading font-bold text-sm uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-4 flex items-center gap-2">
                    <BarChart3 className="w-4 h-4 text-violet-600 dark:text-violet-400" />
                    <span>Model Evaluation Benchmarks</span>
                  </h4>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {(dlProject.metrics || []).map((model) => (
                      <div
                        key={model.label}
                        className="p-5 rounded-2xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/[0.06] hover:border-violet-400/40 transition flex flex-col justify-between"
                      >
                        <div>
                          <div className="flex items-start justify-between gap-3 mb-2">
                            <div className="flex items-center gap-2">
                              <Brain className="w-4 h-4 text-violet-600 dark:text-violet-400 flex-shrink-0" />
                              <h5 className="font-heading font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                                {model.label}
                              </h5>
                            </div>
                            <span className="font-mono font-extrabold text-base sm:text-lg text-violet-700 dark:text-violet-300">
                              {model.value}
                            </span>
                          </div>
                          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
                            {model.subtext}
                          </p>
                        </div>

                        <div className="space-y-2">
                          <div>
                            <div className="flex justify-between text-[10px] font-mono text-slate-500 dark:text-slate-400 mb-1">
                              <span>{model.secondaryLabel ? '2D CNN Test Accuracy' : 'Test Accuracy'}</span>
                              <span className="font-semibold text-slate-700 dark:text-slate-200">{model.value}</span>
                            </div>
                            <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                              <div
                                className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-500"
                                style={{ width: `${model.percentage}%` }}
                              />
                            </div>
                          </div>

                          {model.secondaryLabel && model.secondaryPercentage !== undefined && (
                            <div>
                              <div className="flex justify-between text-[10px] font-mono text-slate-500 dark:text-slate-400 mb-1">
                                <span>{model.secondaryLabel}</span>
                                <span>+{(model.percentage - model.secondaryPercentage).toFixed(2)}% CNN gain</span>
                              </div>
                              <div className="w-full h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                                <div
                                  className="h-full rounded-full bg-slate-400 dark:bg-slate-500"
                                  style={{ width: `${model.secondaryPercentage}%` }}
                                />
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 pt-2">
                  {dlProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-xs font-mono rounded-lg bg-violet-500/10 border border-violet-500/20 text-violet-700 dark:text-violet-300 font-medium"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

        </div>

      </div>

      {/* Lightbox Modal for Waveforms */}
      {activeModalImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200"
          onClick={() => setActiveModalImage(null)}
        >
          <div
            className="relative max-w-4xl w-full rounded-2xl bg-white dark:bg-[#090d1a] border border-slate-200 dark:border-white/[0.15] p-5 sm:p-7 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-white/[0.08] mb-4">
              <h4 className="font-heading font-bold text-base text-slate-900 dark:text-white">
                {activeModalImage.caption}
              </h4>
              <button
                onClick={() => setActiveModalImage(null)}
                className="p-1.5 rounded-lg bg-slate-100 dark:bg-white/[0.08] hover:bg-slate-200 dark:hover:bg-white/[0.16] text-slate-800 dark:text-white transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="relative w-full h-[55vh] rounded-xl overflow-hidden bg-black">
              <Image
                src={activeModalImage.src}
                alt={activeModalImage.caption}
                fill
                className="object-contain"
              />
            </div>
          </div>
        </div>
      )}

    </section>
  );
}
