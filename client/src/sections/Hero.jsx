
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Mail,
  Sparkles,
  Code2,
  Database,
  Globe,
  Layers
} from "lucide-react";

import {
  FaGithub,
  FaLinkedinIn
} from "react-icons/fa";

import { getProfile } from "../services/api";

const technologies = [
  "MongoDB",
  "Express.js",
  "React.js",
  "Node.js"
];

const techIcons = [
  Database,
  Code2,
  Layers,
  Code2,
  Globe,
  Sparkles
];

const Hero = () => {
  const [profile, setProfile] = useState(null);
  const [photoAvailable, setPhotoAvailable] = useState(true);

  // Fetch profile data from backend
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await getProfile();

        const profileData =
          response?.data?.data ||
          response?.data?.profile ||
          response?.data ||
          response?.profile ||
          response;

        setProfile(profileData);
      } catch (error) {
        console.error("Profile API Error:", error.message);
      }
    };

    fetchProfile();
  }, []);

  // Profile information
  const name = profile?.name || "Ragni Kumari";
  const role = profile?.role || "MERN Stack Developer";
  const email = profile?.email || "ragni2005kumari2021@gmail.com";

  const github =
    profile?.github || "https://github.com/Ragni-Kumari";

  const linkedin =
    profile?.linkedin ||
    "https://www.linkedin.com/in/ragni-kumari-r28/";

  // Social links
  const socialLinks = [
    { icon: FaGithub, url: github, label: "GitHub" },
    { icon: FaLinkedinIn, url: linkedin, label: "LinkedIn" },
    { icon: Mail, url: `mailto:${email}`, label: "Email" }
  ];

  return (
    <section
      id="home"
      className="relative flex min-h-screen scroll-mt-24 items-center overflow-hidden bg-gradient-to-br from-slate-50 via-indigo-50 to-blue-100 px-5 pb-20 pt-32 sm:px-8 md:px-10 lg:px-16"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-blue-300/30 blur-3xl" />

      <div className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-indigo-300/30 blur-3xl" />

      <div className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/50 blur-3xl" />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-16 lg:grid-cols-2">

        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10"
        >
          {/* Web Development Badge */}
          <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-5 py-2.5 text-xs font-bold tracking-widest text-blue-800 shadow-sm backdrop-blur-md sm:text-sm">
            <Globe size={17} />
            WEB DEVELOPMENT
          </span>

          {/* Main Heading */}
          <h1 className="mt-7 text-4xl font-extrabold leading-tight tracking-tight text-slate-950 sm:text-5xl md:text-6xl lg:text-7xl">
            Hello, I'm
            <span className="mt-2 block bg-gradient-to-r from-blue-700 via-indigo-600 to-violet-600 bg-clip-text text-transparent">
              {name}
            </span>
          </h1>

          {/* Developer Role */}
          

          {/* Professional Introduction */}
          <p className="mt-5 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
            I develop scalable and responsive web applications using the
            MERN stack. I enjoy building efficient backend systems,
            intuitive user interfaces, and reliable full-stack solutions
            while continuously improving my development skills.
          </p>

          {/* Technology Badges */}
          <div className="mt-7">
           

            <div className="flex max-w-xl flex-wrap gap-2.5">
              {technologies.map((technology, index) => {
                const Icon = techIcons[index];

                return (
                  <motion.span
                    key={technology}
                    whileHover={{ y: -4, scale: 1.04 }}
                    className="inline-flex cursor-default items-center gap-2 rounded-xl border border-blue-200/80 bg-white/90 px-3 py-2 text-xs font-semibold text-slate-700 shadow-sm transition-colors hover:border-blue-500 hover:bg-blue-700 hover:text-white sm:text-sm"
                  >
                    <Icon size={15} />
                    {technology}
                  </motion.span>
                );
              })}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mt-9 flex flex-wrap gap-4">
            <motion.a
              href="#projects"
              whileHover={{ y: -5, scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="group inline-flex items-center gap-3 rounded-full bg-blue-700 px-7 py-4 font-semibold text-white shadow-lg shadow-blue-700/25 transition-colors hover:bg-blue-800"
            >
              View My Projects
              <ArrowRight
                size={19}
                className="transition-transform group-hover:translate-x-1"
              />
            </motion.a>

            <motion.a
              href="#contact"
              whileHover={{ y: -5, scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="inline-flex items-center gap-3 rounded-full border-2 border-slate-300 bg-white/90 px-7 py-4 font-semibold text-slate-800 transition-all hover:border-blue-700 hover:text-blue-700"
            >
              <Mail size={18} />
              Contact Me
            </motion.a>
          </div>

          {/* Social Links */}
          <div className="mt-9 flex items-center gap-4">
            {socialLinks.map(({ icon: Icon, url, label }) => (
              <motion.a
                key={label}
                href={url}
                target={label === "Email" ? undefined : "_blank"}
                rel="noopener noreferrer"
                aria-label={label}
                whileHover={{ y: -5, rotate: 5, scale: 1.12 }}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition-colors hover:bg-blue-700 hover:text-white"
              >
                <Icon size={20} />
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* Right Profile Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85, rotateY: 12 }}
          animate={{ opacity: 1, scale: 1, rotateY: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative mx-auto flex w-full max-w-md items-center justify-center pb-5 pt-12 sm:pt-14"
          style={{ perspective: 1000 }}
        >

          {/* Developer Badge - Above Image */}
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.7 }}
            className="absolute right-2 top-0 z-30 rounded-2xl border border-blue-100 bg-white px-5 py-3 shadow-xl shadow-blue-900/10 sm:right-0"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-700 text-white">
                <Code2 size={21} />
              </span>

              <div>
                <p className="text-sm font-bold text-slate-900">
                  MERN Developer
                </p>
                <p className="text-xs text-slate-500">
                  Always Learning
                </p>
              </div>
            </div>
          </motion.div>

          {/* Animated Image Container */}
          <motion.div
            animate={{ y: [0, -12, 0], rotate: [0, 1, 0] }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="relative z-10 flex aspect-square w-full items-center justify-center overflow-hidden rounded-[2.5rem] border-8 border-white bg-gradient-to-br from-blue-200 via-indigo-100 to-violet-200 p-4 shadow-2xl shadow-blue-900/15 sm:rounded-[3rem] sm:p-5"
          >
            <div className="absolute inset-8 rounded-full bg-blue-300/40 blur-3xl" />

            {photoAvailable ? (
              <img
                src="/images/profile.png"
                alt={`${name} profile`}
                onError={() => setPhotoAvailable(false)}
                className="relative z-10 h-full w-full rounded-[2rem] object-cover object-top sm:rounded-[2.5rem]"
              />
            ) : (
              <div className="relative z-10 flex h-full w-full items-center justify-center rounded-[2rem] bg-gradient-to-br from-blue-700 to-indigo-600 text-8xl font-extrabold text-white sm:rounded-[2.5rem]">
                {name.charAt(0).toUpperCase()}
              </div>
            )}
          </motion.div>

          {/* Decorative Technology Card */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute -bottom-1 -left-3 z-20 rounded-2xl border border-blue-100 bg-white px-4 py-3 shadow-xl sm:-left-7"
          >
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-green-500" />
              <p className="text-xs font-bold text-slate-800 sm:text-sm">
                Building Digital Solutions
              </p>
            </div>
          </motion.div>

        </motion.div>

      </div>
    </section>
  );
};

export default Hero;
