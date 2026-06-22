import { motion } from "framer-motion";
import { ExternalLink, Code2, BookOpen, GraduationCap, Apple, ShieldAlert, BrainCircuit, Leaf } from "lucide-react";

const projects = [
  {
    title: "School Management System",
    desc: "A comprehensive C++ school management system covering students, teachers, finances, exams, and attendance tracking.",
    icon: GraduationCap, // Swapped to match the 'College/School' icon vibe in your image
    iconBg: "bg-purple-950/50 text-purple-400 border-purple-800/30", // Custom badge color matching the image style
    tags: ["C", "POP", "Console UI", "File Handling"],
    github: "https://github.com/hamzaahsan06/School-Management-System",
  },
  {
    title: "Library And Resource Management System",
    desc: "A full-featured C++ console app for managing library resources across multiple user roles, with persistent CSV-based data storage.",
    icon: BookOpen,
    iconBg: "bg-emerald-950/50 text-emerald-400 border-emerald-800/30",
    tags: ["C++", "OOP", "File Handling", "CSV Data", "Role-Based Auth"],
    github: "https://github.com/hamzaahsan06/Library-Resource-Management-System",
  },
  // You can easily uncomment or add more here later and they will align perfectly into the grid!
  /*
  {
    title: "College Management System",
    desc: "A custom multi-tier console framework handling university hierarchies, grading schemes, and department resources.",
    icon: Users,
    iconBg: "bg-blue-950/50 text-blue-400 border-blue-800/30",
    tags: ["C++", "File Handling", "Structures"],
    github: "https://github.com/...",
  }
  */
];

const PortfolioSection = () => {
  return (
    <section id="portfolio" className="section-padding py-24 bg-[#0a0a0c] relative overflow-hidden">
      <div className="container mx-auto px-4 max-w-6xl">
        
        {/* Title Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4 tracking-tight text-white">
            Selected <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-muted-foreground text-sm max-w-md mx-auto">
            A showcase of systems and application architecture built through continuous iteration.
          </p>
        </motion.div>

        {/* The Exact 3-Column Grid Layout from image_749c40.png */}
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
                whileHover={{ y: -4, borderColor: "rgba(168, 85, 247, 0.2)" }} // Subtle border highlight on hover
                className="bg-[#111115]/80 backdrop-blur-md rounded-2xl p-6 border border-white/[0.04] flex flex-col justify-between h-full group cursor-pointer transition-all duration-300 shadow-xl"
              >
                <div>
                  {/* Top Row: Icon Badge & External Link */}
                  <div className="flex items-center justify-between mb-5">
                    <div className={`p-3 rounded-xl border ${project.iconBg} flex items-center justify-center shadow-inner`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <ExternalLink className="w-4 h-4 text-muted-foreground/30 group-hover:text-primary transition-colors duration-300" />
                  </div>

                  {/* Title */}
                  <h3 className="font-heading font-bold text-lg text-white/90 tracking-tight mb-2 group-hover:text-white transition-colors">
                    {project.title}
                  </h3>
                  
                  {/* Description */}
                  <p className="text-[13px] text-muted-foreground leading-relaxed font-normal mb-6">
                    {project.desc}
                  </p>
                </div>

                {/* Tags Section (Pushed to bottom, matching image_749c40.png exactly) */}
                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.tags.map((tag, tagIndex) => (
                    <span 
                      key={tagIndex} 
                      className="text-[11px] px-3 py-1 rounded-full bg-[#1b1b22] text-[#c084fc] font-medium border border-white/[0.02] tracking-wide"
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