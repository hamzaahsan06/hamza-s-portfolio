import { motion } from "framer-motion";
import { ImageIcon, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import hayaDay from "@/assets/graphic-haya-day.png";
import linkedinBanner from "@/assets/graphic-linkedin-banner.jpg";
import quranicSession from "@/assets/graphic-quranic-session.jpg";

const graphics = [
  {
    title: "Haya Day — Social Awareness",
    desc: "Infographic poster designed for Islami Jamiat e Talba Shadman.",
    image: hayaDay,
  },
  {
    title: "LinkedIn Banner",
    desc: "Professional banner design for a Computer System Engineer profile.",
    image: linkedinBanner,
  },
  {
    title: "Quranic Session Poster",
    desc: "Event promotion poster for a Quranic session at Halqa Shadman Town.",
    image: quranicSession,
  },
];

const GraphicsSection = () => {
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
          <p className="text-muted-foreground">A showcase of my graphic design work and creations</p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {graphics.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="glass rounded-xl overflow-hidden group cursor-pointer hover:border-primary/50 transition-colors"
            >
              <div className="aspect-[4/3] bg-secondary relative overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-background/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <ImageIcon className="w-8 h-8 text-primary" />
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-heading font-semibold text-foreground">{item.title}</h3>
                <p className="text-sm text-muted-foreground mt-1">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            to="/graphics"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-lg font-heading text-sm font-semibold hover:opacity-90 transition-opacity"
          >
            View Full Gallery
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default GraphicsSection;
