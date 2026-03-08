import { motion } from "framer-motion";
import { Download, GraduationCap, Briefcase } from "lucide-react";

const ResumeSection = () => {
  return (
    <section id="resume" className="section-padding">
      <div className="container mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
            My <span className="text-gradient">Resume</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 mb-10">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass rounded-xl p-6"
          >
            <div className="flex items-center gap-3 mb-4">
              <GraduationCap className="text-primary" />
              <h3 className="font-heading font-semibold text-foreground">Education</h3>
            </div>
            <ul className="space-y-4 text-sm text-muted-foreground">
              <li>
                <span className="text-foreground font-medium">BE Computer Systems Engineering</span>
                <br />NED University — 2025 – Present
              </li>
              <li>
                <span className="text-foreground font-medium">Intermediate (Pre-Engineering) — A+</span>
                <br />Adamjee Govt. Science College — 2023 – 2025
              </li>
              <li>
                <span className="text-foreground font-medium">Matriculation — A+</span>
                <br />Usman Public School System — 2023
              </li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass rounded-xl p-6"
          >
            <div className="flex items-center gap-3 mb-4">
              <Briefcase className="text-primary" />
              <h3 className="font-heading font-semibold text-foreground">Experience</h3>
            </div>
            <ul className="space-y-4 text-sm text-muted-foreground">
              <li>
                <span className="text-foreground font-medium">School Management System</span>
                <br />1st Semester Project — Built a complete management system
              </li>
              <li>
                <span className="text-foreground font-medium">Self-Learning</span>
                <br />Currently learning Python, AI fundamentals, and backend development
              </li>
            </ul>
          </motion.div>
        </div>

        <div className="text-center">
          <a
            href="/resume.jpg"
            download="Hamza_Ahsan_Resume.jpg"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-lg font-heading text-sm font-semibold hover:opacity-90 transition-opacity glow"
          >
            <Download size={18} />
            Download Resume
          </a>
        </div>
      </div>
    </section>
  );
};

export default ResumeSection;
