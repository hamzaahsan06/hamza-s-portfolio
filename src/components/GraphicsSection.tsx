import { motion } from "framer-motion";
import { ArrowRight, Palette } from "lucide-react";
import { Link } from "react-router-dom";

const GraphicsSection = () => {
  return (
    <section id="graphics" className="section-padding">
      <div className="container mx-auto max-w-2xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <Palette className="w-10 h-10 text-primary mx-auto mb-4" />
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
            Graphic <span className="text-gradient">Design</span>
          </h2>
          <p className="text-muted-foreground text-sm leading-relaxed mb-8">
            Alongside my studies, I've been creating graphic designs — posters, banners, and social media content. Feel free to explore my design work.
          </p>
          <Link
            to="/graphics"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-lg font-heading text-sm font-semibold hover:opacity-90 transition-opacity"
          >
            View Full Gallery
            <ArrowRight size={16} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default GraphicsSection;
