
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  UserRound,
  Code2,
  Lightbulb,
  Sparkles,
  Database,
  Server,
  Layers,
  Rocket
} from "lucide-react";

import { getProfile } from "../services/api";

// MERN technology stack
const technologies = [
  "MongoDB",
  "Express.js",
  "React.js",
  "Node.js",
  "JavaScript",
  "Tailwind CSS"
];

// Professional development highlights
const highlights = [
  {
    icon: Code2,
    title: "MERN Stack Development",
    description:
      "Building full-stack web applications using MongoDB, Express.js, React.js and Node.js."
  },
  {
    icon: Server,
    title: "Backend Development",
    description:
      "Developing RESTful APIs, implementing server-side logic and creating reliable application architectures."
  },
  {
    icon: Database,
    title: "Database Management",
    description:
      "Working with MongoDB to structure, manage and retrieve application data efficiently."
  },
  {
    icon: Lightbulb,
    title: "Problem Solving",
    description:
      "Applying logical thinking and practical coding skills to solve development challenges and improve application performance."
  }
];

const About = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch profile from backend
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await getProfile();

        const profileData =
          response?.data?.data ||
          response?.data?.profile ||
          response?.data ||
          response?.profile ||
          response;

        if (
          !profileData ||
          typeof profileData !== "object" ||
          Array.isArray(profileData)
        ) {
          throw new Error("Profile data not found");
        }

        setProfile(profileData);
      } catch (err) {
        console.error("About Profile API Error:", err);
        setError("Unable to load profile information.");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const name = profile?.name || "Ragni Kumari";
  const role = profile?.role || "MERN Stack Developer";

  const description =
    profile?.about ||
    profile?.bio ||
    profile?.description ||
    "I am a MERN Stack Developer passionate about building scalable, responsive and user-friendly web applications. I enjoy developing both frontend interfaces and backend functionality, integrating REST APIs and working with databases to create complete web solutions. Through hands-on projects, I continuously strengthen my technical skills and improve my problem-solving abilities.";

  return (
    <section
      id="about"
      className="relative scroll-mt-28 overflow-hidden bg-gradient-to-b from-slate-50 via-blue-50/50 to-white px-5 py-24 sm:px-8 md:px-10 lg:px-16"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute -right-32 top-20 h-80 w-80 rounded-full bg-blue-200/30 blur-3xl" />

      <div className="pointer-events-none absolute -left-32 bottom-10 h-80 w-80 rounded-full bg-indigo-200/30 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-5 py-2.5 text-sm font-semibold text-blue-700 shadow-sm">
            <UserRound size={17} />
            GET TO KNOW ME
          </span>

          <h2 className="mt-5 text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl md:text-6xl">
            About{" "}
            <span className="bg-gradient-to-r from-blue-700 to-indigo-500 bg-clip-text text-transparent">
              Me
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-slate-500 sm:text-lg">
            A MERN Stack Developer focused on building modern web
            applications and creating practical digital solutions.
          </p>
        </motion.div>

        {/* Loading State */}
        {loading && (
          <div className="py-16 text-center">
            <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-blue-200 border-t-blue-700" />

            <p className="mt-4 text-slate-500">
              Loading profile information...
            </p>
          </div>
        )}

        {/* Error Message */}
        {!loading && error && (
          <p className="mb-6 text-center text-sm text-red-600">
            {error} Showing available profile information.
          </p>
        )}

        {!loading && (
          <>
            {/* Main About Content */}
            <div className="grid items-stretch gap-10 lg:grid-cols-2 lg:gap-14">

              {/* Left Introduction Card */}
              <motion.div
                initial={{ opacity: 0, x: -35 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 p-7 text-white shadow-2xl shadow-blue-950/15 sm:p-10"
              >
                {/* Decoration */}
                <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-blue-500/20 blur-3xl" />

                <div className="pointer-events-none absolute -bottom-20 -left-16 h-56 w-56 rounded-full bg-indigo-400/20 blur-3xl" />

                <div className="relative z-10">

                  <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold tracking-wider text-blue-100">
                    <Sparkles size={15} />
                    MY INTRODUCTION
                  </span>

                  <h3 className="mt-8 text-3xl font-extrabold leading-tight sm:text-4xl">
                    Hello, I'm{" "}
                    <span className="text-blue-300">{name}</span>
                  </h3>

                  <p className="mt-4 text-lg font-semibold text-blue-300">
                    {role}
                  </p>

                  <p className="mt-6 text-sm leading-8 text-slate-300 sm:text-base">
                    {description}
                  </p>

                  {/* Development Focus */}
                  <div className="mt-9 border-t border-white/15 pt-7">
                    <p className="text-sm font-bold uppercase tracking-wider text-blue-200">
                      Areas of Expertise
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {[
                        "Frontend Development",
                        "Backend Development",
                        "REST API Integration",
                        "Database Management"
                      ].map((item) => (
                        <span
                          key={item}
                          className="rounded-lg border border-white/15 bg-white/10 px-3 py-2 text-xs font-medium text-white sm:text-sm"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Technology Stack */}
                  <div className="mt-8">
                    <p className="mb-4 text-sm font-bold uppercase tracking-wider text-blue-200">
                      Technologies I Work With
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {technologies.map((technology) => (
                        <span
                          key={technology}
                          className="rounded-full bg-blue-500/20 px-3 py-2 text-xs font-semibold text-blue-100 ring-1 ring-blue-300/20 transition-colors hover:bg-blue-500/40 sm:text-sm"
                        >
                          {technology}
                        </span>
                      ))}
                    </div>
                  </div>

                </div>
              </motion.div>

              {/* Right Highlight Cards */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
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
                        y: -8,
                        rotateX: 2,
                        rotateY: -2
                      }}
                      style={{ transformStyle: "preserve-3d" }}
                      className="group rounded-3xl border border-blue-100/80 bg-white/90 p-6 shadow-sm transition-all duration-300 hover:border-blue-300 hover:shadow-xl hover:shadow-blue-900/10 sm:p-7"
                    >
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-700 to-indigo-600 text-white shadow-lg shadow-blue-700/20 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
                        <Icon size={25} />
                      </div>

                      <h4 className="mt-6 text-lg font-bold text-slate-900">
                        {item.title}
                      </h4>

                      <p className="mt-3 text-sm leading-7 text-slate-500">
                        {item.description}
                      </p>

                      <div className="mt-5 h-1 w-10 rounded-full bg-blue-600 transition-all duration-300 group-hover:w-20" />
                    </motion.div>
                  );
                })}
              </div>

            </div>

            {/* Bottom Development Message */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mt-12 flex flex-col items-center gap-5 rounded-3xl border border-blue-100 bg-white/80 p-6 shadow-sm backdrop-blur-sm sm:flex-row sm:p-8"
            >
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-700 to-indigo-600 text-white shadow-lg shadow-blue-700/20">
                <Rocket size={30} />
              </div>

              <div className="flex-1 text-center sm:text-left">
                <h4 className="text-xl font-extrabold text-slate-900">
                  Turning Ideas Into Digital Solutions
                </h4>

                <p className="mt-2 text-sm leading-7 text-slate-500 sm:text-base">
                  I believe in learning by building, improving through
                  experience and developing reliable web applications
                  that solve real-world problems.
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
                <span className="h-2.5 w-2.5 rounded-full bg-blue-600" />
                Always Learning
              </div>
            </motion.div>
          </>
        )}

      </div>
    </section>
  );
};

export default About;
