import { TECH_STACK } from '@/constants/content';

export default function TechStack() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
            Tech Stack
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Our Technology Arsenal
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We use the latest and most reliable technologies to build scalable, performant solutions.
          </p>
        </div>

        {/* Tech Stack Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {TECH_STACK.map((tech) => (
            <div
              key={tech}
              className="group p-6 rounded-lg border border-border bg-card hover:border-primary/50 hover:shadow-lg transition-all text-center cursor-pointer"
            >
              <span className="font-semibold text-foreground group-hover:text-primary transition-colors">
                {tech}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
