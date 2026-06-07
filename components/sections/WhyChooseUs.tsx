'use client';

import { WHY_CHOOSE_US } from '@/constants/content';
import {
  Users, Award, Zap, Eye, TrendingUp, Headphones, ArrowRight,
} from 'lucide-react';

const ICON_MAP: Record<string, React.ReactNode> = {
  users: <Users size={20} />,
  award: <Award size={20} />,
  zap: <Zap size={20} />,
  eye: <Eye size={20} />,
  'trending-up': <TrendingUp size={20} />,
  headphones: <Headphones size={20} />,
};

export default function WhyChooseUs() {
  return (
    <section className="py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-14">
          <div>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-border bg-background text-xs font-medium uppercase tracking-widest text-muted-foreground mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB]" />
              Why Choose Us
            </span>
            <h2 className="text-4xl lg:text-[3rem] font-extrabold tracking-tight text-foreground leading-tight">
              What Sets Us <span className="text-[#2563EB]">Apart</span>
            </h2>
          </div>
          <p className="text-[15px] text-muted-foreground max-w-sm leading-relaxed lg:text-right">
            Expertise, innovation, and dedication — delivering results that consistently exceed expectations.
          </p>
        </div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">

          {/* Featured large card */}
          <div className="lg:col-span-5 row-span-2 group relative rounded-xl border border-border bg-card overflow-hidden p-8 flex flex-col justify-between min-h-[280px] hover:border-[#2563EB]/40 transition-colors duration-200">
            <div
              className="absolute inset-0 opacity-[0.03] pointer-events-none"
              style={{
                backgroundImage:
                  'linear-gradient(var(--foreground) 1px,transparent 1px),linear-gradient(90deg,var(--foreground) 1px,transparent 1px)',
                backgroundSize: '32px 32px',
              }}
            />
            <span className="absolute bottom-4 right-6 text-[80px] font-extrabold leading-none text-foreground opacity-[0.03] group-hover:opacity-[0.06] transition-opacity select-none pointer-events-none">
              01
            </span>
            <div className="inline-flex items-center justify-center w-11 h-11 rounded-lg border border-border bg-muted text-muted-foreground group-hover:bg-[#2563EB] group-hover:border-[#2563EB] group-hover:text-white transition-all duration-200 mb-6">
              {ICON_MAP[WHY_CHOOSE_US[0].icon]}
            </div>
            <div>
              <h3 className="text-xl font-extrabold tracking-tight text-foreground mb-3">
                {WHY_CHOOSE_US[0].title}
              </h3>
              <p className="text-[13px] text-muted-foreground leading-relaxed mb-5">
                {WHY_CHOOSE_US[0].description}
              </p>
              <div className="flex items-center gap-1.5 text-[#2563EB] text-[12px] font-medium opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200">
                <ArrowRight size={13} /> Learn more
              </div>
            </div>
          </div>

          {/* 2 medium cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {WHY_CHOOSE_US.slice(1, 3).map((item, i) => (
              <div
                key={item.id}
                className="group relative rounded-xl border border-border bg-card overflow-hidden p-7 flex flex-col justify-between hover:border-[#2563EB]/40 transition-colors duration-200"
              >
                <span className="absolute top-3 right-4 text-[52px] font-extrabold leading-none text-foreground opacity-[0.03] group-hover:opacity-[0.06] transition-opacity select-none pointer-events-none">
                  {String(i + 2).padStart(2, '0')}
                </span>
                <div className="inline-flex items-center justify-center w-11 h-11 rounded-lg border border-border bg-muted text-muted-foreground group-hover:bg-[#2563EB] group-hover:border-[#2563EB] group-hover:text-white transition-all duration-200 mb-5">
                  {ICON_MAP[item.icon]}
                </div>
                <div>
                  <h3 className="text-[15px] font-bold tracking-tight text-foreground mb-2">{item.title}</h3>
                  <p className="text-[13px] text-muted-foreground leading-relaxed mb-4">{item.description}</p>
                  <div className="flex items-center gap-1.5 text-[#2563EB] text-[12px] font-medium opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200">
                    <ArrowRight size={13} /> Learn more
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom 3 cards */}
          {WHY_CHOOSE_US.slice(3).map((item, i) => (
            <div
              key={item.id}
              className="lg:col-span-4 group relative rounded-xl border border-border bg-card overflow-hidden p-7 flex flex-col justify-between hover:border-[#2563EB]/40 transition-colors duration-200"
            >
              <span className="absolute top-3 right-4 text-[52px] font-extrabold leading-none text-foreground opacity-[0.03] group-hover:opacity-[0.06] transition-opacity select-none pointer-events-none">
                {String(i + 4).padStart(2, '0')}
              </span>
              <div className="inline-flex items-center justify-center w-11 h-11 rounded-lg border border-border bg-muted text-muted-foreground group-hover:bg-[#2563EB] group-hover:border-[#2563EB] group-hover:text-white transition-all duration-200 mb-5">
                {ICON_MAP[item.icon]}
              </div>
              <div>
                <h3 className="text-[15px] font-bold tracking-tight text-foreground mb-2">{item.title}</h3>
                <p className="text-[13px] text-muted-foreground leading-relaxed mb-4">{item.description}</p>
                <div className="flex items-center gap-1.5 text-[#2563EB] text-[12px] font-medium opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200">
                  <ArrowRight size={13} /> Learn more
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom accent bar */}
        <div className="mt-8 p-5 rounded-xl border border-[#2563EB]/20 bg-[#2563EB]/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[13px] text-muted-foreground text-center sm:text-left">
            Trusted by <span className="font-semibold text-foreground">50+ companies</span> worldwide — from startups to enterprise.
          </p>
          <button className="inline-flex items-center gap-2 px-5 py-2 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[13px] font-medium transition-colors duration-150 shrink-0">
            Start a project <ArrowRight size={14} />
          </button>
        </div>

      </div>
    </section>
  );
}