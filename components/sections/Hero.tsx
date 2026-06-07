import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import AnimatedWord from "./AnimatedWord";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background pt-24"
    >
      {/* Background Glow */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-40 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-primary/10 rounded-full blur-[120px]" />
        <div className="absolute -bottom-40 -left-40 w-[400px] h-[400px] bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -right-40 w-[400px] h-[400px] bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          

          {/* Heading */}
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-tight">
            Building Software
            <br />
            <span className="text-foreground">
              For <AnimatedWord />
            </span>
          </h1>

          {/* Description */}
          <p className="mt-8 text-lg md:text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
            We help startups and enterprises build scalable web applications,
            mobile apps, AI solutions, blockchain platforms, and custom software
            that accelerates business growth.
          </p>

          {/* CTA Buttons */}
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              size="lg"
              className="h-12 px-8 bg-primary hover:bg-primary/90"
            >
              Start Your Project
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>

            
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20 pt-10 border-t border-border">
            <div>
              <h3 className="text-3xl font-bold text-primary">50+</h3>
              <p className="text-muted-foreground mt-2 text-sm">
                Projects Delivered
              </p>
            </div>

            <div>
              <h3 className="text-3xl font-bold text-primary">20+</h3>
              <p className="text-muted-foreground mt-2 text-sm">
                Happy Clients
              </p>
            </div>

            <div>
              <h3 className="text-3xl font-bold text-primary">15+</h3>
              <p className="text-muted-foreground mt-2 text-sm">Technologies</p>
            </div>

            <div>
              <h3 className="text-3xl font-bold text-primary">5+</h3>
              <p className="text-muted-foreground mt-2 text-sm">
                Years Experience
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
