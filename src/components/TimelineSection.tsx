import { motion } from "framer-motion";
import { GraduationCap, Code, Award, BookOpen } from "lucide-react";

const timeline = [
  {
    year: "2023",
    title: "Completed Matriculation",
    desc: "Achieved an A+ grade in Matriculation from Usman Public School System.",
    icon: GraduationCap,
  },
  {
    year: "2025",
    title: "Completed Intermediate (Pre-Engineering)",
    desc: "Completed Intermediate with an A+ grade from Adamjee Govt. Science College.",
    icon: GraduationCap,
  },
  {
    year: "2025",
    title: "Started Bachelor's at NED University",
    desc: "Enrolled in Computer Systems Engineering at NED University of Engineering & Technology.",
    icon: BookOpen,
  },
  {
    year: "2025",
    title: "1st Semester Project",
    desc: "Completed a School Management System as a semester project.",
    icon: Code,
    link: { label: "View on GitHub", url: "https://github.com/HamzaDoingCode" },
  },
  {
    year: "2026",
    title: "Learning Python & AI",
    desc: "Currently expanding skills in Python, AI fundamentals, and backend development.",
    icon: Award,
  },
];

const TimelineSection = () => {
  return (
    <section id="timeline" className="section-padding">
      <div className="container mx-auto max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
            My <span className="text-gradient">Journey</span>
          </h2>
        </motion.div>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-border" />

          <div className="space-y-12">
            {timeline.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`relative flex items-start gap-6 md:gap-0 ${
                  i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Dot */}
                <div className="absolute left-6 md:left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-primary z-10 mt-2" />

                {/* Content */}
                <div className={`ml-14 md:ml-0 md:w-1/2 ${i % 2 === 0 ? "md:pr-12 md:text-right" : "md:pl-12"}`}>
                  <span className="text-xs text-primary font-heading tracking-wider">{item.year}</span>
                  <h3 className="font-heading font-semibold text-foreground mt-1">{item.title}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{item.desc}</p>
                  {item.link && (
                    <a
                      href={item.link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block mt-2 text-xs text-primary hover:underline"
                    >
                      {item.link.label} →
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TimelineSection;
