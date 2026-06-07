import Link from 'next/link';
import { Mail, Phone, MapPin, MessageCircle } from 'lucide-react';

const FOOTER_LINKS = [
  {
    title: 'Product',
    links: [
      { label: 'Services', href: '#' },
      { label: 'Portfolio', href: '#' },
      { label: 'Pricing', href: '#' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Us', href: '#' },
      { label: 'Blog', href: '#' },
      { label: 'Careers', href: '#' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy Policy', href: '#' },
      { label: 'Terms of Service', href: '#' },
      { label: 'Cookie Policy', href: '#' },
    ],
  },
];

const CONTACT = [
  { icon: Mail,   value: 'hello@nexalab.com', href: 'mailto:hello@nexalab.com' },
  { icon: Phone,  value: '+1 (234) 567-890',  href: 'tel:+1234567890' },
  { icon: MapPin, value: 'San Francisco, CA', href: '#' },
];

const SOCIALS = [
  { icon: MapPin,        label: 'Twitter', href: '#' },
  { icon: MessageCircle,  label: 'Discord', href: '#' },
  { icon: MapPin,         label: 'GitHub',  href: '#' },
];

const STATS = [
  { number: '50+', label: 'Projects' },
  { number: '98%', label: 'Satisfaction' },
  { number: '6yr', label: 'Experience' },
];

const MARQUEE_ITEMS = [
  'Web Development', 'Mobile Apps', 'AI Solutions',
  'Enterprise Software', 'Cloud DevOps', 'UX Design', 'API Integration',
];

export default function Footer() {
  const marqueeText = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS]
    .map((item) => `${item}`)
    .join('  ·  ');

  return (
    <footer className="bg-foreground text-background overflow-hidden">

      {/* ── MARQUEE STRIP ── */}
      <div className="bg-[#2563EB] py-2.5 overflow-hidden whitespace-nowrap">
        <div className="inline-block animate-[marquee_20s_linear_infinite] text-[11px] font-semibold uppercase tracking-widest text-white/80">
          &nbsp;&nbsp;{marqueeText}&nbsp;&nbsp;{marqueeText}&nbsp;&nbsp;
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ── MAIN GRID ── */}
        <div className="grid grid-cols-1 lg:grid-cols-4 border-b border-white/[0.08] py-10 gap-0 divide-y lg:divide-y-0 lg:divide-x divide-white/[0.08]">

          {/* Brand col */}
          <div className="flex flex-col gap-5 pb-8 lg:pb-0 lg:pr-8">

            {/* Logo */}
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-lg bg-[#2563EB] flex items-center justify-center shrink-0">
                <span className="text-white font-extrabold text-sm">NL</span>
              </div>
              <span className="font-extrabold text-xl text-white tracking-tight">NexaLab</span>
            </div>

            <p className="text-[12px] text-white/38 leading-relaxed">
              Building scalable web apps, mobile apps, AI solutions, and custom software.
            </p>

            {/* Stats strip */}
            <div className="flex border border-white/[0.08] rounded-lg overflow-hidden">
              {STATS.map((stat, i) => (
                <div
                  key={stat.label}
                  className={`flex flex-col gap-0.5 px-4 py-3 flex-1 ${
                    i < STATS.length - 1 ? 'border-r border-white/[0.08]' : ''
                  }`}
                >
                  <span className="text-[17px] font-extrabold text-white leading-none">{stat.number}</span>
                  <span className="text-[10px] uppercase tracking-widest text-white/28">{stat.label}</span>
                </div>
              ))}
            </div>

            {/* Contact */}
            <div className="flex flex-col gap-2">
              {CONTACT.map(({ icon: Icon, value, href }) => (
                <a key={value} href={href} className="group flex items-center gap-2.5 w-fit">
                  <div className="w-7 h-7 rounded-md border border-white/10 group-hover:border-[#2563EB]/50 group-hover:bg-[#2563EB]/10 flex items-center justify-center transition-all shrink-0">
                    <Icon size={12} className="text-white/35 group-hover:text-[#2563EB] transition-colors" />
                  </div>
                  <span className="text-[12px] text-white/45 group-hover:text-white/80 transition-colors">
                    {value}
                  </span>
                </a>
              ))}
            </div>

            {/* Socials */}
            <div className="flex items-center gap-2">
              {SOCIALS.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-8 h-8 rounded-md border border-white/10 hover:border-[#2563EB]/50 hover:bg-[#2563EB]/10 flex items-center justify-center text-white/35 hover:text-[#2563EB] transition-all"
                >
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>

          {/* Nav cols */}
          {FOOTER_LINKS.map((section, i) => (
            <div key={section.title} className="flex flex-col gap-4 py-8 lg:py-0 lg:px-8">
              <h3 className="text-[11px] font-semibold uppercase tracking-widest text-white/25">
                {section.title}
              </h3>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="group inline-flex items-center gap-1.5 text-[13px] text-white/45 hover:text-white transition-colors"
                    >
                      <span className="w-0 group-hover:w-2 h-px bg-[#2563EB] transition-all duration-200 shrink-0" />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* ── BOTTOM BAR ── */}
        <div className="py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-[12px] text-white/25">
            © {new Date().getFullYear()} NexaLab. All rights reserved.
          </p>
          {/* progress dots */}
          <div className="flex items-center gap-1.5">
            <span className="w-4 h-1.5 rounded-full bg-[#2563EB] block" />
            <span className="w-1.5 h-1.5 rounded-full bg-white/20 block" />
            <span className="w-1.5 h-1.5 rounded-full bg-white/20 block" />
          </div>
          <p className="text-[12px] text-white/25">
            Crafted with care by the NexaLab team
          </p>
        </div>

      </div>
    </footer>
  );
}