import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, X } from "lucide-react";
import { Link } from "react-router-dom";
import islamicEvent from "@/assets/islamic-event.png";
import kidsEvent from "@/assets/Kids-islamic-event.png";
import youthEvent from "@/assets/youth-islamic-event.png";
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
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isZoomedIn, setIsZoomedIn] = useState<boolean>(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  const handleCloseModal = () => {
    setSelectedImage(null);
    setIsZoomedIn(false);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isZoomedIn || !containerRef.current) return;
    
    const { left, top, width, height } = containerRef.current.getBoundingClientRect();
    
    // Tracks your cursor perfectly and pans the image relative to where your mouse is pointing
    const x = ((e.clientX - left) / width - 0.5) * -120;
    const y = ((e.clientY - top) / height - 0.5) * -120;
    
    setMousePos({ x, y });
  };

  return (
    <div className="min-h-screen bg-background relative">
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

      {/* Gallery Grid Framework */}
      <main className="container mx-auto px-4 py-12">
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {graphics.map((item, i) => (
            <div
              key={i}
              onClick={() => setSelectedImage(item.image)}
              className="break-inside-avoid glass rounded-xl overflow-hidden cursor-pointer hover:border-primary/30 transition-all duration-300 group"
            >
              <div className="overflow-hidden relative">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              </div>
              <div className="p-4">
                <h2 className="font-heading font-semibold text-foreground text-sm">
                  {item.title}
                </h2>
                <p className="text-xs text-muted-foreground mt-1">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* DYNAMIC TRACKING LIGHTBOX MODAL */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleCloseModal} // Clicking background pops image away completely
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 bg-background/90 backdrop-blur-md cursor-default select-none"
          >
            {/* Top-Right Close Button */}
            <button 
              onClick={handleCloseModal}
              className="absolute top-6 right-6 p-2 rounded-full bg-secondary/80 text-foreground border border-border hover:bg-secondary transition-colors z-[110] cursor-pointer"
            >
              <X size={20} />
            </button>

            {/* Content Masking Viewport */}
            <div 
              ref={containerRef}
              onMouseMove={handleMouseMove}
              onClick={(e) => {
                e.stopPropagation(); // Stops backdrop click handler from closing the view
                setIsZoomedIn(!isZoomedIn); // Smoothly triggers regular click to zoom-in/out
              }}
              className={`relative max-w-4xl max-h-[85vh] w-full h-full flex items-center justify-center overflow-hidden rounded-xl border border-border bg-background/40 ${
                isZoomedIn ? "cursor-zoom-out" : "cursor-zoom-in"
              }`}
            >
              <motion.img
                src={selectedImage}
                alt="Expanded Preview"
                animate={{ 
                  scale: isZoomedIn ? 2.2 : 1,
                  x: isZoomedIn ? mousePos.x : 0,
                  y: isZoomedIn ? mousePos.y : 0
                }}
                transition={{ type: "spring", damping: 30, stiffness: 220 }}
                className="max-w-full max-h-[85vh] object-contain block mx-auto pointer-events-none"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default GraphicsGallery;