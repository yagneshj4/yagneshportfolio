import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Brain, Code2, ShieldCheck, BookOpen } from "lucide-react";

const modules = [
  {
    icon: Brain,
    title: "Systems Thinker",
    desc: "I design scalable system architectures with clean modular structure, efficient data flow, and strong separation of concerns.",
    tag: "ARCH",
  },
  {
    icon: Code2,
    title: "Full-Stack Builder",
    desc: "From backend logic to responsive user interfaces, I build complete academic and personal projects with performance, reliability, and usability in mind.",
    tag: "DEV",
  },
  {
    icon: ShieldCheck,
    title: "Quality Driven",
    desc: "I prioritize robust testing, edge-case handling, and data integrity to ensure software reliability and long-term maintainability.",
    tag: "QA",
  },
  {
    icon: BookOpen,
    title: "Continuous Learner",
    desc: "Solved 50+ DSA problems, earned industry-recognized certifications, and constantly exploring modern tools, frameworks, and technologies.",
    tag: "LEARN",
  },
];

const AboutSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-24 md:py-32 relative">
      <div className="container mx-auto px-6 max-w-6xl" ref={ref}>
        {/* Section header */}
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="lg:col-span-4"
          >
            <div className="flex items-center gap-2 mb-4">
              <span className="h-px w-6 bg-accent/60" />
              <span className="font-mono text-[10px] text-accent tracking-[0.3em] uppercase">Profile Module</span>
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold leading-tight">
              Engineering solutions that matter
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-8 space-y-6"
          >
            <div className="glass-panel rounded-xl p-6 space-y-4">
              <div className="flex items-center gap-2 mb-1">
                <span className="w-2 h-2 rounded-full bg-accent/60" />
                <span className="font-mono text-[10px] text-muted-foreground tracking-wider uppercase">Bio</span>
              </div>
              <p className="text-sm md:text-[15px] text-muted-foreground leading-relaxed">
                I'm a 3rd-year B.Tech Information Technology student at VR Siddhartha Engineering
                College, building strong hands-on expertise in MERN stack development and AI/ML
                technologies.
              </p>
              <p className="text-sm md:text-[15px] text-muted-foreground leading-relaxed">
                Through academic and self-driven projects, I've engineered full-stack applications
                that automate workflows — reducing manual effort by up to 70%.
              </p>
              <p className="text-sm md:text-[15px] text-muted-foreground leading-relaxed">
                My focus spans scalable system architecture, REST API engineering, database
                optimization, and emerging AI solutions. I'm driven to transform complex challenges
                into reliable, production-ready software.
              </p>
              <p className="text-xs text-muted-foreground/70 italic mt-2 font-mono">
                ⚡ Fun fact: Every bug I fix teaches me more than any tutorial ever could.
              </p>
            </div>

            {/* Capability cards */}
            <div className="grid sm:grid-cols-2 gap-3">
              {modules.map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                  className="group glass-panel rounded-xl p-5 hover:border-accent/20 hover:shadow-cyber transition-all duration-300"
                >
                  <div className="flex items-center justify-between mb-3">
                    <item.icon size={18} className="text-accent" strokeWidth={1.5} />
                    <span className="font-mono text-[9px] text-muted-foreground/50 tracking-widest">{item.tag}</span>
                  </div>
                  <h3 className="font-heading font-semibold text-sm mb-2">{item.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
