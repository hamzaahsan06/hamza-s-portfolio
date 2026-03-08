import { motion } from "framer-motion";
import { ImageIcon } from "lucide-react";

const graphics = [
  {
    title: "Design One",
    desc: "Description of your graphic design work.",
    image: "/placeholder.svg",
  },
  {
    title: "Design Two",
    desc: "Description of your graphic design work.",
    image: "/placeholder.svg",
  },
  {
    title: "Design Three",
    desc: "Description of your graphic design work.",
    image: "/placeholder.svg",
  },
  {
    title: "Design Four",
    desc: "Description of your graphic design work.",
    image: "/placeholder.svg",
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

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {graphics.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="glass rounded-xl overflow-hidden group cursor-pointer hover:border-primary/50 transition-colors"
            >
              <div className="aspect-square bg-secondary relative overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-background/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <ImageIcon className="w-8 h-8 text-primary" />
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-heading font-semibold text-foreground text-sm">{item.title}</h3>
                <p className="text-xs text-muted-foreground mt-1">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GraphicsSection;
