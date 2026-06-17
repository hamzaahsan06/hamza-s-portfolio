import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, X } from "lucide-react";
import { Link } from "react-router-dom";
import islamicEvent from "@/assets/islamic-event.png";[cite: 4]
import kidsEvent from "@/assets/Kids-islamic-event.png";[cite: 4]
import youthEvent from "@/assets/youth-islamic-event.png";[cite: 4]
import hayaDay from "@/assets/graphic-haya-day.png";[cite: 4]
import linkedinBanner from "@/assets/graphic-linkedin-banner.jpg";[cite: 4]
import quranicSession from "@/assets/graphic-quranic-session.jpg";[cite: 4]

const graphics = [
  {
    title: "Haya Day — Social Awareness",[cite: 4]
    desc: "Infographic poster designed for Islami Jamiat e Talba Shadman.",[cite: 4]
    image: hayaDay,[cite: 4]
  },
  {
    title: "LinkedIn Banner",[cite: 4]
    desc: "Professional banner design for a Computer System Engineer profile.",[cite: 4]
    image: linkedinBanner,[cite: 4]
  },
  {
    title: "Quranic Session Post",[cite: 4]
    desc: "Event promotion poster for a Quranic session at Halqa Shadman Town.",[cite: 4]
    image: quranicSession,[cite: 4]
  },
  {
    title: "Youth Islamic Event Post",[cite: 4]
    desc: "Promotion poster for an Islamic session for the youth of Islami Jamiat e Talba.",[cite: 4]
    image: youthEvent,[cite: 4]
  },
  {
    title: "Kids Islamic Event Post",[cite: 4]
    desc: "Promotion poster for an Islamic lecture organized for kids. ",[cite: 4]
    image: kidsEvent,[cite: 4]
  },
  {
    title: "Islamic campaign post",[cite: 4]
    desc: "Event promotion post featuring a Quranic verse campaign, organized for 10 days.",[cite: 4]
    image: islamicEvent,[cite: 4]
  },
];

const GraphicsGallery = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isZoomedIn, setIsZoomedIn] = useState<boolean>(false);

  const handleCloseModal = () => {
    setSelectedImage(null);
    setIsZoomedIn(false);
  };

  return (
    <div className="min-h-screen bg-background relative">
      {/* Header[cite: 4] */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-background/80 border-b border-border">[cite: 4]
        <div className="container mx-auto flex items-center gap-4 py-4 px-4">[cite: 4]
          <Link
            to="/#graphics"[cite: 4]
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"[cite: 4]
          >
            <ArrowLeft size={16} />[cite: 4]
            Back to Portfolio[cite: 4]
          </Link>
          <h1 className="font-heading text-lg font-bold text-foreground">[cite: 4]
            Graphic Design Gallery[cite: 4]
          </h1>
        </div>
      </header>

      {/* Gallery Grid Framework[cite: 4] */}
      <main className="container mx-auto px-4 py-12">[cite: 4]
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">[cite: 4]
          {graphics.map((item, i) => (
            <div
              key={i}[cite: 4]
              onClick={() => {
                // EXPLICIT FIXED TRIGGER: Explicitly sets selected image string to state
                setSelectedImage(item.image);
              }}
              className="break-inside-avoid glass rounded-xl overflow-hidden cursor-pointer hover:border-primary/30 transition-all duration-300 group"
            >
              <div className="overflow-hidden relative">
                <img
                  src={item.image}[cite: 4]
                  alt={item.title}[cite: 4]
                  className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-[1.03]"[cite: 4]
                  loading="lazy"[cite: 4]
                />
                <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              </div>
              <div className="p-4">[cite: 4]
                <h2 className="font-heading font-semibold text-foreground text-sm">[cite: 4]
                  {item.title}[cite: 4]
                </h2>
                <p className="text-xs text-muted-foreground mt-1">[cite: 4]
                  {item.desc}[cite: 4]
                </p>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* LIGHTBOX MODAL WITH DRAGGABLE ZOOM OVERRIDES */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleCloseModal}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 bg-background/90 backdrop-blur-md cursor-default select-none"
          >
            {/* Top-Right Absolute Close Button */}
            <button 
              onClick={handleCloseModal}
              className="absolute top-6 right-6 p-2 rounded-full bg-secondary/80 text-foreground border border-border hover:bg-secondary transition-colors z-[110] cursor-pointer"
            >
              <X size={20} />
            </button>

            {/* Viewport Mask Container (Prevents magnified image from bleeding off edges) */}
            <div 
              className="relative max-w-4xl max-h-[85vh] w-full h-full flex items-center justify-center overflow-hidden rounded-xl border border-border bg-background/40"
              onClick={(e) => e.stopPropagation()} 
            >
              <motion.img
                src={selectedImage}
                alt="Expanded Preview"
                
                // Dynamic Framer Motion Parameters
                animate={{ 
                  scale: isZoomedIn ? 2.2 : 1,
                }}
                
                // Interactive Pan/Drag Mechanics
                drag={isZoomedIn} // Dragging only turns on when zoomed in!
                dragConstraints={{ top: -300, bottom: 300, left: -400, right: 400 }}
                dragElastic={0.1}
                dragMomentum={true}
                
                // Click handlers split between normal click zoom & drag detection
                onTap={() => {
                  setIsZoomedIn(!isZoomedIn);
                }}
                
                className={`max-w-full max-h-[85vh] object-contain block mx-auto transition-transform duration-100 ${
                  isZoomedIn ? "cursor-move" : "cursor-zoom-in"
                }`}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default GraphicsGallery;