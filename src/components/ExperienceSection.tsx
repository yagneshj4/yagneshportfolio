import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { GraduationCap, Award, Trophy, Users, ShieldCheck, Code2, Medal } from "lucide-react";

const education = [
  {
    period: "2023 — 2027",
    title: "B.Tech in Information Technology",
    institution: "VR Siddhartha Engineering College, Vijayawada",
    description: "Pursuing IT with focus on software engineering, data structures, and full-stack development. Building real-world projects alongside coursework.",
    coursework: ["DSA", "DBMS", "OOP", "OS", "Networks", "Software Engineering"],
    icon: GraduationCap,
  },
  {
    period: "2021 — 2023",
    title: "Intermediate (MPC) — 94.8%",
    institution: "Board of Intermediate Education, AP",
    description: "Achieved exceptional academic performance in Mathematics, Physics, and Chemistry.",
    coursework: [],
    icon: Award,
  },
  {
    period: "2021",
    title: "SSC — 97.3%",
    institution: "Board of Secondary Education, AP",
    description: "Graduated with outstanding marks, demonstrating strong academic foundation.",
    coursework: [],
    icon: Trophy,
  },
];

const leadership = [
  {
    role: "Event Coordinator — Technical Hackathons & College Tech Events",
    description: "Led planning and execution of large-scale technical events, managing operations, participants, and technical tracks.",
    highlights: ["200+ Participants", "2 National-Level Hackathons", "24-Hour Operations", "Multi-Track Management", "Leadership & Coordination"],
    events: [
      {
        name: "Omnitrix National-Level Hackathon (24 Hours)",
        org: "ACM & IEEE Student Chapters",
        points: [
          "Coordinated logistics for 200+ participants",
          "Managed multiple technical tracks, mentor sessions, and judging panels",
          "Oversaw onboarding, scheduling, and event flow",
        ],
      },
      {
        name: "CodeFusion National-Level Hackathon (24 Hours)",
        org: "CSE & IT Departments — Research Conclave",
        points: [
          "Core organizer of a college-hosted national hackathon",
          "Managed problem statements, evaluation workflow, and event operations",
          "Coordinated volunteers and technical support teams",
        ],
      },
    ],
  },
];

const certificationCategories = [
  {
    title: "Professional Certifications",
    icon: ShieldCheck,
    items: [
      "NPTEL Certified — The Joy of Computing Using Python",
      "NPTEL Certified — Foundations of R Software",
      "NPTEL Certified — Problem Solving Through Programming in C",
      "HackerRank Certified — Problem Solving & Java Programming",
      "Cisco Networking Academy (NetAcad) — Switching, Routing, and Wireless Essentials",
      "Cisco Networking Academy (NetAcad) — Introduction to Networks",
    ],
  },
  {
    title: "Technical Achievements",
    icon: Code2,
    items: [
      "Solved 250+ DSA Problems across LeetCode, HackerRank & competitive platforms",
      "Developed multiple production-ready full-stack applications using MERN stack & AI tools",
      "Designed scalable REST APIs and optimized high-performance database systems",
    ],
  },
  {
    title: "Competitive & Academic Recognition",
    icon: Medal,
    items: [
      "Top 3 Finalist — CBIT Hyderabad National Hackathon",
      "Organizer & Finalist in National-Level 24-Hour Hackathons (Omnitrix & CodeFusion)",
      "Ranked among Top Academic Performers (Top 3%) in B.Tech IT Program",
      "Active contributor to open-source projects and student tech communities",
    ],
  },
];

const ExperienceSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="education" className="py-24 md:py-32 relative">
      <div className="container mx-auto px-6 max-w-6xl" ref={ref}>
        {/* Education */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <div className="flex items-center gap-2 mb-4">
            <span className="h-px w-6 bg-accent/60" />
            <span className="font-mono text-[10px] text-accent tracking-[0.3em] uppercase">Journey Log</span>
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold">Academic & Project Experience</h2>
        </motion.div>

        <div className="relative mb-20">
          <div className="absolute left-0 md:left-[180px] top-0 bottom-0 w-px bg-border" />
          <div className="space-y-12">
            {education.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative grid md:grid-cols-[180px_1fr] gap-6"
              >
                <div className="font-mono text-[11px] text-muted-foreground pt-1 tracking-wide">{item.period}</div>
                <div className="absolute left-0 md:left-[180px] top-2 w-2 h-2 rounded-full bg-accent -translate-x-[3px] border-2 border-background" />
                <div className="pl-6 md:pl-8 glass-panel rounded-xl p-5">
                  <h3 className="font-heading font-bold text-base">{item.title}</h3>
                  <p className="font-mono text-[10px] text-accent mt-1 tracking-wide">{item.institution}</p>
                  <p className="text-xs text-muted-foreground mt-2 leading-relaxed">{item.description}</p>
                  {item.coursework.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {item.coursework.map((c) => (
                        <span key={c} className="font-mono text-[10px] px-2.5 py-1 rounded-md bg-secondary text-muted-foreground border border-border">
                          {c}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Certifications & Recognition */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mb-8"
        >
          <div className="flex items-center gap-2 mb-4">
            <span className="h-px w-6 bg-accent/60" />
            <span className="font-mono text-[10px] text-accent tracking-[0.3em] uppercase">Achievements</span>
          </div>
          <h2 className="font-heading text-2xl md:text-3xl font-bold">Certifications & Recognition</h2>
        </motion.div>

        <div className="space-y-6 mb-20">
          {certificationCategories.map((cat, ci) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.35 + ci * 0.1 }}
              className="glass-panel rounded-xl p-5"
            >
              <div className="flex items-center gap-2.5 mb-4">
                <cat.icon size={16} className="text-accent" strokeWidth={1.5} />
                <h3 className="font-heading font-semibold text-sm">{cat.title}</h3>
              </div>
              <div className="grid sm:grid-cols-2 gap-2">
                {cat.items.map((item) => (
                  <div key={item} className="flex items-start gap-2.5 py-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0 mt-1.5" />
                    <span className="text-xs text-muted-foreground leading-relaxed">{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Leadership */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mb-8"
        >
          <div className="flex items-center gap-2 mb-4">
            <span className="h-px w-6 bg-accent/60" />
            <span className="font-mono text-[10px] text-accent tracking-[0.3em] uppercase">Impact</span>
          </div>
          <h2 className="font-heading text-2xl md:text-3xl font-bold">Leadership</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-3">
          {leadership.map((item, i) => (
            <motion.div
              key={item.role}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.6 + i * 0.1 }}
              className="glass-panel rounded-xl p-5 hover:border-accent/20 hover:shadow-cyber transition-all duration-300"
            >
              <div className="flex items-center gap-2.5 mb-3">
                <Users size={16} className="text-accent" strokeWidth={1.5} />
                <h3 className="font-heading font-semibold text-sm">{item.role}</h3>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed mb-3">{item.description}</p>
              {item.events && item.events.length > 0 && (
                <div className="space-y-3 mb-3">
                  {item.events.map((event) => (
                    <div key={event.name} className="pl-3 border-l border-accent/20">
                      <p className="font-mono text-[11px] font-semibold text-foreground">{event.name}</p>
                      <p className="font-mono text-[10px] text-accent mb-1.5">{event.org}</p>
                      <ul className="space-y-1">
                        {event.points.map((point) => (
                          <li key={point} className="text-[11px] text-muted-foreground flex items-start gap-1.5">
                            <span className="w-1 h-1 rounded-full bg-accent/60 mt-1.5 shrink-0" />
                            {point}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
              <div className="flex flex-wrap gap-1.5">
                {item.highlights.map((h) => (
                  <span key={h} className="font-mono text-[10px] px-2.5 py-1 rounded-md bg-accent/10 text-accent border border-accent/20">
                    {h}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
