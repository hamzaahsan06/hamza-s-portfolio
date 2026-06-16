import { motion } from "framer-motion";
import { Code, Cpu, BookOpen, Target } from "lucide-react";

const items = [
  { icon: Code, title: "Backend Development", desc: "Passionate about server-side programming and building robust systems." },
  { icon: Cpu, title: "AI & Robotics", desc: "Long-term goal to work at the intersection of artificial intelligence and robotics." },
  { icon: BookOpen, title: "Continuous Learner", desc: "Exploring the intersection of software and hardware to prepare for the future of AI." },
  { icon: Target, title: "Problem Solver", desc: "Enjoy solving problems using math and engineering principles." },
];

const AboutSection = () => {
  return (
    <section id="about" className="section-padding">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
            About <span className="text-gradient">Me</span>
          </h2>
          {/* <p className="text-muted-foreground max-w-2xl mx-auto">
            I am a passionate and hardworking student studying Computer Systems Engineering at NED University. I graduated from college and high school with top A+ grades. I enjoy working with both software and hardware and am interested in robotics, where software and hardware come together to create something amazing.
          </p> */}
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass rounded-xl p-6 hover:border-primary/50 transition-colors group"
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <item.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-heading font-semibold text-foreground mb-2">{item.title}</h3>
              <p className="text-sm text-muted-foreground">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
