import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Sun, Moon, Terminal } from "lucide-react";

const navLinks = [
  { label: "// about", href: "#about" },
  { label: "// builds", href: "#projects" },
  { label: "// skills", href: "#skills" },
  { label: "// journey", href: "#education" },
  { label: "// contact", href: "#contact" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dark, setDark] = useState(true);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "glass border-b border-border/50 py-3" : "py-5"
      }`}
    >
      <div className="container mx-auto flex items-center justify-between px-6 max-w-6xl">
        <a
          href="#"
          onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
          className="flex items-center gap-2.5 group"
        >
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-border/50 bg-card/50">
            <Terminal size={14} className="text-accent" strokeWidth={2} />
            <span className="font-mono text-xs font-medium tracking-wider text-foreground">
              YY
            </span>
          </div>
        </a>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-mono text-xs text-muted-foreground hover:text-accent px-3 py-2 rounded-md hover:bg-accent/5 transition-all duration-200"
            >
              {link.label}
            </a>
          ))}
          <div className="w-px h-4 bg-border mx-2" />
          <button
            onClick={toggleTheme}
            className="p-2 rounded-md text-muted-foreground hover:text-accent hover:bg-accent/5 transition-all duration-200"
            aria-label="Toggle theme"
          >
            {dark ? <Sun size={14} /> : <Moon size={14} />}
          </button>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-foreground p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass border-b border-border/50"
          >
            <div className="container mx-auto px-6 py-6 flex flex-col gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="font-mono text-sm text-muted-foreground hover:text-accent py-2 px-3 rounded-md hover:bg-accent/5 transition-all"
                >
                  {link.label}
                </a>
              ))}
              <div className="h-px bg-border my-2" />
              <button
                onClick={toggleTheme}
                className="flex items-center gap-2 font-mono text-sm text-muted-foreground hover:text-accent py-2 px-3 rounded-md hover:bg-accent/5 transition-all"
              >
                {dark ? <Sun size={14} /> : <Moon size={14} />}
                {dark ? "light_mode" : "dark_mode"}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
