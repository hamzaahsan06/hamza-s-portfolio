import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, X } from "lucide-react";
import { useState } from "react";
import hayaDay from "@/assets/graphic-haya-day.png";
import linkedinBanner from "@/assets/graphic-linkedin-banner.jpg";
import quranicSession from "@/assets/graphic-quranic-session.jpg";

const graphics = [
  { title: "Haya Day — Social Awareness", image: hayaDay },
  { title: "LinkedIn Banner", image: linkedinBanner },
  { title: "Quranic Session Poster", image: quranicSession },
];

const GraphicsSection = () => {
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <section id="graphics" className="section-padding">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
            Graphic <span className="text-gradient">Design</span>
          </h2>
          <p className="text-muted-foreground">
            A selection of my design work — click to expand
          </p>
        </motion.div>

        {/* Horizontal scroll strip */}
        <div className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide -mx-4 px-4">
          {graphics.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              onClick={() => setSelected(i)}
              className="flex-shrink-0 w-72 sm:w-80 snap-center cursor-pointer group"
            >
              <div className="rounded-xl overflow-hidden border border-border/50 hover:border-primary/50 transition-colors">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
              </div>
              <p className="text-sm font-heading text-muted-foreground mt-3 text-center group-hover:text-foreground transition-colors">
                {item.title}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            to="/graphics"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors font-heading"
          >
            View full gallery
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selected !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 bg-background/90 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-3xl w-full"
            >
              <button
                onClick={() => setSelected(null)}
                className="absolute -top-12 right-0 text-muted-foreground hover:text-foreground transition-colors"
              >
                <X size={24} />
              </button>
              <img
                src={graphics[selected].image}
                alt={graphics[selected].title}
                className="w-full h-auto rounded-xl"
              />
              <p className="text-center font-heading text-foreground mt-4 text-sm">
                {graphics[selected].title}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default GraphicsSection;
