'use client';

import React from 'react';
import {
  Users,
  TrendingUp,
  Calendar,
  MapPin,
  Sparkles,
  CheckCircle2
} from 'lucide-react';
import { leadershipData } from '../data/portfolioData';

export default function Experience() {
  return (
    <section id="experience" className="relative py-20 sm:py-28 bg-slate-100/40 dark:bg-[#070a12]/90 transition-colors duration-300 overflow-hidden">
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">

        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-700 dark:text-indigo-300 text-xs font-semibold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Leadership &amp; Experience</span>
          </div>
          <h2 className="font-heading font-extrabold text-3xl sm:text-5xl text-slate-900 dark:text-white tracking-tight">
            Campus <span className="bg-gradient-to-r from-indigo-600 via-sky-600 to-cyan-600 dark:from-indigo-400 dark:via-sky-300 dark:to-cyan-300 bg-clip-text text-transparent">Leadership &amp; Impact</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl font-normal leading-relaxed">
            Leading technical communities, co-organizing hackathons, launching VLSI/Mechatronics initiatives, and contributing to financial research analytics at IIIT Sri City.
          </p>
        </div>

        {/* Experience Cards */}
        <div className="space-y-6">
          {leadershipData.map((org) => {
            const isTech = org.category === 'Technical Leadership';
            return (
              <div
                key={org.organization}
                className="rounded-3xl glass-panel p-6 sm:p-8 shadow-xl glass-panel-hover"
              >
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 pb-6 border-b border-slate-200 dark:border-white/[0.08]">
                  <div className="flex items-start gap-4">
                    <div className={`p-3 rounded-2xl flex-shrink-0 mt-1 border ${
                      isTech
                        ? 'bg-indigo-500/10 border-indigo-500/20 text-indigo-600 dark:text-indigo-400'
                        : 'bg-emerald-500/10 border-emerald-500/20 text-emerald-600 dark:text-emerald-400'
                    }`}>
                      {isTech ? <Users className="w-6 h-6" /> : <TrendingUp className="w-6 h-6" />}
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span className="text-[11px] font-mono uppercase font-semibold text-indigo-600 dark:text-indigo-400">
                          {org.category}
                        </span>
                      </div>
                      <h3 className="font-heading font-extrabold text-xl sm:text-2xl text-slate-900 dark:text-white">
                        {org.organization}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                        {org.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-row md:flex-col items-center md:items-end gap-3 md:gap-1 text-xs text-slate-500 dark:text-slate-400 font-mono flex-shrink-0">
                    <span className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-slate-100 dark:bg-white/[0.03] border border-slate-200 dark:border-white/[0.06] text-slate-700 dark:text-slate-300">
                      <Calendar className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                      <span>{org.period}</span>
                    </span>
                    <span className="flex items-center gap-1.5 mt-1">
                      <MapPin className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500" />
                      <span>{org.location}</span>
                    </span>
                  </div>
                </div>

                {/* Roles */}
                <div className="pt-6 space-y-5">
                  {org.roles.map((r) => (
                    <div
                      key={r.role}
                      className="relative pl-5 border-l-2 border-indigo-500/40 dark:border-indigo-400/40"
                    >
                      <span className="absolute -left-[5px] top-1.5 w-2 h-2 rounded-full bg-indigo-500 dark:bg-indigo-400" />
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-1.5">
                        <h4 className="font-heading font-bold text-base text-slate-900 dark:text-white">
                          {r.role}
                        </h4>
                        <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                          {r.period}
                        </span>
                      </div>
                      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {r.description}
                      </p>
                      {r.highlights && r.highlights.length > 0 && (
                        <div className="flex flex-wrap gap-2 mt-3">
                          {r.highlights.map((h) => (
                            <span
                              key={h}
                              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/[0.06] text-[11px] font-medium text-slate-700 dark:text-slate-300"
                            >
                              <CheckCircle2 className="w-3 h-3 text-cyan-600 dark:text-cyan-400 flex-shrink-0" />
                              {h}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
