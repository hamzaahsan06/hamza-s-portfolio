import { motion } from "framer-motion";
import { MessageSquareQuote, Send } from "lucide-react";
import { useState } from "react";

// =============================================
// HOW TO ADD NEW TESTIMONIALS:
// Simply add a new object to this array with name, role, and message.
// Example:
// { name: "John Doe", role: "Client", message: "Great work!" },
// =============================================
const testimonials = [
  {
    name: "Sample Testimonial",
    role: "Teacher",
    message:
      "Hamza is a dedicated student who always puts in extra effort. His passion for learning is inspiring.",
  },
  {
    name: "Sample Testimonial",
    role: "Collaborator",
    message:
      "Working with Hamza was a great experience. He's reliable, creative, and always willing to learn new things.",
  },
];

const TestimonialsSection = () => {
  const [form, setForm] = useState({ name: "", role: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = `New Testimonial from ${form.name}`;
    const body = `Name: ${form.name}\nRole: ${form.role}\n\nTestimonial:\n${form.message}`;
    const mailtoLink = `mailto:muhammadhamzaahsan@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.open(mailtoLink);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setForm({ name: "", role: "", message: "" });
  };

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
          <p className="text-muted-foreground text-sm">
            What people say about working with me
          </p>
        </motion.div>

        {/* Existing testimonials */}
        <div className="grid sm:grid-cols-2 gap-6 mb-12">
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
              <p className="text-sm text-muted-foreground italic mb-4">
                "{t.message}"
              </p>
              <div>
                <p className="font-heading font-semibold text-foreground text-sm">
                  {t.name}
                </p>
                <p className="text-xs text-muted-foreground">{t.role}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Submit testimonial form */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h3 className="font-heading text-xl font-semibold text-foreground text-center mb-6">
            Leave a Testimonial
          </h3>
          <form
            onSubmit={handleSubmit}
            className="glass rounded-xl p-8 space-y-4 max-w-lg mx-auto"
          >
            <div>
              <label className="text-sm font-heading text-foreground mb-1 block">
                Name
              </label>
              <input
                type="text"
                required
                maxLength={100}
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full bg-secondary rounded-lg px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                placeholder="Your name"
              />
            </div>
            <div>
              <label className="text-sm font-heading text-foreground mb-1 block">
                Role / Relation
              </label>
              <input
                type="text"
                required
                maxLength={100}
                value={form.role}
                onChange={(e) => setForm({ ...form, role: e.target.value })}
                className="w-full bg-secondary rounded-lg px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                placeholder="e.g. Teacher, Client, Friend"
              />
            </div>
            <div>
              <label className="text-sm font-heading text-foreground mb-1 block">
                Testimonial
              </label>
              <textarea
                required
                maxLength={500}
                rows={3}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full bg-secondary rounded-lg px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
                placeholder="Write your testimonial..."
              />
            </div>
            <button
              type="submit"
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-lg font-heading text-sm font-semibold hover:opacity-90 transition-opacity w-full justify-center"
            >
              <Send size={16} />
              Submit Testimonial
            </button>
            {submitted && (
              <p className="text-xs text-center text-primary">
                Thank you! Your testimonial has been sent to my email. I'll add
                it to the site soon.
              </p>
            )}
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
