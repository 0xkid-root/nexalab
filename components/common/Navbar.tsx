'use client';

import { Menu, X, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { useState, useEffect } from 'react';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('#home');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Track active section
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(`#${e.target.id}`);
        });
      },
      { threshold: 0.5 }
    );
    NAV_LINKS.forEach(({ href }) => {
      const el = document.querySelector(href);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{
          background: scrolled
            ? 'rgba(248,250,255,0.85)'
            : 'transparent',
          backdropFilter: scrolled ? 'blur(16px) saturate(1.8)' : 'none',
          WebkitBackdropFilter: scrolled ? 'blur(16px) saturate(1.8)' : 'none',
          borderBottom: scrolled ? '0.5px solid rgba(37,99,235,0.1)' : '0.5px solid transparent',
          boxShadow: scrolled ? '0 4px 32px rgba(37,99,235,0.06)' : 'none',
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">

            {/* Logo */}
            <Link href="/" className="flex items-center gap-2.5 group">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-sm font-bold relative overflow-hidden transition-transform duration-200 group-hover:scale-105"
                style={{ background: 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)' }}
              >
                <span
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)' }}
                />
                <span className="relative z-10">NL</span>
              </div>
              <span
                className="font-bold text-lg tracking-tight transition-colors duration-200"
                style={{ color: '#0f172a', letterSpacing: '-0.02em' }}
              >
                NexaLab
              </span>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-1">
              {NAV_LINKS.map((link) => {
                const isActive = active === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setActive(link.href)}
                    className="relative px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 group"
                    style={{
                      color: isActive ? '#2563eb' : '#475569',
                      background: isActive ? 'rgba(37,99,235,0.07)' : 'transparent',
                    }}
                  >
                    {/* Hover background */}
                    <span
                      className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                      style={{ background: 'rgba(37,99,235,0.05)' }}
                    />
                    <span className="relative">{link.label}</span>

                    {/* Active indicator dot */}
                    {isActive && (
                      <span
                        className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full"
                        style={{ background: '#2563eb' }}
                      />
                    )}
                  </Link>
                );
              })}
            </div>

            {/* Desktop CTA */}
            <div className="hidden md:flex items-center gap-3">
              <Link
                href="#contact"
                className="get-started-btn inline-flex items-center gap-1.5 px-5 py-2 rounded-xl text-sm font-semibold text-white transition-all duration-200"
                style={{ background: 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)' }}
              >
                Get Started
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
            </div>

            {/* Mobile toggle */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden w-9 h-9 flex items-center justify-center rounded-lg transition-all duration-200"
              style={{
                color: '#475569',
                background: isOpen ? 'rgba(37,99,235,0.07)' : 'transparent',
                border: '0.5px solid',
                borderColor: isOpen ? 'rgba(37,99,235,0.2)' : 'rgba(71,85,105,0.15)',
              }}
              aria-label="Toggle menu"
            >
              <span
                className="transition-all duration-300"
                style={{ transform: isOpen ? 'rotate(90deg)' : 'rotate(0deg)', display: 'block' }}
              >
                {isOpen ? <X size={18} /> : <Menu size={18} />}
              </span>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile drawer */}
      <div
        className="fixed inset-0 z-40 md:hidden transition-all duration-300 pointer-events-none"
        style={{ opacity: isOpen ? 1 : 0 }}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 pointer-events-auto"
          style={{ background: 'rgba(15,23,42,0.3)', backdropFilter: 'blur(4px)' }}
          onClick={() => setIsOpen(false)}
        />

        {/* Drawer panel */}
        <div
          className="absolute top-0 right-0 h-full w-72 pointer-events-auto transition-transform duration-300 flex flex-col"
          style={{
            background: 'rgba(248,250,255,0.97)',
            backdropFilter: 'blur(20px)',
            borderLeft: '0.5px solid rgba(37,99,235,0.12)',
            transform: isOpen ? 'translateX(0)' : 'translateX(100%)',
            boxShadow: '-8px 0 40px rgba(37,99,235,0.08)',
          }}
        >
          {/* Drawer header */}
          <div
            className="flex items-center justify-between px-6 h-16"
            style={{ borderBottom: '0.5px solid rgba(37,99,235,0.08)' }}
          >
            <span className="font-bold text-lg" style={{ color: '#0f172a', letterSpacing: '-0.02em' }}>
              Menu
            </span>
            <button
              onClick={() => setIsOpen(false)}
              className="w-8 h-8 flex items-center justify-center rounded-lg"
              style={{ color: '#64748b', background: 'rgba(37,99,235,0.06)' }}
            >
              <X size={16} />
            </button>
          </div>

          {/* Drawer links */}
          <div className="flex-1 px-4 py-6 space-y-1">
            {NAV_LINKS.map((link, i) => {
              const isActive = active === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => { setActive(link.href); setIsOpen(false); }}
                  className="flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200"
                  style={{
                    color: isActive ? '#2563eb' : '#475569',
                    background: isActive ? 'rgba(37,99,235,0.07)' : 'transparent',
                    animationDelay: `${i * 50}ms`,
                    borderLeft: isActive ? '2px solid #2563eb' : '2px solid transparent',
                  }}
                >
                  {link.label}
                  {isActive && <span className="w-1.5 h-1.5 rounded-full" style={{ background: '#2563eb' }} />}
                </Link>
              );
            })}
          </div>

          {/* Drawer footer CTA */}
          <div className="px-4 pb-8 space-y-3">
            <div
              className="w-full h-px"
              style={{ background: 'rgba(37,99,235,0.08)', marginBottom: 16 }}
            />
            <Link
              href="#contact"
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-center gap-2 w-full px-5 py-3 rounded-xl text-sm font-semibold text-white"
              style={{ background: 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)' }}
            >
              Get Started
              <ArrowRight className="h-4 w-4" />
            </Link>

          </div>
        </div>
      </div>

      <style>{`
        .get-started-btn {
          position: relative;
          overflow: hidden;
          box-shadow: 0 2px 12px rgba(37,99,235,0.25);
        }
        .get-started-btn::before {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(180deg, rgba(255,255,255,0.12) 0%, transparent 100%);
        }
        .get-started-btn:hover {
          transform: translateY(-1px);
          box-shadow: 0 6px 20px rgba(37,99,235,0.38);
        }
        .get-started-btn:active {
          transform: scale(0.98);
        }
      `}</style>
    </>
  );
}