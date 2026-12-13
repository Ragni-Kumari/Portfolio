
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Code2, Layers3, Sparkles } from "lucide-react";
import api from "../services/api";

const Skills = () => {
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchSkills = async () => {
      try {
        const response = await api.get("/skills");

        const result =
          response.data?.data ||
          response.data?.skills ||
          response.data;

        if (!Array.isArray(result)) {
          throw new Error("Unexpected skills API response");
        }

        setSkills(result);
      } catch (err) {
        console.error("Skills API Error:", err);
        setError("Unable to load skills. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchSkills();
  }, []);

  // Supports common skill field names without changing backend data.
  const getSkillName = (skill) =>
    skill.name || skill.skill || skill.title || skill.skillName || "Skill";

  const getCategory = (skill) =>
    skill.category || skill.group || "Other";

  const categories = skills.reduce((groups, skill) => {
    const category = getCategory(skill);

    if (!groups[category]) {
      groups[category] = [];
    }

    groups[category].push(skill);
    return groups;
  }, {});

  return (
    <section
      id="skills"
      className="scroll-mt-28 bg-slate-50 px-5 py-24 md:px-10 lg:px-16"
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
          <span className="inline-flex items-center gap-2 rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-800">
            <Code2 size={16} />
            My Technical Expertise
          </span>

          <h2 className="mt-5 text-4xl font-extrabold tracking-tight text-slate-950 md:text-5xl">
            My <span className="text-blue-700">Skills</span>
          </h2>

          <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-500">
            Technologies and tools I work with to develop modern,
            responsive and practical applications.
          </p>
        </motion.div>

        {/* Loading */}
        {loading && (
          <div className="py-16 text-center">
            <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-blue-200 border-t-blue-700" />
            <p className="mt-4 text-slate-500">Loading skills...</p>
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-center text-red-700">
            {error}
          </div>
        )}

        {/* Empty state */}
        {!loading && !error && skills.length === 0 && (
          <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
            <Sparkles className="mx-auto text-blue-700" size={35} />
            <h3 className="mt-4 text-xl font-bold text-slate-900">
              Skills coming soon
            </h3>
            <p className="mt-2 text-slate-500">
              Skills will appear here once they are added to the database.
            </p>
          </div>
        )}

        {/* Dynamic category cards */}
        {!loading && !error && skills.length > 0 && (
          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {Object.entries(categories).map(([category, items], index) => (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{
                  y: -8,
                  rotateX: 2,
                  rotateY: -2
                }}
                style={{ transformStyle: "preserve-3d" }}
                className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition-shadow hover:shadow-xl hover:shadow-blue-900/10"
              >
                <div className="mb-6 flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-700 text-white shadow-lg shadow-blue-700/20">
                    <Layers3 size={23} />
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-slate-900">
                      {category}
                    </h3>
                    <p className="text-sm text-slate-500">
                      {items.length} {items.length === 1 ? "skill" : "skills"}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3">
                  {items.map((skill, skillIndex) => (
                    <span
                      key={skill._id || skill.id || `${category}-${skillIndex}`}
                      className="rounded-xl border border-blue-100 bg-blue-50 px-4 py-2.5 text-sm font-semibold text-blue-800 transition-all duration-300 hover:-translate-y-1 hover:border-blue-300 hover:bg-blue-700 hover:text-white"
                    >
                      {getSkillName(skill)}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
};

export default Skills;
