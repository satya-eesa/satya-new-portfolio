'use client';

import React from 'react';
import {
  Cpu,
  Brain,
  Zap,
  Bot,
  GraduationCap,
  Sparkles,
  ArrowRight,
  Users,
  BookOpen
} from 'lucide-react';
import { academicProjectData } from '../data/portfolioData';

export default function About() {
  return (
    <section id="about" className="relative py-20 sm:py-28 bg-slate-100/40 dark:bg-[#070a12]/80 transition-colors duration-300 overflow-hidden">
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">

        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-700 dark:text-indigo-300 text-xs font-semibold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Engineer Profile</span>
          </div>
          <h2 className="font-heading font-extrabold text-3xl sm:text-5xl text-slate-900 dark:text-white tracking-tight">
            Engineering from Silicon Logic to <span className="bg-gradient-to-r from-indigo-600 via-sky-600 to-cyan-600 dark:from-indigo-400 dark:via-sky-300 dark:to-cyan-300 bg-clip-text text-transparent">Intelligent Control</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl font-normal leading-relaxed">
            Electronics &amp; Communication Engineering undergraduate at IIIT Sri City bridging digital VLSI hardware, embedded robotics, and applied deep learning.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6">

          {/* Card 1: Main Story (8 Columns) */}
          <div className="md:col-span-8 rounded-3xl glass-panel p-6 sm:p-8 flex flex-col justify-between glass-panel-hover">
            <div>
              <div className="flex items-center gap-3 mb-5">
                <div className="p-2.5 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-600 dark:text-indigo-400">
                  <Cpu className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-xl text-slate-900 dark:text-white">The Engineering Journey</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Hardware architecture, closed-loop control, and neural networks</p>
                </div>
              </div>

              <div className="space-y-4 text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed font-normal">
                <p>
                  I am an Electronics &amp; Communication Engineering undergraduate at the{' '}
                  <strong className="text-slate-900 dark:text-white font-semibold">Indian Institute of Information Technology, Sri City</strong>{' '}
                  with a <strong className="text-slate-900 dark:text-white font-semibold">9.05 / 10 CGPA</strong> (up to Semester II).
                  My academic work centers on digital hardware architecture—designing synthesizable Verilog RTL modules, verifying waveforms in GTKWave and Xilinx Vivado, and working on an ongoing undergraduate VLSI Design project under <strong className="text-slate-900 dark:text-white font-semibold">Dr. V. Ramesh Kumar</strong>.
                </p>
                <p>
                  Beyond simulation, I build real-world embedded systems and autonomous robots—from a 100 Hz PID self-balancing robot on ESP32-S3 to leading Team A&apos;s hardware integration on a rocker-bogie agricultural rover. On the software side, I explore deep learning with TensorFlow/Keras across image classification, CNN vs. ANN benchmarking, and tabular modeling, while serving on the Executive Committee of ConnexIon&apos;s VLSI Sub-Committee.
                </p>
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-slate-200 dark:border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400 font-mono">
                <span className="w-2 h-2 rounded-full bg-emerald-500 dark:bg-emerald-400" />
                <span>VLSI &amp; RTL • Embedded PID • Deep Learning</span>
              </div>
              <a
                href="#silicon-lab"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 dark:hover:text-indigo-300 transition"
              >
                <span>Test Interactive ALU</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Card 2: Academic Rigor & Ongoing Project (4 Columns) */}
          <div className="md:col-span-4 rounded-3xl glass-panel p-6 sm:p-8 flex flex-col justify-between glass-panel-hover">
            <div>
              <div className="flex items-center gap-3 mb-5">
                <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-600 dark:text-cyan-400">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-lg text-slate-900 dark:text-white">Academic Snapshot</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">IIIT Sri City &amp; honors</p>
                </div>
              </div>

              <div className="space-y-3 text-xs text-slate-600 dark:text-slate-300">
                <div className="p-3 rounded-2xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/[0.06]">
                  <span className="text-[11px] text-slate-500 dark:text-slate-400 uppercase font-mono block">IIIT Sri City (2025–2029)</span>
                  <span className="text-sm font-semibold text-slate-900 dark:text-white block mt-0.5">CGPA: 9.05 / 10</span>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400">B.Tech ECE • up to Sem II</span>
                </div>

                <div className="p-3 rounded-2xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/[0.06]">
                  <span className="text-[11px] text-slate-500 dark:text-slate-400 uppercase font-mono block">Intermediate (MPC)</span>
                  <span className="text-sm font-semibold text-cyan-600 dark:text-cyan-300 block mt-0.5">994 / 1000 (99.4%)</span>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400">Narayana Junior College • 2025</span>
                </div>

                <div className="p-3 rounded-2xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/[0.06]">
                  <span className="text-[11px] text-slate-500 dark:text-slate-400 uppercase font-mono block">SSC (2023)</span>
                  <span className="text-sm font-semibold text-emerald-600 dark:text-emerald-400 block mt-0.5">587 / 600 (97.8%)</span>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400">Secondary School Certificate</span>
                </div>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-slate-200 dark:border-white/[0.08] text-xs text-slate-500 dark:text-slate-400 font-medium">
              JEE Advanced 2025 Qualified
            </div>
          </div>

          {/* Card 3: Ongoing Academic Project Spotlight (12 Columns) */}
          <div className="md:col-span-12 rounded-3xl glass-panel p-6 sm:p-8 border-cyan-500/20 dark:border-cyan-500/20 glass-panel-hover">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-start gap-3.5">
                <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-600 dark:text-cyan-400 flex-shrink-0 mt-0.5">
                  <BookOpen className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span className="text-[11px] font-mono uppercase font-semibold text-cyan-700 dark:text-cyan-300">
                      Academic Project
                    </span>
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 text-[10px] font-mono font-semibold">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400 animate-pulse" />
                      {academicProjectData.status}
                    </span>
                  </div>
                  <h3 className="font-heading font-bold text-lg sm:text-xl text-slate-900 dark:text-white">
                    {academicProjectData.title} — <span className="text-slate-600 dark:text-slate-300 font-semibold">{academicProjectData.domain}</span>
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1.5 max-w-3xl leading-relaxed">
                    {academicProjectData.highlights.join(' ')}
                  </p>
                </div>
              </div>

              <div className="flex-shrink-0 md:text-right px-4 py-2.5 rounded-2xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/[0.06]">
                <span className="text-[10px] uppercase font-mono text-slate-500 dark:text-slate-400 block">Faculty Mentor</span>
                <span className="text-sm font-semibold text-slate-900 dark:text-white">{academicProjectData.mentor}</span>
                <span className="text-[11px] text-slate-500 dark:text-slate-400 block">{academicProjectData.institution}</span>
              </div>
            </div>
          </div>

          {/* Card 4: Four Pillars of Specialization (12 Columns) */}
          <div className="md:col-span-12 rounded-3xl glass-panel p-6 sm:p-8 glass-panel-hover">
            <h4 className="font-heading font-bold text-base text-slate-900 dark:text-white mb-6 flex items-center gap-2">
              <Zap className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
              <span>Core Engineering Pillars</span>
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/[0.06] hover:border-indigo-400/40 transition">
                <div className="p-2 w-fit rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 mb-3">
                  <Cpu className="w-4 h-4" />
                </div>
                <h5 className="font-heading font-bold text-sm text-slate-900 dark:text-white">Digital VLSI &amp; RTL</h5>
                <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  Verilog HDL, modular ALU design, testbench verification, GTKWave timing analysis, and Xilinx Vivado.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/[0.06] hover:border-amber-400/40 transition">
                <div className="p-2 w-fit rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 mb-3">
                  <Bot className="w-4 h-4" />
                </div>
                <h5 className="font-heading font-bold text-sm text-slate-900 dark:text-white">Embedded &amp; PID Control</h5>
                <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  ESP32-S3, MPU6050 IMU fusion, 100 Hz PID loops, Raspberry Pi, OpenCV, and motor driver integration.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/[0.06] hover:border-cyan-400/40 transition">
                <div className="p-2 w-fit rounded-xl bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 mb-3">
                  <Brain className="w-4 h-4" />
                </div>
                <h5 className="font-heading font-bold text-sm text-slate-900 dark:text-white">ML &amp; Deep Learning</h5>
                <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  MobileNetV2 transfer learning, 2D CNN vs. ANN benchmarking on MNIST, and tabular neural networks.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/[0.06] hover:border-emerald-400/40 transition">
                <div className="p-2 w-fit rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 mb-3">
                  <Users className="w-4 h-4" />
                </div>
                <h5 className="font-heading font-bold text-sm text-slate-900 dark:text-white">Hardware Leadership</h5>
                <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  VLSI Sub-Committee Exec at ConnexIon, hackathon co-organizer, and hardware lead across team builds.
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
