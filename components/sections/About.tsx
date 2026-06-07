import { Button } from '@/components/ui/button';
import { CheckCircle } from 'lucide-react';

const ABOUT_POINTS = [
  ' Experienced team with 10+ years in the industry',
  'Proven track record delivering 50+ successful projects',
  'Client-focused approach to problem solving',
  'Cutting-edge technology stack and methodologies'
];

export default function About() {
  return (
    <section id="about" className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left - Image Area */}
          <div className="relative hidden lg:block">
            <div className="aspect-square rounded-2xl overflow-hidden shadow-xl">
              <div className="w-full h-full bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
                <div className="text-center">
                  <div className="mb-4">
                    <img
                      src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&h=500&fit=crop"
                      alt="Team collaboration"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Card */}
            <div className="absolute -bottom-8 -right-8 bg-white rounded-xl shadow-2xl p-6 max-w-xs">
              <p className="text-sm text-muted-foreground mb-2">Since 2014</p>
              <h3 className="text-2xl font-bold text-foreground mb-2">
                10+ Years of Excellence
              </h3>
              <p className="text-sm text-muted-foreground">
                Building digital products that transform businesses worldwide.
              </p>
            </div>
          </div>

          {/* Right - Content */}
          <div className="space-y-8">
            <div>
              <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
                About Us
              </span>
              <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
                We Are a Full-Cycle Digital Product Agency
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                With a decade of experience, we&apos;ve partnered with startups and enterprises to build digital products that matter. Our team of expert developers, designers, and strategists work collaboratively to deliver solutions that exceed expectations.
              </p>
            </div>

            {/* About Points */}
            <div className="space-y-4">
              {ABOUT_POINTS.map((point, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle className="flex-shrink-0 text-primary mt-1" size={20} />
                  <span className="text-foreground font-medium">{point}</span>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div>
              <Button size="lg" className="bg-primary hover:bg-primary/90">
                Learn More About Our Team
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
