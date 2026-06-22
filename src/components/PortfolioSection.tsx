import { motion } from "framer-motion";
import { ExternalLink, BookOpen, GraduationCap } from "lucide-react";

const projects = [
  {
    title: "School Management System",
    desc: "A comprehensive C school management system covering students, teachers, finances, exams, and attendance tracking.",
    icon: GraduationCap,
    // Custom borders/tints matching the subtle icon accents from your design
    iconBg: "bg-purple-500/10 text-purple-400 border-purple-500/20", 
    tags: ["C", "POP", "Console UI", "File Handling"],
    github: "https://github.com/hamzaahsan06/School-Management-System",
  },
  {
    title: "Library And Resource Management System",
    desc: "A full-featured C++ console app for managing library resources across multiple user roles, with persistent CSV-based data storage.",
    icon: BookOpen,
    iconBg: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    tags: ["C++", "OOP", "File Handling", "CSV Data", "Role-Based Auth"],
    github: "https://github.com/hamzaahsan06/Library-Resource-Management-System",
  },
];

const PortfolioSection = () => {
  return (
    <section id="portfolio" className="section-padding py-24 relative overflow-hidden">
      <div className="container mx-auto px-4 max-w-6xl">
        
        {/* Title Header matching image_74ab61.png */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-3xl md:text-5xl font-bold mb-4 tracking-tight">
            Selected <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-muted-foreground text-sm max-w-xl mx-auto leading-relaxed">
            A showcase of systems and application architecture built through continuous iteration.
          </p>
        </motion.div>

        {/* Responsive Layout Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => {
            const Icon = project.icon;
            return (
              <motion.a
                key={i}
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05, duration: 0.4 }}
                whileHover={{ y: -4 }}
                // Using your exact 'glass' class instead of hardcoded background dark strings
                className="glass rounded-2xl p-6 flex flex-col justify-between h-full group cursor-pointer transition-all duration-300 hover:border-primary/30"
              >
                <div>
                  {/* Icon Box Row */}
                  <div className="flex items-center justify-between mb-6">
                    <div className={`p-2.5 rounded-xl border ${project.iconBg} flex items-center justify-center`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <ExternalLink className="w-4 h-4 text-muted-foreground/30 group-hover:text-primary transition-colors duration-300" />
                  </div>

                  {/* Title */}
                  <h3 className="font-heading font-bold text-lg text-foreground tracking-tight mb-3 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  
                  {/* Description */}
                  <p className="text-[13px] text-muted-foreground leading-relaxed mb-6">
                    {project.desc}
                  </p>
                </div>

                {/* Harmonized Tech Badges */}
                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.tags.map((tag, tagIndex) => (
                    <span 
                      key={tagIndex} 
                      // Styled to look like the subtle translucent badges in image_74ab61.png
                      className="text-[11px] px-3 py-1 rounded-full bg-secondary/40 text-muted-foreground border border-white/[0.03] group-hover:text-foreground group-hover:border-primary/20 transition-colors"
                    >
                      {tag}
                    </span>
                  ))}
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