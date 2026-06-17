import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, X } from "lucide-react";
import { Link } from "react-router-dom";
import AICertificate from "@/assets/AI-course.jpg";
import EntryTestCertificate from "@/assets/entry-test-certificate.jpg";

// Data Configuration Array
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
    // Tracks which certificate image is active in the modal backdrop view
    const [selectedImage, setSelectedImage] = useState<string | null>(null);
    // Tracks if the user has clicked the image to enter detailed high-magnification zoom mode
    const [isZoomedIn, setIsZoomedIn] = useState<boolean>(false);

    const handleCloseModal = () => {
        setSelectedImage(null);
        setIsZoomedIn(false); // Reset macro zoom state on complete module closure
    };

    return (
        <div className="min-h-screen bg-background relative">
            {/* Header */}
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

            {/* Gallery Grid Framework */}
            <main className="container mx-auto px-4 py-12">
                <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
                    {certificates.map((item, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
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
                        </motion.div>
                    ))}
                </div>
            </main>

            {/* 🎬 LIGHTBOX MODAL WITH DEEP CONTROLS */}
            <AnimatePresence>
                {selectedImage && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={handleCloseModal} // Clicking the background completely exits/pops-out the image
                        className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 bg-background/80 backdrop-blur-md cursor-default"
                    >
                        {/* Universal Top-Right Close Button */}
                        <button 
                            onClick={handleCloseModal}
                            className="absolute top-6 right-6 p-2 rounded-full bg-secondary/80 text-foreground border border-border hover:bg-secondary transition-colors z-50 cursor-pointer"
                        >
                            <X size={20} />
                        </button>

                        {/* Image Canvas Box Area */}
                        <motion.div
                            initial={{ scale: 0.95, y: 15 }}
                            animate={{ scale: 1, y: 0 }}
                            exit={{ scale: 0.95, y: 15 }}
                            transition={{ type: "spring", damping: 25, stiffness: 300 }}
                            onClick={(e) => {
                                e.stopPropagation(); // Safe-stopping bubble pointer closures to background click bounds
                                setIsZoomedIn(!isZoomedIn); // Toggles target structural zoom
                            }} 
                            className="relative max-w-4xl max-h-[85vh] rounded-xl overflow-hidden shadow-2xl border border-border bg-background/50 select-none transition-all duration-300"
                        >
                            <motion.img
                                src={selectedImage}
                                alt="Expanded Certificate Preview"
                                animate={{ scale: isZoomedIn ? 1.4 : 1 }} // Scales content on click for direct evaluation
                                transition={{ type: "spring", damping: 25, stiffness: 200 }}
                                className={`w-full h-auto max-h-[85vh] object-contain block mx-auto ${
                                    isZoomedIn ? "cursor-zoom-out" : "cursor-zoom-in"
                                }`}
                            />
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default CertificatesGallery;