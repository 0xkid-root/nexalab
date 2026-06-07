'use client';

import { PROCESS_STEPS } from '@/constants/content';
import { ArrowRight, ArrowDown } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

export default function Process() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % PROCESS_STEPS.length);
    }, 2200);
    return () => clearInterval(interval);
  }, [isVisible]);

  return (
    <section ref={sectionRef} className="py-24 bg-background relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-16">
          <div className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-border bg-muted text-xs font-medium uppercase tracking-widest text-muted-foreground mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB]" />
              Our Methodology
            </span>
            <h2 className="text-4xl lg:text-[3rem] font-extrabold tracking-tight text-foreground leading-tight">
              How We <span className="text-[#2563EB]">Work</span>
            </h2>
          </div>
          <p className={`text-[15px] text-muted-foreground max-w-sm leading-relaxed lg:text-right transition-all duration-700 delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
            A transparent, data-driven approach to delivering exceptional digital solutions.
          </p>
        </div>

        {/* DESKTOP BENTO */}
        <div className="hidden lg:grid grid-cols-12 grid-rows-2 gap-4">

          {/* Step 01 — tall left */}
          <div
            className={`col-span-3 row-span-2 group relative rounded-xl border overflow-hidden flex flex-col justify-between p-8 transition-all duration-700 cursor-pointer ${
              activeStep === 0 ? 'border-[#2563EB]/60 bg-[#2563EB]/5' : 'border-border bg-card hover:border-[#2563EB]/30'
            } ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
            style={{ transitionDelay: '200ms' }}
            onMouseEnter={() => setActiveStep(0)}
          >
            <div
              className="absolute inset-0 opacity-[0.03] pointer-events-none"
              style={{
                backgroundImage: 'linear-gradient(var(--foreground) 1px,transparent 1px),linear-gradient(90deg,var(--foreground) 1px,transparent 1px)',
                backgroundSize: '28px 28px',
              }}
            />
            <span className="absolute bottom-5 right-6 text-[90px] font-extrabold leading-none text-foreground opacity-[0.04] select-none pointer-events-none">01</span>
            <div>
              <span className={`inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-6 transition-colors ${
                activeStep === 0 ? 'bg-[#2563EB] text-white' : 'bg-muted text-muted-foreground'
              }`}>Step 01</span>
              <h3 className="text-xl font-extrabold tracking-tight text-foreground mb-3 leading-snug">{PROCESS_STEPS[0].title}</h3>
              <p className="text-[13px] text-muted-foreground leading-relaxed">{PROCESS_STEPS[0].description}</p>
            </div>
            <div className={`flex items-center gap-1.5 text-[12px] font-medium transition-all duration-200 ${
              activeStep === 0 ? 'text-[#2563EB] translate-x-0 opacity-100' : 'text-muted-foreground -translate-x-2 opacity-0'
            }`}>
              <ArrowRight size={13} /> Next phase
            </div>
          </div>

          {/* Step 02 — wide top */}
          <div
            className={`col-span-6 row-span-1 group relative rounded-xl border overflow-hidden flex flex-col justify-between p-7 transition-all duration-700 cursor-pointer ${
              activeStep === 1 ? 'border-[#2563EB]/60 bg-[#2563EB]/5' : 'border-border bg-card hover:border-[#2563EB]/30'
            } ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
            style={{ transitionDelay: '300ms' }}
            onMouseEnter={() => setActiveStep(1)}
          >
            <span className="absolute top-3 right-5 text-[52px] font-extrabold leading-none text-foreground opacity-[0.03] select-none pointer-events-none">02</span>
            <span className={`inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-widest px-3 py-1 rounded-full self-start mb-4 transition-colors ${
              activeStep === 1 ? 'bg-[#2563EB] text-white' : 'bg-muted text-muted-foreground'
            }`}>Step 02</span>
            <div>
              <h3 className="text-lg font-extrabold tracking-tight text-foreground mb-2">{PROCESS_STEPS[1].title}</h3>
              <p className="text-[13px] text-muted-foreground leading-relaxed">{PROCESS_STEPS[1].description}</p>
            </div>
          </div>

          {/* Step 03 — narrow top right */}
          <div
            className={`col-span-3 row-span-1 group relative rounded-xl border overflow-hidden flex flex-col justify-between p-7 transition-all duration-700 cursor-pointer ${
              activeStep === 2 ? 'border-[#2563EB]/60 bg-[#2563EB]/5' : 'border-border bg-card hover:border-[#2563EB]/30'
            } ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
            style={{ transitionDelay: '400ms' }}
            onMouseEnter={() => setActiveStep(2)}
          >
            <span className="absolute top-3 right-4 text-[52px] font-extrabold leading-none text-foreground opacity-[0.03] select-none pointer-events-none">03</span>
            <span className={`inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-widest px-3 py-1 rounded-full self-start mb-4 transition-colors ${
              activeStep === 2 ? 'bg-[#2563EB] text-white' : 'bg-muted text-muted-foreground'
            }`}>Step 03</span>
            <div>
              <h3 className="text-[15px] font-extrabold tracking-tight text-foreground mb-2">{PROCESS_STEPS[2].title}</h3>
              <p className="text-[12px] text-muted-foreground leading-relaxed">{PROCESS_STEPS[2].description}</p>
            </div>
          </div>

          {/* Step 04 — wide bottom */}
          <div
            className={`col-span-6 row-span-1 group relative rounded-xl border overflow-hidden flex flex-col justify-between p-7 transition-all duration-700 cursor-pointer ${
              activeStep === 3 ? 'border-[#2563EB]/60 bg-[#2563EB]/5' : 'border-border bg-card hover:border-[#2563EB]/30'
            } ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
            style={{ transitionDelay: '500ms' }}
            onMouseEnter={() => setActiveStep(3)}
          >
            <span className="absolute top-3 right-5 text-[52px] font-extrabold leading-none text-foreground opacity-[0.03] select-none pointer-events-none">04</span>
            <div className="flex items-start justify-between">
              <span className={`inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-widest px-3 py-1 rounded-full transition-colors ${
                activeStep === 3 ? 'bg-[#2563EB] text-white' : 'bg-muted text-muted-foreground'
              }`}>Step 04</span>
              <div className="flex items-center gap-1.5">
                {PROCESS_STEPS.map((_, i) => (
                  <span key={i} className={`block rounded-full transition-all duration-300 ${
                    i === activeStep ? 'w-4 h-1.5 bg-[#2563EB]' : 'w-1.5 h-1.5 bg-border'
                  }`} />
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-lg font-extrabold tracking-tight text-foreground mb-2">{PROCESS_STEPS[3].title}</h3>
              <p className="text-[13px] text-muted-foreground leading-relaxed">{PROCESS_STEPS[3].description}</p>
            </div>
          </div>

          {/* Stat card */}
          <div
            className={`col-span-3 row-span-1 relative rounded-xl border border-[#2563EB]/20 bg-[#2563EB]/5 overflow-hidden flex flex-col items-center justify-center p-7 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '600ms' }}
          >
            <span className="text-[42px] font-extrabold text-[#2563EB] leading-none tracking-tight">100%</span>
            <span className="text-[11px] uppercase tracking-widest text-[#2563EB]/70 font-medium mt-1 text-center">On-time delivery</span>
            <button className="mt-5 inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[12px] font-medium transition-colors">
              Start now <ArrowRight size={12} />
            </button>
          </div>
        </div>

        {/* MOBILE vertical timeline */}
        <div className="lg:hidden space-y-3">
          {PROCESS_STEPS.map((step, index) => (
            <div
              key={step.number}
              className={`relative transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: `${200 + index * 100}ms` }}
            >
              <div className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className={`w-9 h-9 rounded-lg flex items-center justify-center text-[12px] font-extrabold shrink-0 border transition-colors ${
                    activeStep === index ? 'bg-[#2563EB] border-[#2563EB] text-white' : 'bg-muted border-border text-muted-foreground'
                  }`}>
                    {String(step.number).padStart(2, '0')}
                  </div>
                  {index < PROCESS_STEPS.length - 1 && <div className="w-px flex-1 mt-2 bg-border" />}
                </div>
                <div
                  className={`flex-1 rounded-xl border p-5 mb-3 transition-colors cursor-pointer ${
                    activeStep === index ? 'border-[#2563EB]/50 bg-[#2563EB]/5' : 'border-border bg-card'
                  }`}
                  onClick={() => setActiveStep(index)}
                >
                  <h3 className="text-[15px] font-bold text-foreground mb-1">{step.title}</h3>
                  <p className="text-[13px] text-muted-foreground leading-relaxed">{step.description}</p>
                  {index < PROCESS_STEPS.length - 1 && (
                    <div className={`mt-3 flex items-center gap-1 text-[12px] font-medium transition-all ${
                      activeStep === index ? 'text-[#2563EB]' : 'text-muted-foreground'
                    }`}>
                      <ArrowDown size={12} /> Continue
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
          <div className="rounded-xl border border-[#2563EB]/20 bg-[#2563EB]/5 p-5 flex items-center justify-between mt-2">
            <div>
              <p className="text-[20px] font-extrabold text-[#2563EB] leading-none">100%</p>
              <p className="text-[11px] uppercase tracking-widest text-[#2563EB]/70 mt-0.5">On-time delivery</p>
            </div>
            <button className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[12px] font-medium transition-colors">
              Start now <ArrowRight size={12} />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}