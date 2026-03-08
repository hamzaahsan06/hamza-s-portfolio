import { motion } from "framer-motion";
import { MessageSquareQuote } from "lucide-react";

const testimonials = [
  {
    name: "Sample Testimonial",
    role: "Teacher",
    message: "Hamza is a dedicated student who always puts in extra effort. His passion for learning is inspiring.",
  },
  {
    name: "Sample Testimonial",
    role: "Collaborator",
    message: "Working with Hamza was a great experience. He's reliable, creative, and always willing to learn new things.",
  },
];

const TestimonialsSection = () => {
  return (
    <section id="testimonials" className="section-padding">
      <div className="container mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
            <span className="text-gradient">Testimonials</span>
          </h2>
          <p className="text-muted-foreground text-sm">What people say about working with me</p>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="glass rounded-xl p-6"
            >
              <MessageSquareQuote className="w-8 h-8 text-primary/40 mb-4" />
              <p className="text-sm text-muted-foreground italic mb-4">"{t.message}"</p>
              <div>
                <p className="font-heading font-semibold text-foreground text-sm">{t.name}</p>
                <p className="text-xs text-muted-foreground">{t.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
