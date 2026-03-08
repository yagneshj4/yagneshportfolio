const Footer = () => {
  return (
    <footer className="py-8 border-t border-border/50">
      <div className="container mx-auto px-6 max-w-6xl flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
          <span className="font-mono text-[10px] text-muted-foreground tracking-wider">
            YY.system v2.0
          </span>
        </div>
        <p className="font-mono text-[10px] text-muted-foreground/50 tracking-wide">
          © {new Date().getFullYear()} Yallapu Yagnesh — Engineered with precision
        </p>
        <div className="flex gap-4">
          {[
            { label: "GitHub", url: "https://github.com/yagneshj4" },
            { label: "LinkedIn", url: "https://github.com/yagneshj4" },
            { label: "LeetCode", url: "https://www.linkedin.com/in/yagnesh-yallapu-760b98336/" },
          ].map((s) => (
            <a key={s.label} href={s.url} target="_blank" rel="noopener noreferrer" className="font-mono text-[10px] text-muted-foreground/50 hover:text-accent transition-colors duration-200">
              {s.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
