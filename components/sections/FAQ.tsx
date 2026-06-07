'use client';

import { FAQ } from '@/constants/content';
import { ChevronDown } from 'lucide-react';
import { useState } from 'react';

export default function FAQSection() {
  const [openId, setOpenId] = useState<number | null>(1);

  return (
    <section className="py-20 bg-background">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
            FAQ
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-muted-foreground">
            Find answers to common questions about our services and process.
          </p>
        </div>

        {/* FAQ Items */}
        <div className="space-y-4">
          {FAQ.map((item) => (
            <div
              key={item.id}
              className="border border-border rounded-lg overflow-hidden transition-all"
            >
              <button
                onClick={() => setOpenId(openId === item.id ? null : item.id)}
                className="w-full px-6 py-4 flex items-center justify-between hover:bg-muted transition-colors text-left"
              >
                <h3 className="font-semibold text-foreground text-lg">
                  {item.question}
                </h3>
                <ChevronDown
                  size={20}
                  className={`text-primary flex-shrink-0 transition-transform ${
                    openId === item.id ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {openId === item.id && (
                <div className="px-6 py-4 bg-muted/50 border-t border-border">
                  <p className="text-muted-foreground leading-relaxed">
                    {item.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Contact CTA */}
        {/* <div className="mt-12 p-8 rounded-xl bg-muted text-center">
          <h3 className="text-xl font-bold text-foreground mb-2">
            Didn&apos;t find the answer?
          </h3>
          <p className="text-muted-foreground mb-4">
            Get in touch with our team for more information.
          </p>
          <button className="px-6 py-2 bg-primary hover:bg-primary/90 text-white rounded-lg font-medium transition-colors">
            Contact Us
          </button>
        </div> */}
      </div>
    </section>
  );
}
