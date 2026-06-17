import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, X } from "lucide-react";
import { Link } from "react-router-dom";
import AICertificate from "@/assets/AI-course.jpg";
import EntryTestCertificate from "@/assets/entry-test-certificate.jpg";

const certificates = [
  {
    title: "AI Profesional Certificate",
    desc: "A program that builds hands-on AI fluency across six key domains, covering responsible AI use and the skills today's employers demand.",
    image: AICertificate,
  },
  {
    title: "High Achiever Reward",
    desc: "Recognized as a high achiever in the competitive NED UET entrance test based on top merit performance.",
    image: EntryTestCertificate,
  },
];

const CertificatesGallery = () => {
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
    const x = ((e.clientX - left) / width - 0.5) * -100;
    const y = ((e.clientY - top) / height - 0.5) * -100;
    setMousePos({ x, y });
  };

  return (
    <div className="min-h-screen bg-background relative">
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-background/80 border-b border-border">
        <div className="container mx-auto flex items-center gap-4 py-4 px-4">
          <Link
            to="/#certificates"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft size={16} />
            Back to Portfolio
          </Link>
          <h1 className="font-heading text-lg font-bold text-foreground">
            Certifications Gallery
          </h1>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12">
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {certificates.map((item, i) => (
            <div
              key={i}
              onClick={() => setSelectedImage(item.image)}
              className="break-inside-avoid glass rounded-xl overflow-hidden cursor-pointer hover:border-primary/30 transition-all duration-300 group"
            >
              <div className="overflow-hidden relative">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-[1.03]"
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
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleCloseModal}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 bg-background/90 backdrop-blur-md cursor-default select-none"
          >
            <button 
              onClick={handleCloseModal}
              className="absolute top-6 right-6 p-2 rounded-full bg-secondary/80 text-foreground border border-border hover:bg-secondary transition-colors z-[110] cursor-pointer"
            >
              <X size={20} />
            </button>

            <div 
              ref={containerRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={() => !isZoomedIn && setMousePos({ x: 0, y: 0 })}
              className="relative max-w-4xl max-h-[85vh] w-full h-full flex items-center justify-center overflow-hidden rounded-xl border border-border bg-background/40"
              onClick={(e) => e.stopPropagation()} 
            >
              <motion.img
                src={selectedImage}
                alt="Expanded Preview"
                animate={{ 
                  scale: isZoomedIn ? 2 : 1,
                  x: isZoomedIn ? mousePos.x : 0,
                  y: isZoomedIn ? mousePos.y : 0
                }}
                transition={{ type: "spring", damping: 30, stiffness: 250 }}
                onClick={() => setIsZoomedIn(!isZoomedIn)}
                className={`max-w-full max-h-[85vh] object-contain block mx-auto ${
                  isZoomedIn ? "cursor-zoom-out" : "cursor-zoom-in"
                }`}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default CertificatesGallery;