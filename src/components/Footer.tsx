import { Github, Linkedin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t border-border py-10 px-4">
      <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} Muhammad Hamza Ahsan. All rights reserved.
        </p>

        <div className="flex items-center gap-6">
          <a href="#about" className="text-xs text-muted-foreground hover:text-primary transition-colors">About</a>
          <a href="#skills" className="text-xs text-muted-foreground hover:text-primary transition-colors">Skills</a>
          <a href="#portfolio" className="text-xs text-muted-foreground hover:text-primary transition-colors">Portfolio</a>
          <a href="#contact" className="text-xs text-muted-foreground hover:text-primary transition-colors">Contact</a>
        </div>

        <div className="flex items-center gap-4">
          <a
            href="https://github.com/HamzaDoingCode"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary transition-colors"
            aria-label="GitHub"
          >
            <Github size={20} />
          </a>
          <a
            href="https://www.linkedin.com/in/hamza-ahsan-3a2761367/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary transition-colors"
            aria-label="LinkedIn"
          >
            <Linkedin size={20} />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
