
import { motion } from "framer-motion";
import {
  Monitor,
  Server,
  Database,
  Layers3,
  Code2,
  Rocket,
  CheckCircle2,
  BrainCircuit,
  TrendingUp
} from "lucide-react";

const journeyStages = [
  {
    number: "01",
    title: "Frontend Development",
    description:
      "Started my development journey by learning how to create responsive, modern and interactive user interfaces.",
    icon: Monitor,
    technologies: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "React.js",
      "Tailwind CSS"
    ],
    status: "Foundation"
  },
  {
    number: "02",
    title: "Backend Development",
    description:
      "Learned server-side development, REST APIs, routing, authentication and application logic to build reliable applications.",
    icon: Server,
    technologies: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "JWT Authentication"
    ],
    status: "Development"
  },
  {
    number: "03",
    title: "Database Management",
    description:
      "Explored database design, data storage, queries and connecting databases with backend applications.",
    icon: Database,
    technologies: [
      "MongoDB",
      "MySQL",
      "SQL",
      "CRUD Operations"
    ],
    status: "Database Skills"
  },
  {
    number: "04",
    title: "MERN Stack Development",
    description:
      "Combined frontend, backend and database technologies to develop complete full-stack applications with real-world functionality.",
    icon: Layers3,
    technologies: [
      "MongoDB",
      "Express.js",
      "React.js",
      "Node.js",
      "Git",
      "GitHub"
    ],
    status: "Full Stack Development"
  },
  {
    number: "05",
    title: "AI Integration",
    description:
      "Expanding beyond traditional web development by integrating AI capabilities into applications and building intelligent, AI-powered solutions.",
    icon: BrainCircuit,
    technologies: [
      "Gemini AI",
      "Groq API",
      "Prompt Engineering",
      "RAG",
      "AI API Integration"
    ],
    status: "AI Development"
  },
  {
    number: "06",
    title: "Advanced Skills & Continuous Learning",
    description:
      "Currently improving my full-stack development skills by exploring advanced frontend state management, scalable application development, deployment and modern development workflows.",
    icon: TrendingUp,
    technologies: [
      "Redux Toolkit",
      "TypeScript",
      "Docker",
      "Postman",
      "Render",
      "API Integration"
    ],
    status: "Currently Learning",
    current: true
  }
];

const Journey = () => {
  return (
    <section
      id="journey"
      className="bg-slate-50 px-5 py-20 sm:px-8 lg:px-16"
    >
      <div className="mx-auto max-w-4xl">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-14 text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-2 text-sm font-semibold text-blue-700">
            <Code2 size={16} />
            MY DEVELOPMENT PATH
          </span>

          <h2 className="mt-5 text-4xl font-extrabold text-slate-900 sm:text-5xl">
            Full Stack <span className="text-blue-700">Journey</span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-500 sm:text-base">
            My journey from frontend fundamentals to MERN stack
            development, AI integration and continuous learning.
          </p>
        </motion.div>

        {/* Vertical Timeline */}
        <div className="relative">

          <div className="absolute bottom-8 left-6 top-8 w-px bg-blue-200 sm:left-8" />

          <div className="space-y-8">
            {journeyStages.map((stage, index) => {
              const Icon = stage.icon;

              return (
                <motion.div
                  key={stage.number}
                  initial={{ opacity: 0, x: -25 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.08
                  }}
                  className="relative flex gap-5 sm:gap-7"
                >
                  {/* Timeline Number */}
                  <div
                    className={`relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-4 border-slate-50 text-sm font-bold text-white shadow-md sm:h-16 sm:w-16 ${
                      stage.current
                        ? "bg-emerald-600"
                        : "bg-blue-700"
                    }`}
                  >
                    {stage.number}
                  </div>

                  {/* Stage Content */}
                  <div
                    className={`group mb-2 flex-1 rounded-2xl border bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-7 ${
                      stage.current
                        ? "border-emerald-200 shadow-emerald-900/5"
                        : "border-slate-200 hover:border-blue-200"
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">

                      <div className="flex items-center gap-3">
                        <div
                          className={`flex h-11 w-11 items-center justify-center rounded-xl ${
                            stage.current
                              ? "bg-emerald-50 text-emerald-700"
                              : "bg-blue-50 text-blue-700"
                          }`}
                        >
                          <Icon size={22} />
                        </div>

                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
                            Stage {stage.number}
                          </p>

                          <h3 className="text-lg font-bold text-slate-900 sm:text-xl">
                            {stage.title}
                          </h3>
                        </div>
                      </div>

                      {stage.current ? (
                        <span className="rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-700">
                          Currently Learning
                        </span>
                      ) : (
                        <CheckCircle2
                          size={21}
                          className="text-blue-600"
                        />
                      )}
                    </div>

                    <p className="mt-5 text-sm leading-7 text-slate-500">
                      {stage.description}
                    </p>

                    <div className="mt-5 border-t border-slate-100 pt-5">
                      <p className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-400">
                        Technologies & Tools
                      </p>

                      <div className="flex flex-wrap gap-2">
                        {stage.technologies.map((technology) => (
                          <span
                            key={technology}
                            className={`rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                              stage.current
                                ? "border-emerald-100 bg-emerald-50/70 text-emerald-700 hover:bg-emerald-100"
                                : "border-blue-100 bg-blue-50/70 text-blue-700 hover:bg-blue-100"
                            }`}
                          >
                            {technology}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Closing Message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-12 rounded-2xl bg-slate-900 p-7 text-center text-white"
        >
          <Rocket
            size={30}
            className="mx-auto mb-4 text-blue-400"
          />

          <h3 className="text-xl font-bold">
            Building Today, Innovating Tomorrow
          </h3>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-slate-300">
            Exploring modern web technologies, integrating artificial
            intelligence and continuously growing as a full-stack developer.
          </p>
        </motion.div>

      </div>
    </section>
  );
};

export default Journey;
