
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  GraduationCap,
  CalendarDays,
  BookOpen,
  Building2,
  Award
} from "lucide-react";
import api from "../services/api";

const Education = () => {
  const [education, setEducation] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchEducation = async () => {
      try {
        const response = await api.get("/education");

        const result =
          response.data?.data ||
          response.data?.education ||
          response.data;

        if (!Array.isArray(result)) {
          throw new Error("Unexpected education API response");
        }

        setEducation(result);
      } catch (err) {
        console.error("Education API Error:", err);
        setError("Unable to load education details. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchEducation();
  }, []);

  const getYear = (value) => {
    if (value === undefined || value === null || value === "") {
      return "";
    }

    return String(value);
  };

  const getDuration = (item) => {
    const start = getYear(item.startYear);
    const end = getYear(item.endYear);

    if (start && end) {
      return `${start} - ${end}`;
    }

    if (start) return `${start} - Present`;
    if (end) return end;

    return "Year not specified";
  };

  return (
    <section
      id="education"
      className="scroll-mt-28 bg-slate-50 px-5 py-24 md:px-10 lg:px-16"
    >
      <div className="mx-auto max-w-5xl">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-800">
            <GraduationCap size={17} />
            Academic Background
          </span>

          <h2 className="mt-5 text-4xl font-extrabold tracking-tight text-slate-950 md:text-5xl">
            My <span className="text-blue-700">Education</span>
          </h2>

          <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-500">
            My academic journey and educational qualifications.
          </p>
        </motion.div>

        {/* Loading */}
        {loading && (
          <div className="py-16 text-center">
            <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-blue-200 border-t-blue-700" />
            <p className="mt-4 text-slate-500">Loading education...</p>
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-center text-red-700">
            {error}
          </div>
        )}

        {/* Empty state */}
        {!loading && !error && education.length === 0 && (
          <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
            <GraduationCap className="mx-auto text-blue-700" size={40} />

            <h3 className="mt-4 text-xl font-bold text-slate-900">
              Education details coming soon
            </h3>

            <p className="mt-2 text-slate-500">
              Academic records will appear here once added to the database.
            </p>
          </div>
        )}

        {/* Education timeline */}
        {!loading && !error && education.length > 0 && (
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute bottom-8 left-5 top-8 w-0.5 bg-blue-200 md:left-7" />

            <div className="space-y-8">
              {education.map((item, index) => (
                <motion.div
                  key={item._id || item.id || index}
                  initial={{ opacity: 0, x: -25 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.12
                  }}
                  className="relative flex gap-5 md:gap-8"
                >
                  {/* Timeline icon */}
                  <div className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-4 border-slate-50 bg-blue-700 text-white shadow-md md:h-14 md:w-14">
                    <GraduationCap size={23} />
                  </div>

                  {/* Education card */}
                  <motion.article
                    whileHover={{
                      y: -6,
                      rotateX: 2,
                      rotateY: -1
                    }}
                    style={{ transformStyle: "preserve-3d" }}
                    className="mb-2 min-w-0 flex-1 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-xl hover:shadow-blue-900/10 sm:p-7"
                  >
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                      <div className="min-w-0">
                        <h3 className="text-xl font-bold text-slate-900 sm:text-2xl">
                          {item.degree || "Degree not specified"}
                        </h3>

                        <p className="mt-2 flex items-center gap-2 font-semibold text-blue-700">
                          <Building2 size={17} />
                          {item.institution || "Institution not specified"}
                        </p>

                        {item.field && (
                          <p className="mt-3 flex items-center gap-2 text-sm text-slate-600">
                            <BookOpen size={16} />
                            {item.field}
                          </p>
                        )}
                      </div>

                      <span className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-800">
                        <CalendarDays size={16} />
                        {getDuration(item)}
                      </span>
                    </div>

                    {item.grade && (
                      <div className="mt-5 flex items-center gap-2 border-t border-slate-100 pt-4 text-sm text-slate-600">
                        <Award size={17} className="text-blue-700" />
                        <span className="font-semibold">Grade:</span>
                        {item.grade}
                      </div>
                    )}
                  </motion.article>
                </motion.div>
              ))}
            </div>
          </div>
        )}

      </div>
    </section>
  );
};

export default Education;
