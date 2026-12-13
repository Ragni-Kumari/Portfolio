
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  UserRound,
  Code2,
  GraduationCap,
  Lightbulb,
  Target,
  Sparkles
} from "lucide-react";

import { getProfile } from "../services/api";

const About = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await getProfile();

        const profileData =
          response?.data?.data ||
          response?.data ||
          response?.profile ||
          null;

        if (!profileData || Array.isArray(profileData)) {
          throw new Error("Profile data not found");
        }

        setProfile(profileData);
      } catch (error) {
        console.error("About Profile API Error:", error.message);
        setError("Unable to load profile information.");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const description =
    profile?.about ||
    profile?.bio ||
    profile?.description ||
    "I enjoy building modern web applications, solving practical problems and continuously improving my development skills.";

  const highlights = [
    {
      icon: GraduationCap,
      title: "Computer Science",
      description: "Technology and software development"
    },
    {
      icon: Code2,
      title: "Full Stack Development",
      description: "Building modern web applications"
    },
    {
      icon: Lightbulb,
      title: "Problem Solving",
      description: "Learning through practical challenges"
    },
    {
      icon: Target,
      title: "Continuous Learning",
      description: "Improving skills and exploring technology"
    }
  ];

  return (
    <section
      id="about"
      className="scroll-mt-28 bg-white px-5 py-24 md:px-10 lg:px-16"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
            <UserRound size={16} />
            Get to know me
          </span>

          <h2 className="mt-5 text-4xl font-extrabold tracking-tight text-slate-950 md:text-5xl">
            About <span className="text-blue-700">Me</span>
          </h2>

          <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-500">
            A little introduction about my journey, interests and approach
            to building meaningful digital experiences.
          </p>
        </motion.div>

        {/* Loading state */}
        {loading && (
          <p className="py-10 text-center text-slate-500">
            Loading profile information...
          </p>
        )}

        {/* Error state */}
        {!loading && error && (
          <p className="py-10 text-center text-red-600">
            {error}
          </p>
        )}

        {/* About content */}
        {!loading && (
          <>
            <div className="grid items-center gap-12 lg:grid-cols-2">

              <motion.div
                initial={{ opacity: 0, x: -35 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
              >
                <h3 className="text-2xl font-bold text-slate-900 md:text-3xl">
                  I'm {profile?.name || "Ragni Kumari"}
                </h3>

                <p className="mt-3 text-lg font-semibold text-blue-700">
                  {profile?.role || "Full Stack Developer"}
                </p>

                <p className="mt-6 text-base leading-8 text-slate-600">
                  {description}
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                  {[
                    "Creative Thinking",
                    "Web Development",
                    "Problem Solving"
                  ].map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-800"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>

              {/* Highlight cards */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {highlights.map((item, index) => {
                  const Icon = item.icon;

                  return (
                    <motion.div
                      key={item.title}
                      initial={{ opacity: 0, y: 25 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.5,
                        delay: index * 0.1
                      }}
                      whileHover={{
                        y: -7,
                        rotateX: 3,
                        rotateY: -3
                      }}
                      style={{ transformStyle: "preserve-3d" }}
                      className="rounded-2xl border border-slate-200 bg-gradient-to-br from-white to-blue-50/60 p-6 shadow-sm transition-shadow hover:shadow-xl hover:shadow-blue-900/10"
                    >
                      <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-700 text-white shadow-lg shadow-blue-700/20">
                        <Icon size={23} />
                      </div>

                      <h4 className="text-lg font-bold text-slate-900">
                        {item.title}
                      </h4>

                      <p className="mt-2 text-sm leading-6 text-slate-500">
                        {item.description}
                      </p>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Bottom message */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mt-16 flex flex-col items-center gap-3 rounded-2xl border border-blue-100 bg-blue-50/70 px-6 py-8 text-center sm:flex-row sm:text-left"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-blue-700 shadow-sm">
                <Sparkles size={23} />
              </div>

              <div>
                <h4 className="font-bold text-slate-900">
                  Always curious. Always building.
                </h4>

                <p className="mt-1 text-sm leading-6 text-slate-600">
                  I believe in learning by building, improving through feedback
                  and creating solutions that make a difference.
                </p>
              </div>
            </motion.div>
          </>
        )}

      </div>
    </section>
  );
};

export default About;
