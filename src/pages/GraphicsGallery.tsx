import { useState, useRef, useCallback } from "react";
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
    desc: "Promotion poster for an Islamic lecture organized for kids.",
    image: kidsEvent,
  },
  {
    title: "Islamic campaign post",
    desc: "Event promotion post featuring a Quranic verse campaign, organized for 10 days.",
    image: islamicEvent,
  },
];

const ImageLightbox = ({ src, onClose }: { src: string; onClose: () => void }) => {
    const [isZoomed, setIsZoomed] = useState(false);
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const isDragging = useRef(false);
    const dragStart = useRef({ x: 0, y: 0 });
    const positionRef = useRef({ x: 0, y: 0 });

    const handleImageClick = useCallback(() => {
        if (isDragging.current) return;
        if (isZoomed) {
            setIsZoomed(false);
            setPosition({ x: 0, y: 0 });
            positionRef.current = { x: 0, y: 0 };
        } else {
            setIsZoomed(true);
        }
    }, [isZoomed]);

    const handleMouseDown = useCallback((e: React.MouseEvent) => {
        if (!isZoomed) return;
        isDragging.current = false;
        dragStart.current = {
            x: e.clientX - positionRef.current.x,
            y: e.clientY - positionRef.current.y,
        };

        const handleMouseMove = (e: MouseEvent) => {
            isDragging.current = true;
            const newX = e.clientX - dragStart.current.x;
            const newY = e.clientY - dragStart.current.y;
            positionRef.current = { x: newX, y: newY };
            setPosition({ x: newX, y: newY });
        };

        const handleMouseUp = () => {
            window.removeEventListener("mousemove", handleMouseMove);
            window.removeEventListener("mouseup", handleMouseUp);
            setTimeout(() => { isDragging.current = false; }, 50);
        };

        window.addEventListener("mousemove", handleMouseMove);
        window.addEventListener("mouseup", handleMouseUp);
    }, [isZoomed]);

    // Touch drag support
    const handleTouchStart = useCallback((e: React.TouchEvent) => {
        if (!isZoomed) return;
        const touch = e.touches[0];
        isDragging.current = false;
        dragStart.current = {
            x: touch.clientX - positionRef.current.x,
            y: touch.clientY - positionRef.current.y,
        };
    }, [isZoomed]);

    const handleTouchMove = useCallback((e: React.TouchEvent) => {
        if (!isZoomed) return;
        e.preventDefault();
        isDragging.current = true;
        const touch = e.touches[0];
        const newX = touch.clientX - dragStart.current.x;
        const newY = touch.clientY - dragStart.current.y;
        positionRef.current = { x: newX, y: newY };
        setPosition({ x: newX, y: newY });
    }, [isZoomed]);

    const handleTouchEnd = useCallback(() => {
        if (!isDragging.current) {
            handleImageClick();
        }
        setTimeout(() => { isDragging.current = false; }, 50);
    }, [handleImageClick]);

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 bg-background/90 backdrop-blur-md select-none"
            style={{ cursor: isZoomed ? "zoom-out" : "zoom-in" }}
        >
            {/* Close Button */}
            <button
                onClick={(e) => { e.stopPropagation(); onClose(); }}
                className="absolute top-6 right-6 p-2 rounded-full bg-secondary/80 text-foreground border border-border hover:bg-secondary transition-colors z-[110]"
                style={{ cursor: "pointer" }}
            >
                <X size={20} />
            </button>

            {/* Image Wrapper */}
            <motion.div
                initial={{ scale: 0.95, y: 15 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 15 }}
                transition={{ type: "spring", damping: 25, stiffness: 300 }}
                onClick={(e) => e.stopPropagation()}
                onMouseDown={handleMouseDown}
                onTouchStart={handleTouchStart}
                onTouchMove={handleTouchMove}
                onTouchEnd={handleTouchEnd}
                className="relative rounded-xl overflow-hidden shadow-2xl border border-border bg-background/50"
                style={{
                    maxWidth: isZoomed ? "none" : "56rem",
                    maxHeight: isZoomed ? "none" : "85vh",
                    cursor: isZoomed ? "zoom-out" : "zoom-in",
                }}
            >
                <img
                    src={src}
                    alt="Expanded Preview"
                    draggable={false}
                    onClick={handleImageClick}
                    style={{
                        display: "block",
                        maxWidth: isZoomed ? "none" : "100%",
                        maxHeight: isZoomed ? "none" : "85vh",
                        width: isZoomed ? "auto" : undefined,
                        height: isZoomed ? "auto" : undefined,
                        transform: isZoomed
                            ? `scale(2.2) translate(${position.x / 2.2}px, ${position.y / 2.2}px)`
                            : "scale(1) translate(0,0)",
                        transition: isZoomed ? "transform 0.25s ease" : "transform 0.3s ease",
                        transformOrigin: "center center",
                        userSelect: "none",
                        cursor: isZoomed ? "zoom-out" : "zoom-in",
                    }}
                />
            </motion.div>

            {/* Hint text */}
            <p
                className="absolute bottom-6 left-1/2 -translate-x-1/2 text-xs text-muted-foreground pointer-events-none"
                style={{ opacity: isZoomed ? 0 : 0.7, transition: "opacity 0.3s" }}
            >
                Click image to zoom in · Click background to close
            </p>
            <p
                className="absolute bottom-6 left-1/2 -translate-x-1/2 text-xs text-muted-foreground pointer-events-none"
                style={{ opacity: isZoomed ? 0.7 : 0, transition: "opacity 0.3s" }}
            >
                Drag to pan · Click image to zoom out
            </p>
        </motion.div>
    );
};

const GraphicsGallery = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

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

      {/* Gallery Grid */}
      <main className="container mx-auto px-4 py-12">
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {graphics.map((item, i) => (
            <div
              key={i}
              onClick={() => setSelectedImage(item.image)}
              className="break-inside-avoid glass rounded-xl overflow-hidden cursor-zoom-in hover:border-primary/30 transition-all duration-300 group"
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

      <AnimatePresence>
        {selectedImage && (
          <ImageLightbox src={selectedImage} onClose={() => setSelectedImage(null)} />
        )}
      </AnimatePresence>
    </div>
  );
};

export default GraphicsGallery;