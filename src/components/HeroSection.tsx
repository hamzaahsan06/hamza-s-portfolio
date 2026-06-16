import { motion } from "framer-motion";
import hamzaPhoto from "@/assets/hamza-photo.png";

const titleWords = ["Muhammad", "Hamza Ahsan"];

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center section-padding pt-28 overflow-hidden bg-background">
      <div className="container mx-auto grid md:grid-cols-2 gap-12 items-center relative z-10">
        
        <div>
          {/* Subheading Stagger */}
          <motion.p 
            initial={{ opacity: 0, letterSpacing: "0.1em" }}
            animate={{ opacity: 1, letterSpacing: "0.2em" }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="text-primary font-heading text-xs uppercase mb-4 font-semibold text-gradient"
          >
            Computer Engineering Student
          </motion.p>

          {/* 🎬 FUTURISTIC CLIP TEXT REVEAL */}
          <h1 className="font-heading text-5xl md:text-7xl font-bold leading-none mb-6 tracking-tight">
            <div className="overflow-hidden block py-1">
              <motion.span
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="block text-foreground"
              >
                Muhammad
              </motion.span>
            </div>
            <div className="overflow-hidden block py-1">
              <motion.span
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
                className="block text-gradient"
              >
                Hamza Ahsan
              </motion.span>
            </div>
          </h1>

          {/* Body Fade Up */}
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            className="text-muted-foreground leading-relaxed mb-8 max-w-lg text-sm md:text-base"
          >
            I'm pursuing a Bachelor's in Computer Systems Engineering at NED University, where I am continuously expanding my expertise in backend systems and scalable architectures. I have engineered several core projects to put theory into practice. My long-term goal is to develop intelligent systems in <strong className="text-primary font-semibold">Artificial Intelligence</strong> and <strong className="text-primary font-semibold">Robotics</strong>.
          </motion.p>

          {/* Buttons Slide Stagger */}
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.45 }}
            className="flex gap-4 flex-wrap"
          >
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
          </motion.div>
        </div>

        {/* Cinematic Avatar Scale Reveal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="flex justify-center"
        >
          <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border border-primary/20 glow">
            <img
              src={hamzaPhoto}
              alt="Muhammad Hamza Ahsan"
              className="w-full h-full object-cover object-top filter grayscale contrast-125 brightness-90 hover:grayscale-0 transition-all duration-700 ease-in-out"
            />
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default HeroSection;