import { motion } from "framer-motion";
import hamzaPhoto from "@/assets/hamza-photo.png";

const HeroSection = () => {
  return (
    <section className="min-h-screen flex items-center section-padding pt-28">
      <div className="container mx-auto grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-primary font-heading text-sm tracking-widest uppercase mb-4">
            Computer Engineering Student
          </p>
          <h1 className="font-heading text-4xl md:text-6xl font-bold leading-tight mb-6">
            Muhammad<br />
            <span className="text-gradient">Hamza Ahsan</span>
          </h1>
          <p className="text-muted-foreground leading-relaxed mb-8 max-w-lg">
            I'm pursuing a Bachelor's in Computer Systems Engineering at NED University, where I am continuously expanding my expertise in backend systems and scalable architectures. I have engineered several core projects to put theory into practice. My long-term goal is to develop intelligent systems in <strong className="text-primary font-semibold">Artificial Intelligence</strong> and <strong className="text-primary font-semibold">Robotics</strong>.
          </p>
          <div className="flex gap-4 flex-wrap">
            <a
              href="#portfolio"
              className="inline-flex items-center justify-center rounded-lg bg-primary text-primary-foreground px-6 py-3 font-heading text-sm font-semibold hover:opacity-90 transition-opacity glow"
            >
              View Portfolio
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-lg border border-border text-foreground px-6 py-3 font-heading text-sm font-semibold hover:bg-secondary transition-colors"
            >
              Contact Me
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="flex justify-center"
        >
          <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-primary/30 glow">
            <img
              src={hamzaPhoto}
              alt="Muhammad Hamza Ahsan"
              className="w-full h-full object-cover object-top"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
