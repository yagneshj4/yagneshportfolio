import { motion } from "framer-motion";
import { Github, Linkedin, Code2, ArrowRight, Zap } from "lucide-react";
import { useEffect, useState, useRef } from "react";

const StatusIndicator = () => (
  <div className="flex items-center gap-2">
    <span className="relative flex h-2 w-2">
      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
      <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
    </span>
    <span className="font-mono text-[10px] text-accent tracking-wider uppercase">System Active</span>
  </div>
);

const TypewriterText = ({ text, delay = 0 }: { text: string; delay?: number }) => {
  const [displayed, setDisplayed] = useState("");
  const [started, setStarted] = useState(false);
  
  useEffect(() => {
    const timer = setTimeout(() => setStarted(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);

  useEffect(() => {
    if (!started) return;
    let i = 0;
    const interval = setInterval(() => {
      if (i <= text.length) {
        setDisplayed(text.slice(0, i));
        i++;
      } else {
        clearInterval(interval);
      }
    }, 40);
    return () => clearInterval(interval);
  }, [started, text]);

  return <span>{displayed}<span className="animate-pulse text-accent">|</span></span>;
};

// Floating particles component
const FloatingParticles = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const particles: { x: number; y: number; vx: number; vy: number; size: number; opacity: number }[] = [];
    const count = 35;

    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.15,
        vy: (Math.random() - 0.5) * 0.15,
        size: Math.random() * 1.5 + 0.5,
        opacity: Math.random() * 0.25 + 0.05,
      });
    }

    let animId: number;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(99, 102, 241, ${p.opacity})`;
        ctx.fill();
      }
      animId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />;
};

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-20 md:pt-0">
      {/* Grid background */}
      <div className="absolute inset-0 grid-pattern opacity-40" />
      
      {/* Radial glow effects */}
      <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full bg-primary/[0.04] blur-[150px]" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-accent/[0.03] blur-[120px]" />

      {/* Floating particles */}
      <FloatingParticles />

      {/* Scanline overlay */}
      <div className="absolute inset-0 scanline pointer-events-none" />

      <div className="container mx-auto px-6 max-w-6xl relative z-10">
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          {/* Main content */}
          <div className="lg:col-span-7 space-y-8">
            {/* System status */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <StatusIndicator />
            </motion.div>

            {/* Identity label */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="font-mono text-xs text-muted-foreground tracking-[0.3em] uppercase"
            >
              &lt;aspiring.software.engineer /&gt;
            </motion.div>

            {/* Main headline */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="space-y-2"
            >
              <h1 className="font-heading text-4xl md:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-[-0.03em]">
                <span className="text-foreground">I Engineer</span>
                <br />
                <span className="relative inline-block">
                  {/* Radial glow behind "Solutions" */}
                  <span className="absolute inset-0 -inset-x-8 -inset-y-4 bg-primary/[0.12] blur-[60px] rounded-full pointer-events-none" />
                  <span className="relative text-gradient">Solutions</span>
                </span>
              </h1>
              <p className="font-heading text-lg md:text-xl text-muted-foreground/80 font-light">
                from idea → to production
              </p>
            </motion.div>

            {/* Bio */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="text-sm md:text-[15px] text-muted-foreground max-w-lg leading-relaxed"
            >
              Aspiring Software Developer with hands-on experience in MERN stack
              and AI technologies, focused on building scalable applications
              and solving real-world challenges.
            </motion.p>

            {/* Action buttons with hover lift */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.7 }}
              className="flex flex-wrap items-center gap-3"
            >
              <a
                href="#projects"
                className="group inline-flex items-center gap-2.5 px-6 py-3 rounded-lg bg-accent/10 text-accent border border-accent/20 font-mono text-xs font-medium hover:bg-accent/20 hover:border-accent/40 hover:-translate-y-0.5 hover:shadow-[0_8px_24px_-8px_hsl(var(--accent)/0.3)] transition-all duration-300 ease-out"
              >
                <Zap size={14} />
                View Projects
                <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-border text-muted-foreground font-mono text-xs font-medium hover:text-foreground hover:border-muted-foreground/30 hover:bg-card/50 hover:-translate-y-0.5 hover:shadow-[0_8px_20px_-8px_hsl(var(--foreground)/0.08)] transition-all duration-300 ease-out"
              >
                Contact Me
              </a>
            </motion.div>

            {/* Social links — enlarged */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.9 }}
              className="flex items-center gap-2 pt-2"
            >
              {[
                { icon: Github, href: "https://github.com/yagneshj4", label: "GitHub" },
                { icon: Linkedin, href: "https://www.linkedin.com/in/yagnesh-yallapu-760b98336/", label: "LinkedIn" },
                { icon: Code2, href: "https://leetcode.com/u/20F3L0u8Bg/", label: "LeetCode" },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="group p-3 rounded-lg text-muted-foreground/60 hover:text-accent hover:bg-accent/5 hover:-translate-y-0.5 transition-all duration-300"
                >
                  <Icon size={20} strokeWidth={1.5} />
                </a>
              ))}
            </motion.div>
          </div>

          {/* Right panel - System stats */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="lg:col-span-5 hidden lg:block"
          >
            <div className="glass-panel rounded-xl p-6 space-y-5">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] text-muted-foreground tracking-wider uppercase">System Profile</span>
                <div className="flex gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-accent/60" />
                  <span className="w-2 h-2 rounded-full bg-primary/60" />
                  <span className="w-2 h-2 rounded-full bg-muted-foreground/30" />
                </div>
              </div>
              
              <div className="h-px bg-border" />
              
              <div className="space-y-4 font-mono text-xs">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">name</span>
                  <span className="text-foreground">Yallapu Yagnesh</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">role</span>
                  <span className="text-accent">Aspiring Software Engineer</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">stack</span>
                  <span className="text-foreground">MERN · Python · Java</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">focus</span>
                  <span className="text-foreground">AI / ML · Scalable Systems</span>
                </div>
              </div>

              <div className="h-px bg-border" />

              <div className="space-y-2">
                <span className="font-mono text-[10px] text-muted-foreground tracking-wider uppercase">Expertise</span>
                <div className="flex flex-wrap gap-1.5">
                  {["MERN Stack", "AI / ML", "REST APIs", "DBMS", "System Design", "Cloud"].map((tag) => (
                    <span key={tag} className="font-mono text-[10px] px-2.5 py-1 rounded-md bg-secondary text-muted-foreground border border-border">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom terminal line */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="font-mono text-[10px] text-muted-foreground/40 tracking-wider">
          <TypewriterText text="scroll to explore ↓" delay={2000} />
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
