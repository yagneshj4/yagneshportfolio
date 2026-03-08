import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Code2, Globe, Database, Server, Terminal, Layers } from "lucide-react";

const skills = [
  {
    icon: Code2,
    title: "Programming Languages",
    items: ["Java", "Python", "C", "JavaScript"],
    tag: "LANG",
  },
  {
    icon: Layers,
    title: "CS Foundations",
    items: ["Data Structures", "Algorithms", "Object-Oriented Programming", "Operating Systems (OS)", "Computer Networks (CN)"],
    tag: "CORE",
  },
  {
    icon: Globe,
    title: "Frontend Development",
    items: ["HTML5", "CSS3", "JavaScript (ES6+)", "React.js", "Bootstrap / Tailwind CSS"],
    tag: "FRONT",
  },
  {
    icon: Server,
    title: "Backend Development",
    items: ["Node.js", "Express.js", "REST API Development", "Auth & Session Management"],
    tag: "BACK",
  },
  {
    icon: Database,
    title: "Databases",
    items: ["MySQL", "PostgreSQL", "MongoDB"],
    tag: "DB",
  },
  {
    icon: Terminal,
    title: "Tools & Platforms",
    items: ["Git", "GitHub", "Linux", "VS Code", "Postman"],
    tag: "TOOL",
  },
];

const SkillsSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="py-24 md:py-32 relative">
      <div className="absolute inset-0 grid-pattern opacity-20" />
      <div className="container mx-auto px-6 max-w-6xl relative" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <div className="flex items-center gap-2 justify-center mb-4">
            <span className="h-px w-6 bg-accent/60" />
            <span className="font-mono text-[10px] text-accent tracking-[0.3em] uppercase">Capability Matrix</span>
            <span className="h-px w-6 bg-accent/60" />
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold">Technical Skills</h2>
          <p className="text-sm text-muted-foreground mt-3 max-w-md mx-auto">
            A comprehensive toolkit built through hands-on project development and continuous learning.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {skills.map((skill, i) => (
            <motion.div
              key={skill.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="group glass-panel rounded-xl p-5 hover:border-accent/20 hover:shadow-cyber transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-4">
                <skill.icon size={18} className="text-accent" strokeWidth={1.5} />
                <span className="font-mono text-[9px] text-muted-foreground/40 tracking-widest">{skill.tag}</span>
              </div>
              <h3 className="font-heading font-semibold text-sm mb-3">{skill.title}</h3>
              <ul className="space-y-1.5">
                {skill.items.map((item) => (
                  <li key={item} className="text-xs text-muted-foreground flex items-center gap-2 font-mono">
                    <span className="w-1 h-1 rounded-full bg-accent/50" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
