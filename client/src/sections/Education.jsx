
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  GraduationCap,
  CalendarDays,
  MapPin,
  Award,
  BookOpen,
  Building2
} from "lucide-react";

import { getEducation } from "../services/api";

const defaultEducation = [
  {
    degree: "B.Tech",
    field: "Computer Science and Engineering",
    institution: "Greater Noida Institute of Technology",
    university: "Dr. A.P.J. Abdul Kalam Technical University",
    location: "Greater Noida, Uttar Pradesh",
    year: "2024 – 2027",
    grade: "",
    status: "Currently Pursuing"
  },
  {
    degree: "Diploma",
    field: "Computer Science and Engineering",
    institution: "Government Polytechnic Gopalganj",
    university: "State Board of Technical Education (SBTE)",
    location: "Gopalganj, Bihar",
    year: "2020 – 2023",
    grade: "CGPA: 8.58",
    status: "Completed"
  }
];

const Education = () => {
  const [education, setEducation] = useState(defaultEducation);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEducation = async () => {
      try {
        const response = await getEducation();

        const result =
          response?.data?.data ||
          response?.data?.education ||
          response?.data ||
          response?.education ||
          response;

        if (Array.isArray(result) && result.length > 0) {
          const additionalEducation = result.filter((item) => {
            const degree = String(
              item.degree || item.qualification || ""
            ).toLowerCase();

            return !defaultEducation.some((defaultItem) => {
              const defaultDegree = defaultItem.degree.toLowerCase();

              return (
                degree === defaultDegree ||
                (degree.includes("b.tech") && defaultDegree === "b.tech") ||
                (degree.includes("diploma") && defaultDegree === "diploma")
              );
            });
          });

          setEducation([...defaultEducation, ...additionalEducation]);
        }
      } catch (error) {
        console.error("Education API Error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchEducation();
  }, []);

  return (
    <section
      id="education"
      className="relative overflow-hidden bg-white px-5 py-24 sm:px-8 lg:px-16"
    >
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-blue-100/60 blur-3xl" />
      <div className="pointer-events-none absolute -right-40 bottom-10 h-80 w-80 rounded-full bg-indigo-100/50 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-5 py-2.5 text-sm font-semibold text-blue-700">
            <GraduationCap size={18} />
            ACADEMIC BACKGROUND
          </span>

          <h2 className="mt-5 text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl md:text-6xl">
            My <span className="text-blue-700">Education</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-slate-500 sm:text-lg">
            My academic journey, educational achievements and
            continuous learning in computer science and technology.
          </p>
        </motion.div>

        {/* Education Cards */}
        {loading ? (
          <div className="py-16 text-center text-slate-500">
            Loading education details...
          </div>
        ) : (
          <div className="mx-auto max-w-4xl">
            <div className="relative space-y-8 before:absolute before:bottom-10 before:left-6 before:top-10 before:w-px before:bg-blue-200 sm:before:left-8">

              {education.map((item, index) => {
                const degree =
                  item.degree || item.qualification || "Education";

                const normalizedDegree = degree.toLowerCase();
                const isBtech =
                  normalizedDegree.includes("b.tech") ||
                  normalizedDegree.includes("btech");

                const isDiploma = normalizedDegree.includes("diploma");

                return (
                  <motion.article
                    key={item._id || item.id || `${degree}-${index}`}
                    initial={{ opacity: 0, x: -25 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.12 }}
                    className="relative pl-16 sm:pl-20"
                  >
                    {/* Timeline Icon */}
                    <div className="absolute left-0 top-7 z-10 flex h-12 w-12 items-center justify-center rounded-2xl border-4 border-white bg-blue-700 text-white shadow-lg shadow-blue-200 sm:left-2 sm:h-14 sm:w-14">
                      <GraduationCap size={25} />
                    </div>

                    {/* Education Card */}
                    <div
                      className={`group rounded-3xl border p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-8 ${
                        isBtech
                          ? "border-blue-200 bg-gradient-to-br from-blue-50 via-white to-indigo-50"
                          : "border-slate-200 bg-white hover:border-blue-200"
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <span className="inline-flex items-center gap-2 rounded-full bg-blue-100 px-4 py-2 text-xs font-bold uppercase tracking-wide text-blue-700">
                          <BookOpen size={14} />
                          {isBtech
                            ? "Higher Education"
                            : isDiploma
                            ? "Diploma Qualification"
                            : "Academic Qualification"}
                        </span>

                        {item.status && (
                          <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700">
                            {item.status}
                          </span>
                        )}
                      </div>

                      <h3 className="mt-5 text-2xl font-extrabold text-slate-900 sm:text-3xl">
                        {degree}
                      </h3>

                      <p className="mt-2 text-base font-semibold text-blue-700">
                        {item.field ||
                          item.specialization ||
                          item.stream ||
                          ""}
                      </p>

                      <div className="mt-6 space-y-4">

                        {/* Institution */}
                        <div className="flex items-start gap-3">
                          <Building2
                            className="mt-1 shrink-0 text-blue-600"
                            size={19}
                          />
                          <div>
                            <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                              Institution
                            </p>
                            <p className="mt-1 font-semibold text-slate-800">
                              {item.institution ||
                                item.college ||
                                "Institution details"}
                            </p>
                          </div>
                        </div>

                        {/* University / Board */}
                        {item.university && (
                          <div className="flex items-start gap-3">
                            <Award
                              className="mt-1 shrink-0 text-blue-600"
                              size={19}
                            />
                            <div>
                              <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                                {isDiploma ? "Board" : "University"}
                              </p>
                              <p className="mt-1 font-medium text-slate-700">
                                {item.university}
                              </p>
                            </div>
                          </div>
                        )}

                        {/* Location */}
                        {item.location && (
                          <div className="flex items-start gap-3">
                            <MapPin
                              className="mt-1 shrink-0 text-blue-600"
                              size={19}
                            />
                            <p className="font-medium text-slate-600">
                              {item.location}
                            </p>
                          </div>
                        )}

                        {/* Year Left & CGPA Right */}
                        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/80 pt-5">
                          {item.year && (
                            <span className="flex items-center gap-2 text-sm font-semibold text-slate-600">
                              <CalendarDays
                                size={17}
                                className="text-blue-600"
                              />
                              {item.year}
                            </span>
                          )}

                          {item.grade && (
                            <span className="ml-auto flex items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-sm font-bold text-blue-700">
                              <Award size={17} />
                              {item.grade}
                            </span>
                          )}
                        </div>
                      </div>

                      {item.description && (
                        <p className="mt-5 border-t border-slate-200/80 pt-4 text-sm leading-7 text-slate-500">
                          {item.description}
                        </p>
                      )}
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        )}

        {/* Bottom Message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 rounded-3xl border border-blue-100 bg-slate-50 p-8 text-center sm:p-10"
        >
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-700 text-white">
            <Award size={27} />
          </div>

          <h3 className="mt-5 text-xl font-extrabold text-slate-900 sm:text-2xl">
            Learning Today, Building Tomorrow
          </h3>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-slate-500 sm:text-base">
            Every learning experience helps me strengthen my
            technical knowledge, improve my problem-solving skills
            and grow as a developer.
          </p>
        </motion.div>

      </div>
    </section>
  );
};

export default Education;
