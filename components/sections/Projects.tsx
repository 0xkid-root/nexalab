import { PROJECTS } from '@/constants/content';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';

export default function Projects() {
  return (
    <section id="projects" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
            Featured Work
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Projects That Made Impact
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore our recent projects and see how we&apos;ve helped companies achieve their digital goals.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS.map((project) => (
            <div
              key={project.id}
              className="group cursor-pointer"
            >
              <div className="relative overflow-hidden rounded-xl mb-4 h-64 bg-muted">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                  <div className="bg-white rounded-full p-3">
                    <ArrowRight className="text-foreground" size={24} />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <span className="inline-block text-xs font-semibold text-primary uppercase tracking-wide">
                  {project.category}
                </span>
                <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {project.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* View All Link */}
        <div className="text-center mt-12">
          <button className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all">
            View All Projects <ArrowRight size={20} />
          </button>
        </div>
      </div>
    </section>
  );
}
