import { motion } from "framer-motion";
import { Github, Code2, BookOpen, ExternalLink } from "lucide-react";

const projects = [
  {
    title: "School Management System",
    desc: "A comprehensive C school management system covering students, teachers, finances, exams, and attendance tracking.",
    icon: Code2,
    tags: ["C", "POP", "File Handling", "Console UI"],
    github: "https://github.com/hamzaahsan06/School-Management-System",
    image: "" // Add image path here later if you want
  },
  {
    title: "Library And Resource Management",
    desc: "A full-featured C++ console app for managing library resources across multiple user roles, with persistent CSV-based data storage.",
    icon: BookOpen,
    tags: ["C++", "OOP", "File Handling", "CSV", "Data Management"],
    github: "https://github.com/hamzaahsan06/Library-Resource-Management-System",
    image: "" 
  },
];

const PortfolioSection = () => {
  return (
    <section id="portfolio" className="section-padding py-20 relative overflow-hidden">
      {/* Subtle background glow to match premium portfolios */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-primary/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-3xl md:text-5xl font-bold mb-4 tracking-tight">
            Selected <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-muted-foreground text-xs md:text-sm max-w-md mx-auto text-balance">
            A collection of projects built through dedicated development hours and continuous learning. 
            Click on any project card to open its GitHub repository.
          </p>
        </motion.div>

        {/* Constrained 2-column grid so it looks perfect right now with 2 projects */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {projects.map((project, i) => {
            const Icon = project.icon;
            return (
              <motion.a
                key={i}
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.5 }}
                whileHover={{ y: -6 }}
                className="glass rounded-2xl overflow-hidden border border-white/5 flex flex-col h-full group cursor-pointer hover:border-primary/40 transition-all duration-300 shadow-xl shadow-background/20 block relative"
              >
                {/* Visual Header Zone */}
                <div className="aspect-[16/9] bg-gradient-to-br from-secondary/40 to-secondary/10 relative overflow-hidden flex items-center justify-center border-b border-white/5">
                  {project.image ? (
                    <img 
                      src={project.image} 
                      alt={project.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <>
                      {/* Premium abstract graphic grid background */}
                      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px]" />
                      <div className="p-5 bg-background/40 rounded-2xl border border-white/5 backdrop-blur-sm shadow-inner group-hover:scale-110 transition-transform duration-500">
                        <Icon className="w-10 h-10 text-primary/70 group-hover:text-primary transition-colors duration-300" />
                      </div>
                    </>
                  )}

                  {/* Clean hover overlay pointing to GitHub */}
                  <div className="absolute inset-0 bg-background/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2">
                    <Github className="w-6 h-6 text-primary animate-pulse" />
                    <span className="text-xs font-semibold text-foreground tracking-wide">View Repository ↗</span>
                  </div>
                </div>

                {/* Content Body Zone */}
                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-heading font-bold text-xl text-foreground tracking-tight group-hover:text-primary transition-colors duration-300">
                      {project.title}
                    </h3>
                    <ExternalLink className="w-4 h-4 text-muted-foreground/40 group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300 flex-shrink-0 mt-1" />
                  </div>
                  
                  <p className="text-sm text-muted-foreground/80 mt-2 line-clamp-3 leading-relaxed flex-grow">
                    {project.desc}
                  </p>

                  {/* Dynamic Tech Badges */}
                  <div className="flex flex-wrap gap-1.5 mt-5">
                    {project.tags.map((tag, tagIndex) => (
                      <span 
                        key={tagIndex} 
                        className="text-[11px] px-2.5 py-0.5 rounded-md bg-primary/5 border border-primary/10 text-primary/90 font-medium tracking-wide shadow-sm"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;