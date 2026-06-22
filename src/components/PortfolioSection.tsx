import { motion } from "framer-motion";
import { ExternalLink, Github, Code2, BookOpen, Layers } from "lucide-react";

const projects = [
  {
    title: "School Management System",
    desc: "A comprehensive C++ school management system covering students, teachers, finances, exams, and attendance tracking.",
    icon: Code2,
    tags: ["C++", "OOP", "Data Structures", "Console UI"],
    github: "https://github.com/hamzaahsan06/School-Management-System",
    demo: "", // Leave blank if no live link, it will hide automatically
    image: "" // Add image path here later if you want, e.g., "/school-sys.png"
  },
  {
    title: "Library And Resource Management",
    desc: "A full-featured C++ console app for managing library resources across multiple user roles, with persistent CSV-based data storage.",
    icon: BookOpen,
    tags: ["C++", "File Handling", "CSV", "Data Management"],
    github: "https://github.com/hamzaahsan06/Library-Resource-Management-System",
    demo: "",
    image: "" 
  },
];

const PortfolioSection = () => {
  return (
    <section id="portfolio" className="section-padding py-20 relative overflow-hidden">
      {/* Subtle background glow to match premium portfolios */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-primary/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-4 max-w-6xl">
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
            Explore the core repositories below.
          </p>
        </motion.div>

        {/* Upgraded Grid System */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, i) => {
            const Icon = project.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.5 }}
                whileHover={{ y: -6 }}
                className="glass rounded-2xl overflow-hidden border border-white/5 flex flex-col h-full group hover:border-primary/30 transition-all duration-300 shadow-xl shadow-background/20"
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
                      {/* Premium abstract graphic grid background when there is no image */}
                      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px]" />
                      <div className="p-5 bg-background/40 rounded-2xl border border-white/5 backdrop-blur-sm shadow-inner group-hover:scale-110 transition-transform duration-500">
                        <Icon className="w-10 h-10 text-primary/70 group-hover:text-primary transition-colors duration-300" />
                      </div>
                    </>
                  )}
                </div>

                {/* Content Body Zone */}
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="font-heading font-bold text-xl text-foreground tracking-tight group-hover:text-primary transition-colors duration-300">
                    {project.title}
                  </h3>
                  
                  <p className="text-sm text-muted-foreground/80 mt-2 line-clamp-3 leading-relaxed flex-grow">
                    {project.desc}
                  </p>

                  {/* Dynamic Tech Badges */}
                  <div className="flex flex-wrap gap-1.5 my-5">
                    {project.tags.map((tag, tagIndex) => (
                      <span 
                        key={tagIndex} 
                        className="text-[11px] px-2.5 py-0.5 rounded-md bg-primary/5 border border-primary/10 text-primary/90 font-medium tracking-wide shadow-sm"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Clean, Separated Action Links */}
                  <div className="flex items-center gap-4 pt-4 border-t border-white/5 mt-auto">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-xs font-semibold text-muted-foreground hover:text-foreground transition-colors group/btn"
                    >
                      <Github className="w-4 h-4 text-primary group-hover/btn:rotate-6 transition-transform" />
                      Source Code
                    </a>
                    
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline ml-auto"
                      >
                        Live Demo 
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;