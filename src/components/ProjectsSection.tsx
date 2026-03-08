import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { TrendingUp, ShieldCheck, Clock, BarChart3, Github, ExternalLink, Terminal } from "lucide-react";

const projects = [
  {
    title: "MarketSage",
    subtitle: "AI Stock Advisory Platform",
    category: "AI / FinTech",
    problem: "Retail investors struggle to interpret complex market data and make informed investment decisions without professional advisory services.",
    solution: "Built an AI-powered Indian stock market advisory platform that delivers beginner-friendly investment insights through real-time financial data integration and intelligent analysis.",
    stack: ["TypeScript", "APIs", "Financial Data", "Scalable Architecture"],
    metrics: ["AI-Powered Insights", "Real-Time Data", "Scalable Frontend"],
    icon: TrendingUp,
    github: "https://github.com/yagneshj4/MarketSage",
    live: "https://market-sage-theta.vercel.app/",
    id: "001",
  },
  {
    title: "AI Fraud Detection",
    subtitle: "E-commerce Security System",
    category: "Machine Learning",
    problem: "E-commerce platforms face significant financial losses from fraudulent transactions and user abuse that traditional rule-based systems fail to catch.",
    solution: "Designed a machine learning system for detecting fraudulent transactions using pattern recognition, suspicious behavior analysis, and cloud-based ML model deployment on Azure.",
    stack: ["Python", "Machine Learning", "Azure", "Data Analysis"],
    metrics: ["ML-Based Detection", "Pattern Recognition", "Cloud Deployed"],
    icon: ShieldCheck,
    github: "https://github.com/yagneshj4/ai-ecommerce-fraud-detection",
    live: "https://github.com/yagneshj4/ai-ecommerce-fraud-detection",
    id: "002",
  },
  {
    title: "Time-Stack",
    subtitle: "Productivity Web Application",
    category: "Full-Stack",
    problem: "Professionals and students lack a unified tool for task scheduling, time tracking, and productivity analytics in a single modern interface.",
    solution: "Developed a full-stack productivity application with task scheduling, workflow management, and an analytics dashboard — built with a responsive modern UI and RESTful backend.",
    stack: ["TypeScript", "Full-Stack", "REST APIs", "Modern UI"],
    metrics: ["Task Management", "Analytics Dashboard", "Responsive Design"],
    icon: Clock,
    github: "https://github.com/yagneshj4/Time-Stack",
    live: "https://github.com/yagneshj4/Time-Stack",
    id: "003",
  },
  {
    title: "MBDAaaS-EPICS",
    subtitle: "Big Data Analytics Platform",
    category: "Big Data / ML",
    problem: "Organizations need scalable, modular analytics pipelines that handle data generation, anonymization, anomaly detection, and visualization end-to-end.",
    solution: "Built a modular Big Data Analytics-as-a-Service platform implementing data anonymization, ML-based anomaly detection, and interactive visualization dashboards for large-scale datasets.",
    stack: ["Python", "Machine Learning", "Big Data", "Data Visualization"],
    metrics: ["End-to-End Pipeline", "Anomaly Detection", "Interactive Dashboards"],
    icon: BarChart3,
    github: "https://github.com/yagneshj4/MBDAaaS-EPICS-Project",
    live: "https://github.com/yagneshj4/MBDAaaS-EPICS-Project",
    id: "004",
  },
];

const ProjectsSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" className="py-24 md:py-32 relative">
      <div className="container mx-auto px-6 max-w-6xl" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-end justify-between mb-12"
        >
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="h-px w-6 bg-accent/60" />
              <span className="font-mono text-[10px] text-accent tracking-[0.3em] uppercase">Build Archives</span>
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold">Featured Builds</h2>
          </div>
          <p className="hidden md:block font-mono text-[10px] text-muted-foreground max-w-xs text-right tracking-wide">
            Production-grade systems with real-world impact
          </p>
        </motion.div>

        <div className="space-y-4">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group glass-panel rounded-xl overflow-hidden hover:border-accent/20 hover:shadow-cyber transition-all duration-500"
            >
              {/* Header bar */}
              <div className="flex items-center justify-between px-6 py-3 border-b border-border/50 bg-secondary/30">
                <div className="flex items-center gap-3">
                  <Terminal size={12} className="text-accent" />
                  <span className="font-mono text-[10px] text-muted-foreground tracking-wider">BUILD_{project.id}</span>
                  <span className="font-mono text-[10px] text-muted-foreground/50">|</span>
                  <span className="font-mono text-[10px] text-accent/80 tracking-wide">{project.category}</span>
                </div>
                <div className="flex gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-accent/40" />
                  <span className="w-2 h-2 rounded-full bg-primary/40" />
                  <span className="w-2 h-2 rounded-full bg-muted-foreground/20" />
                </div>
              </div>

              <div className="p-6">
                <div className="grid lg:grid-cols-12 gap-6">
                  <div className="lg:col-span-8 space-y-4">
                    <div className="flex items-center gap-3">
                      <project.icon size={20} className="text-accent" strokeWidth={1.5} />
                      <h3 className="font-heading text-xl md:text-2xl font-bold group-hover:text-accent transition-colors duration-300">
                        {project.title}
                      </h3>
                      <span className="text-sm text-muted-foreground font-light">— {project.subtitle}</span>
                    </div>

                    <div className="space-y-3 pl-[32px]">
                      <div>
                        <span className="font-mono text-[10px] text-accent/70 tracking-widest uppercase">Problem</span>
                        <p className="text-xs text-muted-foreground leading-relaxed mt-1">{project.problem}</p>
                      </div>
                      <div>
                        <span className="font-mono text-[10px] text-accent/70 tracking-widest uppercase">Solution</span>
                        <p className="text-xs text-muted-foreground leading-relaxed mt-1">{project.solution}</p>
                      </div>
                    </div>

                    <div className="flex gap-2 pl-[32px] pt-1">
                      <a href={project.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-mono text-[10px] px-3 py-1.5 rounded-md border border-border text-muted-foreground hover:text-accent hover:border-accent/30 transition-all duration-200">
                        <Github size={12} /> source
                      </a>
                      <a href={project.live} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-mono text-[10px] px-3 py-1.5 rounded-md bg-accent/10 text-accent border border-accent/20 hover:bg-accent/20 transition-all duration-200">
                        <ExternalLink size={12} /> demo
                      </a>
                    </div>
                  </div>

                  <div className="lg:col-span-4 space-y-4">
                    <div>
                      <span className="font-mono text-[10px] text-muted-foreground/50 tracking-widest uppercase">Stack</span>
                      <div className="flex flex-wrap gap-1.5 mt-2">
                        {project.stack.map((t) => (
                          <span key={t} className="font-mono text-[10px] px-2.5 py-1 rounded-md bg-secondary text-muted-foreground border border-border">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <span className="font-mono text-[10px] text-muted-foreground/50 tracking-widest uppercase">Impact</span>
                      <div className="flex flex-wrap gap-1.5 mt-2">
                        {project.metrics.map((m) => (
                          <span key={m} className="font-mono text-[10px] px-2.5 py-1 rounded-md bg-accent/10 text-accent border border-accent/20">
                            {m}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
