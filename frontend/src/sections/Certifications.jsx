
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Award,
  ExternalLink,
  FileBadge,
  CalendarDays,
  Building2
} from "lucide-react";
import api from "../services/api";

const Certifications = () => {
  const [certifications, setCertifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCertifications = async () => {
      try {
        const response = await api.get("/certifications");

        const result =
          response.data?.data ||
          response.data?.certifications ||
          response.data;

        if (!Array.isArray(result)) {
          throw new Error("Unexpected certifications API response");
        }

        setCertifications(result);
      } catch (err) {
        console.error("Certifications API Error:", err);
        setError("Unable to load certifications. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchCertifications();
  }, []);

  const getCertificateLink = (item) => {
    const possibleFields = [
      "certificateUrl",
      "certificateLink",
      "credentialUrl",
      "documentUrl",
      "url"
    ];

    for (const field of possibleFields) {
      const value = item[field];

      if (typeof value === "string" && value.trim()) {
        try {
          const url = new URL(value.trim());

          if (["http:", "https:"].includes(url.protocol)) {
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
      id="certifications"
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
            <Award size={17} />
            Achievements & Learning
          </span>

          <h2 className="mt-5 text-4xl font-extrabold tracking-tight text-slate-950 md:text-5xl">
            My <span className="text-blue-700">Certifications</span>
          </h2>

          <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-500">
            Professional certifications and learning achievements that
            represent my continuous growth.
          </p>
        </motion.div>

        {/* Loading */}
        {loading && (
          <div className="py-16 text-center">
            <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-blue-200 border-t-blue-700" />
            <p className="mt-4 text-slate-500">
              Loading certifications...
            </p>
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-center text-red-700">
            {error}
          </div>
        )}

        {/* Empty state */}
        {!loading && !error && certifications.length === 0 && (
          <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
            <Award className="mx-auto text-blue-700" size={40} />

            <h3 className="mt-4 text-xl font-bold text-slate-900">
              Certifications coming soon
            </h3>

            <p className="mt-2 text-slate-500">
              Your certificates will appear here once added to MongoDB.
            </p>
          </div>
        )}

        {/* Certification cards */}
        {!loading && !error && certifications.length > 0 && (
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {certifications.map((item, index) => {
              const certificateLink = getCertificateLink(item);

              return (
                <motion.article
                  key={item._id || item.id || index}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: (index % 3) * 0.1
                  }}
                  whileHover={{
                    y: -8,
                    rotateX: 2,
                    rotateY: -2
                  }}
                  style={{ transformStyle: "preserve-3d" }}
                  className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-xl hover:shadow-blue-900/10"
                >
                  {/* Certificate visual */}
                  <div className="relative flex h-44 items-center justify-center overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-blue-800">
                    <div className="absolute -right-8 -top-8 h-36 w-36 rounded-full bg-blue-400/20 blur-2xl" />

                    <motion.div
                      whileHover={{ rotate: 10, scale: 1.12 }}
                      transition={{ duration: 0.4 }}
                      className="relative flex h-20 w-20 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-white shadow-xl backdrop-blur-md"
                    >
                      <FileBadge size={39} />
                    </motion.div>

                    <span className="absolute right-4 top-4 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md">
                      Certificate {index + 1}
                    </span>
                  </div>

                  {/* Details */}
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-slate-900 transition-colors group-hover:text-blue-700">
                      {item.title || item.name || item.certificateName || "Certificate"}
                    </h3>

                    {(item.issuer || item.organization || item.provider) && (
                      <p className="mt-3 flex items-center gap-2 text-sm font-medium text-slate-600">
                        <Building2 size={16} className="text-blue-700" />
                        {item.issuer || item.organization || item.provider}
                      </p>
                    )}

                    {item.description && (
                      <p className="mt-4 text-sm leading-7 text-slate-500">
                        {item.description}
                      </p>
                    )}

                    {(item.issueDate || item.date || item.year) && (
                      <p className="mt-4 flex items-center gap-2 text-sm text-slate-500">
                        <CalendarDays size={16} className="text-blue-700" />
                        {item.issueDate || item.date || item.year}
                      </p>
                    )}

                    {certificateLink && (
                      <a
                        href={certificateLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-6 inline-flex items-center gap-2 rounded-xl bg-blue-700 px-5 py-3 text-sm font-semibold text-white transition-all hover:-translate-y-1 hover:bg-blue-800 hover:shadow-lg hover:shadow-blue-700/20"
                      >
                        View Certificate
                        <ExternalLink size={16} />
                      </a>
                    )}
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

export default Certifications;
