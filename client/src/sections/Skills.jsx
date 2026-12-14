
import { motion } from "framer-motion";
import {
  Code2,
  Monitor,
  Server,
  Database,
  BrainCircuit,
  Wrench,
  Rocket,
  Sparkles,
  Layers3
} from "lucide-react";

const skillGroups = [
  {
    title: "Programming Languages",
    subtitle: "Languages I work with",
    icon: Code2,
    color: "blue",
    skills: ["JavaScript", "Java", "HTML5", "CSS3"]
  },
  {
    title: "Frontend Development",
    subtitle: "Building responsive user interfaces",
    icon: Monitor,
    color: "cyan",
    skills: [
      "React.js",
      "Redux Toolkit",
      "Tailwind CSS",
      "Framer Motion"
    ]
  },
  {
    title: "Backend Development",
    subtitle: "Server-side development",
    icon: Server,
    color: "indigo",
    skills: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "JWT Authentication"
    ]
  },
  {
    title: "Database Management",
    subtitle: "Storing and managing data",
    icon: Database,
    color: "emerald",
    skills: ["MongoDB", "MySQL", "SQL", "CRUD Operations"]
  },
  {
    title: "AI Integration",
    subtitle: "Building AI-powered applications",
    icon: BrainCircuit,
    color: "purple",
    skills: [
      "Gemini AI",
      "Groq API",
      "RAG",
      "Prompt Engineering",
      "AI API Integration"
    ]
  },
  {
    title: "Developer Tools & Deployment",
    subtitle: "Tools for development and delivery",
    icon: Wrench,
    color: "orange",
    skills: [
      "Git",
      "GitHub",
      "VS Code",
      "Postman",
      "Docker",
      "Render"
    ]
  }
];

const colorStyles = {
  blue: "bg-blue-50 text-blue-700 border-blue-100",
  cyan: "bg-cyan-50 text-cyan-700 border-cyan-100",
  indigo: "bg-indigo-50 text-indigo-700 border-indigo-100",
  emerald: "bg-emerald-50 text-emerald-700 border-emerald-100",
  purple: "bg-purple-50 text-purple-700 border-purple-100",
  orange: "bg-orange-50 text-orange-700 border-orange-100"
};

const Skills = () => {
  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-slate-50 px-5 py-24 sm:px-8 lg:px-16"
    >
      <div className="mx-auto max-w-6xl">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-14 text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-2 text-sm font-semibold text-blue-700 shadow-sm">
            <Sparkles size={16} />
            MY TECH STACK
          </span>

          <h2 className="mt-5 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
            Skills & <span className="text-blue-700">Technologies</span>
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-500 sm:text-base">
            Technologies, tools and modern development practices
            I use to build full-stack and AI-powered applications.
          </p>
        </motion.div>

        {/* MERN Stack Highlight */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-10 overflow-hidden rounded-3xl bg-gradient-to-r from-slate-950 via-blue-950 to-blue-800 p-7 text-white shadow-xl shadow-blue-900/10 sm:p-9"
        >
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <div className="mb-3 flex items-center gap-2 text-blue-200">
                <Layers3 size={19} />
                <span className="text-xs font-bold uppercase tracking-[0.2em]">
                  Primary Development Stack
                </span>
              </div>

              <h3 className="text-2xl font-extrabold sm:text-3xl">
                MERN Stack Development
              </h3>

              <p className="mt-2 max-w-xl text-sm leading-6 text-blue-100/80">
                Developing full-stack web applications with modern
                frontend, backend and database technologies.
              </p>
            </div>

            <div className="flex flex-wrap gap-2 md:max-w-sm md:justify-end">
              {["MongoDB", "Express.js", "React.js", "Node.js"].map(
                (tech) => (
                  <span
                    key={tech}
                    className="rounded-xl border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-white backdrop-blur-sm"
                  >
                    {tech}
                  </span>
                )
              )}
            </div>
          </div>
        </motion.div>

        {/* Skill Categories */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, index) => {
            const Icon = group.icon;

            return (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.07
                }}
                whileHover={{ y: -6 }}
                className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-900/5"
              >
                <div className="mb-6 flex items-start gap-4">
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border ${colorStyles[group.color]} transition-transform duration-300 group-hover:scale-110`}
                  >
                    <Icon size={23} />
                  </div>

                  <div>
                    <h3 className="text-base font-bold text-slate-900">
                      {group.title}
                    </h3>
                    <p className="mt-1 text-xs text-slate-500">
                      {group.subtitle}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-600 transition-all duration-200 hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 sm:text-sm"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Note */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-10 flex items-center justify-center gap-2 text-center text-sm text-slate-500"
        >
          <Rocket size={17} className="text-blue-600" />
          <span>
            Continuously learning, building and exploring new technologies.
          </span>
        </motion.div>

      </div>
    </section>
  );
};

export default Skills;
