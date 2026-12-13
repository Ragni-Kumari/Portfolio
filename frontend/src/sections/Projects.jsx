
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  FolderGit2,
  ExternalLink,
  Code2,
  ArrowUpRight
} from "lucide-react";
import api from "../services/api";

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const response = await api.get("/projects");

        const result =
          response.data?.data ||
          response.data?.projects ||
          response.data;

        if (!Array.isArray(result)) {
          throw new Error("Unexpected projects API response");
        }

        setProjects(result);
      } catch (err) {
        console.error("Projects API Error:", err);
        setError("Unable to load projects. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  const getTechnologies = (project) => {
    const technologies = project.technologies || [];

    if (!Array.isArray(technologies)) return [];

    return technologies.map((technology) =>
      typeof technology === "string"
        ? technology
        : technology.name || technology.title || ""
    ).filter(Boolean);
  };

  const getProjectLink = (project, fields) => {
    for (const field of fields) {
      const value = project[field];

      if (typeof value === "string" && value.trim()) {
        try {
          const url = new URL(value.trim());

          if (url.protocol === "https:" || url.protocol === "http:") {
            return url.href;
          }
        } catch {
          continue;
        }
      }
    }

    return null;
  };

  return (
    <section
      id="projects"
      className="scroll-mt-28 bg-white px-5 py-24 md:px-10 lg:px-16"
    >
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-800">
            <FolderGit2 size={16} />
            My Recent Work
          </span>

          <h2 className="mt-5 text-4xl font-extrabold tracking-tight text-slate-950 md:text-5xl">
            Featured <span className="text-blue-700">Projects</span>
          </h2>

          <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-500">
            A collection of projects that demonstrate my development
            skills, technical knowledge and problem-solving approach.
          </p>
        </motion.div>

        {/* Loading */}
        {loading && (
          <div className="py-16 text-center">
            <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-blue-200 border-t-blue-700" />
            <p className="mt-4 text-slate-500">Loading projects...</p>
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-center text-red-700">
            {error}
          </div>
        )}

        {/* Empty state */}
        {!loading && !error && projects.length === 0 && (
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-10 text-center">
            <FolderGit2 className="mx-auto text-blue-700" size={38} />

            <h3 className="mt-4 text-xl font-bold text-slate-900">
              Projects coming soon
            </h3>

            <p className="mt-2 text-slate-500">
              Projects will appear here once they are added to the database.
            </p>
          </div>
        )}

        {/* Project cards */}
        {!loading && !error && projects.length > 0 && (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, index) => {
              const technologies = getTechnologies(project);

              const githubUrl = getProjectLink(project, [
                "github",
                "githubUrl",
                "githubLink",
                "repository"
              ]);

              const demoUrl = getProjectLink(project, [
                "liveDemo",
                "liveUrl",
                "demoUrl",
                "liveLink"
              ]);

              return (
                <motion.article
                  key={project._id || project.id || index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: (index % 3) * 0.1
                  }}
                  whileHover={{
                    y: -9,
                    rotateX: 2,
                    rotateY: -2
                  }}
                  style={{ transformStyle: "preserve-3d" }}
                  className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-shadow duration-300 hover:shadow-2xl hover:shadow-blue-900/10"
                >
                  {/* Card visual */}
                  <div className="relative flex h-48 items-center justify-center overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-blue-800">
                    <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-blue-400/20 blur-2xl" />

                    <div className="absolute -bottom-12 -left-10 h-40 w-40 rounded-full bg-indigo-400/20 blur-2xl" />

                    <motion.div
                      whileHover={{ rotate: 12, scale: 1.15 }}
                      transition={{ duration: 0.4 }}
                      className="relative flex h-20 w-20 items-center justify-center rounded-3xl border border-white/20 bg-white/10 text-white shadow-xl backdrop-blur-md"
                    >
                      <Code2 size={38} />
                    </motion.div>

                    <span className="absolute right-5 top-5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium text-white backdrop-blur-md">
                      Project {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  {/* Card content */}
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-xl font-bold text-slate-900 transition-colors group-hover:text-blue-700">
                        {project.title || "Untitled Project"}
                      </h3>

                      <ArrowUpRight
                        size={21}
                        className="shrink-0 text-slate-400 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-blue-700"
                      />
                    </div>

                    <p className="mt-3 flex-1 text-sm leading-7 text-slate-600">
                      {project.description || "Project description not available."}
                    </p>

                    {/* Technology tags */}
                    {technologies.length > 0 && (
                      <div className="mt-5 flex flex-wrap gap-2">
                        {technologies.map((technology, techIndex) => (
                          <span
                            key={`${technology}-${techIndex}`}
                            className="rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-800"
                          >
                            {technology}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Project links */}
                    <div className="mt-7 flex flex-wrap gap-3 border-t border-slate-100 pt-5">
                      {githubUrl && (
                        <a
                          href={githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-xl bg-slate-950 px-4 py-2.5 text-sm font-semibold text-white transition-all hover:-translate-y-1 hover:bg-blue-800"
                        >
                          <Code2 size={17} />
                          GitHub
                        </a>
                      )}

                      {demoUrl && (
                        <a
                          href={demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-xl border border-blue-200 bg-blue-50 px-4 py-2.5 text-sm font-semibold text-blue-800 transition-all hover:-translate-y-1 hover:bg-blue-100"
                        >
                          <ExternalLink size={17} />
                          Live Demo
                        </a>
                      )}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}

      </div>
    </section>
  );
};

export default Projects;
