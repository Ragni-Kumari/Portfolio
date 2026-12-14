
import { motion } from "framer-motion";
import {
  FolderGit2,
  ExternalLink,
  Code2,
  ArrowUpRight,
  Zap,
  FileText,
  CheckCircle2
} from "lucide-react";

const projects = [
  {
    number: "01",
    title: "UrgentLyfe",
    subtitle: "AI-Powered Home Service Marketplace",
    description:
      "An on-demand home service platform connecting customers with verified professionals for emergency repairs and scheduled maintenance.",
    technologies: [
      "React",
      "Node.js",
      "Express.js",
      "TypeScript",
      "Tailwind CSS",
      "Gemini AI"
    ],
    features: [
      "Instant SOS service booking",
      "Service partner portal",
      "AI-powered platform features"
    ],
    github: "https://github.com/software9798/urgentlyfe",
    icon: Zap
  },
  {
    number: "02",
    title: "ClauseIQ",
    subtitle: "AI Contract Intelligence Platform",
    description:
      "An AI-powered platform that analyzes legal contracts, identifies risky clauses and converts complex legal language into simple insights.",
    technologies: [
      "React",
      "Node.js",
      "FastAPI",
      "MongoDB",
      "Redux Toolkit",
      "RAG"
    ],
    features: [
      "AI contract analysis",
      "Risk scoring and clause detection",
      "Contract comparison and reports"
    ],
    github: "https://github.com/geeeks345/ClauseIQ",
    icon: FileText
  }
];

const Projects = () => {
  return (
    <section
      id="projects"
      className="scroll-mt-28 bg-white px-5 py-20 sm:px-8 lg:px-16"
    >
      <div className="mx-auto max-w-6xl">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
            <FolderGit2 size={16} />
            MY RECENT WORK
          </span>

          <h2 className="mt-5 text-4xl font-extrabold text-slate-900 sm:text-5xl">
            Featured <span className="text-blue-700">Projects</span>
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-slate-500">
            Some of the applications I have developed using
            modern web technologies and AI.
          </p>
        </motion.div>

        {/* Two Project Cards */}
        <div className="grid gap-7 md:grid-cols-2">

          {projects.map((project, index) => {
            const Icon = project.icon;

            return (
              <motion.article
                key={project.number}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                whileHover={{ y: -6 }}
                className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-900/10 sm:p-7"
              >

                {/* Project Icon and Number */}
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-700 transition-all duration-300 group-hover:bg-blue-700 group-hover:text-white">
                    <Icon size={25} />
                  </div>

                  <span className="text-3xl font-extrabold text-slate-100">
                    {project.number}
                  </span>
                </div>

                {/* Project Name */}
                <div className="mt-6">
                  <h3 className="text-2xl font-bold text-slate-900 transition-colors group-hover:text-blue-700">
                    {project.title}
                  </h3>

                  <p className="mt-1 text-sm font-medium text-blue-700">
                    {project.subtitle}
                  </p>
                </div>

                {/* Description */}
                <p className="mt-4 text-sm leading-7 text-slate-500">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="mt-6">
                  <h4 className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-400">
                    Technologies
                  </h4>

                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-lg border border-blue-100 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Key Features */}
                <div className="mt-6">
                  <h4 className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-400">
                    Key Features
                  </h4>

                  <ul className="space-y-2">
                    {project.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-center gap-2 text-sm text-slate-600"
                      >
                        <CheckCircle2
                          size={16}
                          className="shrink-0 text-blue-600"
                        />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* GitHub Link */}
                <div className="mt-auto border-t border-slate-100 pt-6">
                  {project.github ? (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition-all hover:-translate-y-1 hover:bg-blue-700"
                    >
                      <Code2 size={17} />
                      View GitHub
                      <ExternalLink size={14} />
                    </a>
                  ) : (
                    <span className="text-xs text-slate-400">
                      Repository link coming soon
                    </span>
                  )}
                </div>

              </motion.article>
            );
          })}

        </div>

        {/* Bottom Text */}
        <p className="mt-9 text-center text-sm text-slate-500">
          More projects and exciting ideas coming soon.
        </p>

      </div>
    </section>
  );
};

export default Projects;
