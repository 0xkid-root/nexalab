'use client';

import { SERVICES } from '@/constants/content';
import {
  Code,
  Smartphone,
  Briefcase,
  Zap,
  Shield,
  Cloud,
  ArrowRight,
} from 'lucide-react';

const ICON_MAP: Record<string, React.ReactNode> = {
  code: <Code size={20} />,
  smartphone: <Smartphone size={20} />,
  briefcase: <Briefcase size={20} />,
  zap: <Zap size={20} />,
  shield: <Shield size={20} />,
  cloud: <Cloud size={20} />,
};

const STATS = [
  { number: '200+', label: 'Projects Shipped' },
  { number: '98%', label: 'Client Satisfaction' },
  { number: '6+', label: 'Years Experience' },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-14">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-border bg-muted text-xs font-medium uppercase tracking-widest text-muted-foreground mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-primary" />
            Our Services
          </span>

          <h2 className="text-4xl lg:text-[3rem] font-extrabold tracking-tight leading-tight text-foreground mb-4">
            Solutions Built For{' '}
            <span className="text-primary">Growth</span>
          </h2>

          <p className="text-base text-muted-foreground max-w-xl mx-auto leading-relaxed">
            We help startups and enterprises design, develop, and scale
            modern digital products with cutting-edge technologies.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-border border border-border rounded-2xl overflow-hidden bg-card">
          {SERVICES.map((service, index) => (
            <div
              key={service.id}
              className="group relative p-8 hover:bg-muted/40 transition-all duration-300 overflow-hidden"
            >
              {/* Background Number */}
              <span className="absolute top-3 right-4 text-[60px] font-black leading-none text-primary/[0.04] group-hover:text-primary/[0.08] transition-all duration-300 select-none pointer-events-none">
                {String(index + 1).padStart(2, '0')}
              </span>

              {/* Icon */}
              <div className="mb-5 inline-flex items-center justify-center w-12 h-12 rounded-xl border border-border bg-muted text-muted-foreground group-hover:bg-primary group-hover:border-primary group-hover:text-white transition-all duration-300">
                {ICON_MAP[service.icon]}
              </div>

              {/* Title */}
              <h3 className="text-lg font-bold tracking-tight text-foreground mb-3">
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-sm text-muted-foreground leading-relaxed">
                {service.description}
              </p>

              {/* Learn More */}
              <div className="mt-5 flex items-center gap-2 text-primary text-sm font-medium opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                Learn More
                <ArrowRight size={14} />
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Stats + CTA */}
        <div className="mt-8 pt-6 border-t border-border flex flex-col lg:flex-row items-center justify-between gap-8">
          
          <div className="flex flex-wrap justify-center lg:justify-start gap-10">
            {STATS.map((stat) => (
              <div key={stat.label}>
                <div className="text-2xl font-extrabold text-foreground">
                  {stat.number}
                </div>
                <div className="text-xs uppercase tracking-widest text-muted-foreground mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          <button className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary hover:bg-primary/90 text-white text-sm font-medium transition-all duration-200 shadow-sm hover:shadow-md">
            Get a Free Quote
            <ArrowRight size={15} />
          </button>

        </div>
      </div>
    </section>
  );
}
