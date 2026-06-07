import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export default function CTA() {
  return (
    <section className="py-20 bg-gradient-to-r from-primary to-primary/80 text-white relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-white/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <h2 className="text-4xl lg:text-5xl font-bold mb-6">
          Ready to Build Your Next Digital Product?
        </h2>

        <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed">
          Let&apos;s discuss your project and explore how we can help you achieve your business goals through innovative digital solutions.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            size="lg"
            className="bg-white hover:bg-gray-100 text-primary font-semibold"
          >
            Start Your Project <ArrowRight className="ml-2" size={18} />
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-white text-white hover:bg-white/10"
          >
            Schedule a Call
          </Button>
        </div>

        <div className="mt-12 pt-12 border-t border-white/20">
          <p className="text-white/80 mb-4">
            Have questions? We&apos;re here to help
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center text-sm">
            <a href="mailto:hello@nexalab.com" className="hover:text-white/100 transition-opacity">
              hello@nexalab.com
            </a>
            <a href="tel:+1234567890" className="hover:text-white/100 transition-opacity">
              +1 (234) 567-890
            </a>
            <a href="#" className="hover:text-white/100 transition-opacity">
              Schedule Demo
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
