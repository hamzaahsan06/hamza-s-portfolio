import React, { useRef } from "react";
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import AICertificate from "@/assets/AI-course.jpg";[cite: 3]
import EntryTestCertificate from "@/assets/entry-test-certificate.jpg";[cite: 3]

const certificates = [
    {
        title: "AI Professional Certificate",[cite: 3]
        desc: "A program that builds hands-on AI fluency across six key domains, covering responsible AI use and the skills today's employers demand.",[cite: 3]
        image: AICertificate,[cite: 3]
    },
    {
        title: "High Achiever Reward",[cite: 3]
        desc: "Recognized as a high achiever in the competitive NED UET entrance test based on top merit performance.",[cite: 3]
        image: EntryTestCertificate,[cite: 3]
    },
];

// Custom Card Component to isolate mouse movement states for each unique item
const TiltCard = ({ item, i }: { item: typeof certificates[0]; i: number }) => {
    const cardRef = useRef<HTMLDivElement>(null);

    // Create motion values to track mouse coordinate positions
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    // Map mouse position to structural 3D degrees (-10 to 10 deg gives a subtle, realistic tilt)
    const rotateX = useTransform(y, [-0.5, 0.5], [10, -10]);
    const rotateY = useTransform(x, [-0.5, 0.5], [-10, 10]);

    // Apply a spring config to eliminate snapping and make the transition silky smooth
    const springConfig = { damping: 25, stiffness: 200, mass: 0.5 };
    const springRotateX = useSpring(rotateX, springConfig);
    const springRotateY = useSpring(rotateY, springConfig);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
        if (!cardRef.current) return;
        const rect = cardRef.current.getBoundingClientRect();
        
        // Calculate relative mouse coordinates inside the target card bounded box
        const width = rect.width;
        const height = rect.height;
        const mouseX = e.clientX - rect.left - width / 2;
        const mouseY = e.clientY - rect.top - height / 2;

        // Normalize data values between -0.5 and 0.5
        x.set(mouseX / width);
        y.set(mouseY / height);
    };

    const handleMouseLeave = () => {
        // Smoothly snap the element back to flat center positioning when mouse departs
        x.set(0);
        y.set(0);
    };

    return (
        <motion.div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            initial={{ opacity: 0, y: 20 }}[cite: 3]
            animate={{ opacity: 1, y: 0 }}[cite: 3]
            transition={{ delay: i * 0.1 }}[cite: 3]
            style={{
                rotateX: springRotateX,
                rotateY: springRotateY,
                transformStyle: "preserve-3d", // Tells CSS to handle children layers on 3D space
            }}
            className="break-inside-avoid glass rounded-xl overflow-hidden cursor-pointer hover:shadow-2xl hover:shadow-primary/5 transition-shadow duration-300"[cite: 3]
        >
            <div style={{ transform: "translateZ(20px)" }} className="transition-transform duration-300">
                <img
                    src={item.image}[cite: 3]
                    alt={item.title}[cite: 3]
                    className="w-full h-auto object-cover"
                    loading="lazy"[cite: 3]
                />
            </div>
            <div 
                style={{ transform: "translateZ(30px)" }} 
                className="p-4 bg-background/40 backdrop-blur-sm relative z-10"
            >
                <h2 className="font-heading font-semibold text-foreground text-sm">[cite: 3]
                    {item.title}[cite: 3]
                </h2>
                <p className="text-xs text-muted-foreground mt-1">[cite: 3]
                    {item.desc}[cite: 3]
                </p>
            </div>
        </motion.div>
    );
};

const CertificatesGallery = () => {
    return (
        <div className="min-h-screen bg-background">[cite: 3]
            {/* Header */}
            <header className="sticky top-0 z-50 backdrop-blur-xl bg-background/80 border-b border-border">[cite: 3]
                <div className="container mx-auto flex items-center gap-4 py-4 px-4">[cite: 3]
                    <Link
                        to="/"[cite: 3]
                        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"[cite: 3]
                    >
                        <ArrowLeft size={16} />[cite: 3]
                        Back to Portfolio[cite: 3]
                    </Link>
                    <h1 className="font-heading text-lg font-bold text-foreground">[cite: 3]
                        Certifications Gallery[cite: 3]
                    </h1>
                </div>
            </header>

            {/* Gallery Layout */}
            <main className="container mx-auto px-4 py-12">[cite: 3]
                <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">[cite: 3]
                    {certificates.map((item, i) => ([cite: 3]
                        <TiltCard key={i} item={item} i={i} />
                    ))}
                </div>
            </main>
        </div>
    );
};

export default CertificatesGallery;[cite: 3]