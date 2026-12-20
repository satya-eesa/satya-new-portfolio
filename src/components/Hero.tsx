'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import {
  ArrowRight,
  Download,
  Sparkles,
  MapPin,
  CheckCircle2,
  Zap,
  Award,
  Copy,
  Check
} from 'lucide-react';
import { GithubIcon, LinkedinIcon, LeetCodeIcon } from './Icons';
import { personalInfo } from '../data/portfolioData';

export default function Hero() {
  const [activeTab, setActiveTab] = useState<'bio' | 'specs' | 'merit'>('bio');
  const [cardTilt, setCardTilt] = useState({ rx: 0, ry: 0 });
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCardMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rx = ((y / rect.height) - 0.5) * -10;
    const ry = ((x / rect.width) - 0.5) * 10;
    setCardTilt({ rx, ry });
  };

  const handleCardMouseLeave = () => {
    setCardTilt({ rx: 0, ry: 0 });
  };

  const handleCopyEmail = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(personalInfo.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <section id="home" className="relative pt-12 pb-20 sm:pt-20 sm:pb-28 overflow-hidden">
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">

          {/* Left Column: Story & Value Proposition */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">

            {/* Status Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-700 dark:text-indigo-300 text-xs font-medium mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500 dark:bg-emerald-400" />
              </span>
              <span>VLSI • Embedded Robotics • Deep Learning</span>
              <span className="text-slate-400 dark:text-slate-500">•</span>
              <span className="text-slate-600 dark:text-slate-400 font-mono text-[11px]">IIIT Sri City</span>
            </div>

            {/* Main Headline */}
            <h1 className="font-heading font-extrabold text-4xl sm:text-6xl lg:text-6xl text-slate-900 dark:text-white tracking-tight leading-[1.1] mb-6">
              Hi, I&apos;m <span className="bg-gradient-to-r from-indigo-600 via-sky-600 to-cyan-600 dark:from-indigo-400 dark:via-sky-300 dark:to-cyan-300 bg-clip-text text-transparent">Satya Eesa</span>
              <span className="block mt-2 text-3xl sm:text-5xl lg:text-[2.75rem] font-bold text-slate-800 dark:text-slate-200 leading-[1.15]">
                Digital VLSI, Embedded Robotics &amp; Deep Learning
              </span>
            </h1>

            {/* Subtitle / Bio */}
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300/90 leading-relaxed font-normal max-w-2xl mb-8">
              B.Tech ECE undergraduate at{' '}
              <strong className="text-slate-900 dark:text-white font-semibold">IIIT Sri City</strong>{' '}
              (<span className="font-semibold text-indigo-600 dark:text-indigo-400">CGPA 9.05/10</span>).
              Working on digital VLSI &amp; RTL design in Verilog HDL, building closed-loop robotics with ESP32-S3, Raspberry Pi, and PID control, and training neural network models with TensorFlow/Keras.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 sm:gap-4 mb-10 w-full sm:w-auto">
              <a
                href="#projects"
                className="btn-radiant inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm text-white shadow-lg shadow-indigo-500/25 w-full sm:w-auto"
              >
                <span>Explore Latest Projects</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#silicon-lab"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl font-semibold text-sm text-slate-800 dark:text-slate-200 bg-white dark:bg-white/[0.05] hover:bg-slate-100 dark:hover:bg-white/[0.09] border border-slate-200 dark:border-white/10 hover:border-indigo-400/40 transition shadow-sm w-full sm:w-auto"
              >
                <Zap className="w-4 h-4 text-cyan-500 dark:text-cyan-400" />
                <span>Try Silicon Lab</span>
              </a>

              <a
                href={personalInfo.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl font-semibold text-sm text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white bg-slate-100/80 dark:bg-transparent hover:bg-slate-200 dark:hover:bg-white/[0.04] border border-slate-200/80 dark:border-white/[0.08] hover:border-slate-300 dark:hover:border-white/20 transition w-full sm:w-auto"
              >
                <Download className="w-4 h-4 text-slate-500 dark:text-slate-400" />
                <span>Resume PDF</span>
              </a>
            </div>

            {/* Quick Proof Badges */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full pt-6 border-t border-slate-200 dark:border-white/[0.06]">
              <div className="flex flex-col">
                <span className="font-heading font-bold text-lg text-slate-900 dark:text-white">9.05 / 10</span>
                <span className="text-xs text-slate-500 dark:text-slate-400">IIIT Sri City CGPA</span>
              </div>
              <div className="flex flex-col">
                <span className="font-heading font-bold text-lg text-indigo-600 dark:text-indigo-400">4 Projects</span>
                <span className="text-xs text-slate-500 dark:text-slate-400">VLSI, Robotics &amp; DL</span>
              </div>
              <div className="flex flex-col">
                <span className="font-heading font-bold text-lg text-emerald-600 dark:text-emerald-400">98.97%</span>
                <span className="text-xs text-slate-500 dark:text-slate-400">MNIST 2D CNN Acc.</span>
              </div>
              <div className="flex flex-col">
                <span className="font-heading font-bold text-lg text-cyan-600 dark:text-cyan-400">7 Certs</span>
                <span className="text-xs text-slate-500 dark:text-slate-400">Intel, AWS, IBM &amp; More</span>
              </div>
            </div>

          </div>

          {/* Right Column: Interactive Identity Card */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-md">

              {/* Radiant Ambient Halo */}
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-indigo-500/20 via-cyan-500/15 to-violet-500/20 blur-2xl opacity-75 transition duration-1000" />

              {/* Main Glass Card */}
              <div
                onMouseMove={handleCardMouseMove}
                onMouseLeave={handleCardMouseLeave}
                style={{
                  transform: `perspective(1000px) rotateX(${cardTilt.rx}deg) rotateY(${cardTilt.ry}deg)`,
                  transition: 'transform 0.15s ease-out',
                }}
                className="relative rounded-3xl glass-panel p-6 sm:p-7 shadow-2xl"
              >

                {/* Header: Photo + Identity */}
                <div className="flex items-center gap-4 pb-6 border-b border-slate-200 dark:border-white/[0.08]">
                  <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden border-2 border-indigo-400/40 shadow-lg flex-shrink-0">
                    <Image
                      src="/images/Satya_sq_pic.png"
                      alt="Satya Eesa"
                      width={120}
                      height={120}
                      priority
                      className="object-cover w-full h-full scale-105 hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute bottom-1 right-1 p-0.5 rounded-full bg-white dark:bg-[#0a0e1a] border border-emerald-400/60">
                      <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 dark:bg-emerald-400 animate-pulse" />
                    </div>
                  </div>

                  <div className="flex flex-col min-w-0">
                    <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 dark:text-indigo-400 mb-1">
                      <Sparkles className="w-3.5 h-3.5 flex-shrink-0" />
                      <span className="truncate">VLSI Sub-Committee • ConnexIon</span>
                    </div>
                    <h3 className="font-heading font-bold text-xl text-slate-900 dark:text-white">Satya Eesa</h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1 mt-0.5">
                      <MapPin className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500 flex-shrink-0" />
                      IIIT Sri City, Andhra Pradesh
                    </p>

                    {/* Social links & Quick Copy */}
                    <div className="flex flex-wrap items-center gap-1.5 mt-2.5">
                      <a
                        href={personalInfo.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1.5 rounded-lg bg-slate-100 dark:bg-white/[0.05] hover:bg-slate-200 dark:hover:bg-white/[0.12] text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition"
                        aria-label="GitHub"
                      >
                        <GithubIcon className="w-3.5 h-3.5 fill-current" />
                      </a>
                      <a
                        href={personalInfo.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1.5 rounded-lg bg-slate-100 dark:bg-white/[0.05] hover:bg-slate-200 dark:hover:bg-white/[0.12] text-slate-700 dark:text-slate-300 hover:text-sky-600 dark:hover:text-sky-400 transition"
                        aria-label="LinkedIn"
                      >
                        <LinkedinIcon className="w-3.5 h-3.5 fill-current" />
                      </a>
                      <a
                        href={personalInfo.leetcode}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1.5 rounded-lg bg-slate-100 dark:bg-white/[0.05] hover:bg-slate-200 dark:hover:bg-white/[0.12] text-slate-700 dark:text-slate-300 hover:text-amber-600 dark:hover:text-amber-400 transition"
                        aria-label="LeetCode"
                      >
                        <LeetCodeIcon className="w-3.5 h-3.5" />
                      </a>
                      <button
                        onClick={handleCopyEmail}
                        className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-slate-100 dark:bg-white/[0.04] hover:bg-slate-200 dark:hover:bg-white/[0.08] border border-slate-200 dark:border-white/[0.06] text-[10px] text-slate-700 dark:text-slate-300 font-mono transition"
                        title="Click to copy email"
                      >
                        <span className="truncate max-w-[125px]">{personalInfo.email}</span>
                        {copiedEmail ? <Check className="w-3 h-3 text-emerald-500 dark:text-emerald-400 flex-shrink-0" /> : <Copy className="w-3 h-3 text-slate-400 flex-shrink-0" />}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Interactive Card Tabs */}
                <div className="flex items-center gap-1 my-5 p-1 rounded-xl bg-slate-100 dark:bg-black/40 border border-slate-200 dark:border-white/[0.06] text-xs font-medium">
                  <button
                    onClick={() => setActiveTab('bio')}
                    className={`flex-1 py-1.5 rounded-lg transition ${
                      activeTab === 'bio'
                        ? 'bg-indigo-600 text-white shadow'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    Core Focus
                  </button>
                  <button
                    onClick={() => setActiveTab('specs')}
                    className={`flex-1 py-1.5 rounded-lg transition ${
                      activeTab === 'specs'
                        ? 'bg-indigo-600 text-white shadow'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    Tech Stack
                  </button>
                  <button
                    onClick={() => setActiveTab('merit')}
                    className={`flex-1 py-1.5 rounded-lg transition ${
                      activeTab === 'merit'
                        ? 'bg-indigo-600 text-white shadow'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    Highlights
                  </button>
                </div>

                {/* Tab 1: Focus */}
                {activeTab === 'bio' && (
                  <div className="space-y-3 animate-in fade-in duration-200">
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      Working on an ongoing undergraduate VLSI Design project under Dr. V. Ramesh Kumar at IIIT Sri City while building closed-loop embedded robots and deep learning models.
                    </p>
                    <div className="grid grid-cols-2 gap-2 pt-1 font-mono text-[11px]">
                      <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/[0.06]">
                        <span className="text-slate-500 dark:text-slate-400 block text-[10px] uppercase font-sans">Silicon &amp; RTL</span>
                        <span className="text-cyan-600 dark:text-cyan-300 font-bold">Verilog &amp; Vivado</span>
                      </div>
                      <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/[0.06]">
                        <span className="text-slate-500 dark:text-slate-400 block text-[10px] uppercase font-sans">Control &amp; ML</span>
                        <span className="text-indigo-600 dark:text-indigo-300 font-bold">ESP32-S3 &amp; Keras</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Tab 2: Tech Stack Matrix */}
                {activeTab === 'specs' && (
                  <div className="space-y-2 animate-in fade-in duration-200 font-mono text-xs">
                    <div className="flex items-center justify-between p-2 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/[0.06]">
                      <span className="text-slate-500 dark:text-slate-400">VLSI / EDA</span>
                      <span className="text-slate-900 dark:text-white font-semibold">Verilog • GTKWave • Vivado</span>
                    </div>
                    <div className="flex items-center justify-between p-2 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/[0.06]">
                      <span className="text-slate-500 dark:text-slate-400">Embedded</span>
                      <span className="text-cyan-600 dark:text-cyan-300 font-semibold">ESP32-S3 • RPi • PID</span>
                    </div>
                    <div className="flex items-center justify-between p-2 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/[0.06]">
                      <span className="text-slate-500 dark:text-slate-400">ML / DL</span>
                      <span className="text-indigo-600 dark:text-indigo-300 font-semibold">TensorFlow • CNN • ANN</span>
                    </div>
                    <div className="flex items-center justify-between p-2 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/[0.06]">
                      <span className="text-slate-500 dark:text-slate-400">Languages</span>
                      <span className="text-emerald-600 dark:text-emerald-400 font-bold">C / C++ • Python • Verilog</span>
                    </div>
                  </div>
                )}

                {/* Tab 3: Highlights */}
                {activeTab === 'merit' && (
                  <div className="space-y-2.5 animate-in fade-in duration-200 text-xs">
                    <div className="flex items-start gap-2.5 p-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/[0.06]">
                      <Award className="w-4 h-4 text-amber-500 dark:text-amber-400 flex-shrink-0 mt-0.5" />
                      <div>
                        <span className="font-semibold text-slate-900 dark:text-white block">CGPA 9.05/10 • 99.4% Inter</span>
                        <span className="text-slate-500 dark:text-slate-400 text-[11px]">IIIT Sri City ECE (up to Sem II) &amp; 994/1000 MPC</span>
                      </div>
                    </div>
                    <div className="flex items-start gap-2.5 p-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/[0.06]">
                      <Award className="w-4 h-4 text-indigo-500 dark:text-indigo-400 flex-shrink-0 mt-0.5" />
                      <div>
                        <span className="font-semibold text-slate-900 dark:text-white block">JEE Advanced 2025 &amp; IDEAthon 2026</span>
                        <span className="text-slate-500 dark:text-slate-400 text-[11px]">Ratan Tata Innovation Hub, Tirupati &amp; IIIT Sri City</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Bottom Footer Pill */}
                <div className="mt-5 pt-4 border-t border-slate-200 dark:border-white/[0.08] flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 dark:text-emerald-400" />
                    Updated Dec 2026
                  </span>
                  <a
                    href="#contact"
                    className="text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 dark:hover:text-indigo-300 font-medium inline-flex items-center gap-1 transition"
                  >
                    Get in touch &rarr;
                  </a>
                </div>

              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
