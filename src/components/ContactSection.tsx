import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ArrowUpRight, Mail, MapPin, Phone, Download, Terminal, CheckCircle, AlertCircle } from "lucide-react";

const ContactSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    try {
      const res = await fetch("https://formspree.io/f/mgonvrww", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: formState.name,
          email: formState.email,
          message: formState.message,
        }),
      });
      if (res.ok) {
        setStatus("success");
        setFormState({ name: "", email: "", message: "" });
        setTimeout(() => setStatus("idle"), 5000);
      } else {
        setStatus("error");
        setTimeout(() => setStatus("idle"), 5000);
      }
    } catch {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 5000);
    }
  };

  return (
    <section id="contact" className="py-24 md:py-32 relative">
      <div className="container mx-auto px-6 max-w-6xl" ref={ref}>
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="space-y-8"
          >
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="h-px w-6 bg-accent/60" />
                <span className="font-mono text-[10px] text-accent tracking-[0.3em] uppercase">Transmission Channel</span>
              </div>
              <h2 className="font-heading text-3xl md:text-4xl font-bold leading-tight">
                Let's build something great together
              </h2>
              <p className="text-sm text-muted-foreground mt-4 max-w-md">
                Looking for a software engineering intern or collaborator? I'd love to connect
                and discuss how I can contribute to your team.
              </p>
            </div>

            <div className="space-y-3">
              <a
                href="mailto:yagneshyallapu@gmail.com"
                className="group flex items-center gap-3 text-sm text-muted-foreground hover:text-accent transition-colors p-3 rounded-lg hover:bg-accent/5"
              >
                <Mail size={16} className="text-accent" />
                <span className="font-mono text-xs">yagneshyallapu@gmail.com</span>
                <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity ml-auto" />
              </a>
              <a
                href="tel:+919704254528"
                className="group flex items-center gap-3 text-sm text-muted-foreground hover:text-accent transition-colors p-3 rounded-lg hover:bg-accent/5"
              >
                <Phone size={16} className="text-accent" />
                <span className="font-mono text-xs">+91 97042 54528</span>
                <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity ml-auto" />
              </a>
              <div className="flex items-center gap-3 text-sm text-muted-foreground p-3">
                <MapPin size={16} className="text-accent" />
                <span className="font-mono text-xs">Vijayawada, Andhra Pradesh, India</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {[
                { label: "GitHub", url: "https://github.com/yagneshj4" },
                { label: "LinkedIn", url: "https://www.linkedin.com/in/yagnesh-yallapu-760b98336/" },
                { label: "LeetCode", url: "https://leetcode.com/u/20F3L0u8Bg/" },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-[10px] px-3 py-1.5 rounded-md border border-border text-muted-foreground hover:text-accent hover:border-accent/30 transition-all duration-200"
                >
                  {social.label}
                </a>
              ))}
            </div>

            <a
              href="#"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-accent/10 text-accent border border-accent/20 font-mono text-xs font-medium hover:bg-accent/20 hover:border-accent/40 transition-all duration-300"
            >
              <Download size={14} />
              download_resume
            </a>
          </motion.div>

          {/* Form */}
          <motion.form
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="glass-panel rounded-xl overflow-hidden"
            onSubmit={handleSubmit}
          >
            {/* Terminal header */}
            <div className="flex items-center gap-2 px-5 py-3 border-b border-border/50 bg-secondary/30">
              <Terminal size={12} className="text-accent" />
              <span className="font-mono text-[10px] text-muted-foreground tracking-wider">new_message.sh</span>
              <div className="flex gap-1.5 ml-auto">
                <span className="w-2 h-2 rounded-full bg-accent/40" />
                <span className="w-2 h-2 rounded-full bg-primary/40" />
                <span className="w-2 h-2 rounded-full bg-muted-foreground/20" />
              </div>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <label htmlFor="contact-name" className="font-mono text-[10px] text-muted-foreground tracking-wider uppercase mb-2 block">Full Name</label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={formState.name}
                  onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg bg-secondary/50 border border-border text-foreground font-mono text-xs focus:outline-none focus:ring-1 focus:ring-accent/40 focus:border-accent/40 transition-all placeholder:text-muted-foreground/40"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label htmlFor="contact-email" className="font-mono text-[10px] text-muted-foreground tracking-wider uppercase mb-2 block">Email Address</label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={formState.email}
                  onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg bg-secondary/50 border border-border text-foreground font-mono text-xs focus:outline-none focus:ring-1 focus:ring-accent/40 focus:border-accent/40 transition-all placeholder:text-muted-foreground/40"
                  placeholder="you@example.com"
                />
              </div>
              <div>
                <label htmlFor="contact-message" className="font-mono text-[10px] text-muted-foreground tracking-wider uppercase mb-2 block">Message</label>
                <textarea
                  id="contact-message"
                  required
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  rows={5}
                  className="w-full px-4 py-3 rounded-lg bg-secondary/50 border border-border text-foreground font-mono text-xs focus:outline-none focus:ring-1 focus:ring-accent/40 focus:border-accent/40 transition-all resize-none placeholder:text-muted-foreground/40"
                  placeholder="// describe your project or opportunity..."
                />
              </div>

              {status === "success" && (
                <div className="flex items-center gap-2 text-accent font-mono text-xs p-3 rounded-lg bg-accent/10 border border-accent/20">
                  <CheckCircle size={14} />
                  ✔ Message transmitted successfully
                </div>
              )}
              {status === "error" && (
                <div className="flex items-center gap-2 text-destructive font-mono text-xs p-3 rounded-lg bg-destructive/10 border border-destructive/20">
                  <AlertCircle size={14} />
                  Transmission failed. Please try again.
                </div>
              )}

              <button
                type="submit"
                disabled={status === "submitting"}
                className="w-full py-3 rounded-lg bg-accent/10 text-accent border border-accent/20 font-mono text-xs font-medium hover:bg-accent/20 hover:border-accent/40 hover:shadow-[0_0_15px_hsl(var(--accent)/0.15)] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {status === "submitting" ? "transmitting..." : "transmit_message →"}
              </button>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
