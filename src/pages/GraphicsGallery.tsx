import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import islamicEvent from "@/assets/islamic-event.png";
import kidsEvent from "@/assets/Kids-islamic-event.png";
import youthEvent from "@/assets/youth-islamic-event.png";
import hayaDay from "@/assets/graphic-haya-day.png";
import linkedinBanner from "@/assets/graphic-linkedin-banner.jpg";
import quranicSession from "@/assets/graphic-quranic-session.jpg";

// =============================================
// HOW TO ADD NEW GRAPHICS:
// Simply add a new object to this array with title, desc, and image import.
// 1. Import the image at the top: import myImage from "@/assets/my-image.jpg";
// 2. Add to array: { title: "My Work", desc: "Description", image: myImage }
// =============================================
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
    title: "Quranic Session Post",
    desc: "Event promotion poster for a Quranic session at Halqa Shadman Town.",
    image: quranicSession,
  },
  {
    title: "Youth Islamic Event Post",
    desc: "Promotion poster for an Islamic session for the youth of Islami Jamiat e Talba.",
    image: youthEvent,
  },
    {
    title: "Kids Islamic Event Post",
    desc: "Promotion poster for an Islamic lecture organized for kids. ",
    image: kidsEvent,
  },
    {
    title: "Islamic campaign post",
    desc: "Event promotion post featuring a Quranic verse campaign, organized for 10 days.",
    image: islamicEvent,
  },
];

const GraphicsGallery = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-background/80 border-b border-border">
        <div className="container mx-auto flex items-center gap-4 py-4 px-4">
          <Link
            to="/#graphics"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft size={16} />
            Back to Portfolio
          </Link>
          <h1 className="font-heading text-lg font-bold text-foreground">
            Graphic Design Gallery
          </h1>
        </div>
      </header>

      {/* Gallery */}
      <main className="container mx-auto px-4 py-12">
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {graphics.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="break-inside-avoid glass rounded-xl overflow-hidden"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-auto"
                loading="lazy"
              />
              <div className="p-4">
                <h2 className="font-heading font-semibold text-foreground text-sm">
                  {item.title}
                </h2>
                <p className="text-xs text-muted-foreground mt-1">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default GraphicsGallery;
