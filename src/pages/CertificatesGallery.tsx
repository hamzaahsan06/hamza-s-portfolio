import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import AICertificate from "@/assets/AI-course.jpg";
import EntryTestCertificate from "@/assets/entry-test-certificate.jpg";


// =============================================
// HOW TO ADD NEW CERTIFICATES:
// 1. Drop your certificate image files into src/assets/
// 2. Import the image at the top: import myCert from "@/assets/my-certificate.png";
// 3. Add a new object to the array below.
// =============================================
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
    return (
        <div className="min-h-screen bg-background">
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

            {/* Gallery Layout */}
            <main className="container mx-auto px-4 py-12">
                <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
                    {certificates.map((item, i) => (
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

export default CertificatesGallery;