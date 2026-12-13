
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Mail,
  Code2
} from "lucide-react";

import {
  FaGithub,
  FaLinkedinIn
} from "react-icons/fa";
import api from "../services/api";

const Hero = () => {
  const [profile, setProfile] = useState(null);
  const [photoAvailable, setPhotoAvailable] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await api.get("/profile");

        const profileData =
          response.data?.data ||
          response.data?.profile ||
          response.data;

        setProfile(profileData);
      } catch (error) {
        console.error("Profile API Error:", error.message);
      }
    };

    fetchProfile();
  }, []);

  const name = profile?.name || "Ragni Kumari";
  const role = profile?.role || "Full Stack Developer";
  const email = profile?.email || "ragni2005kumari2021@gmail.com";
  const github =
    profile?.github || "https://github.com/Ragni-Kumari";
  const linkedin =
    profile?.linkedin ||
    "https://www.linkedin.com/in/ragni-kumari-r28/";

  const resumeUrl = `${
    import.meta.env.VITE_API_BASE_URL || "http://localhost:5000"
  }/api/resume/download`;

  const socialLinks = [
  { icon: FaGithub, url: github, label: "GitHub" },
  { icon: FaLinkedinIn, url: linkedin, label: "LinkedIn" },
  { icon: Mail, url: `mailto:${email}`, label: "Email" }
];

  return (
    <section
      id="home"
      className="relative flex min-h-screen scroll-mt-24 items-center overflow-hidden bg-gradient-to-br from-white via-blue-50 to-slate-100 px-5 pb-16 pt-32 md:px-10 lg:px-16"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-32 top-32 h-72 w-72 rounded-full bg-blue-200/40 blur-3xl" />

      <div className="pointer-events-none absolute -right-20 bottom-10 h-96 w-96 rounded-full bg-indigo-200/40 blur-3xl" />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-14 lg:grid-cols-2">

        {/* Left content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="z-10"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-4 py-2 text-sm font-semibold text-blue-700 shadow-sm">
            <Code2 size={16} />
            Welcome to my portfolio
          </span>

          <h1 className="mt-7 text-5xl font-extrabold leading-tight tracking-tight text-slate-950 sm:text-6xl lg:text-7xl">
            Hello, I'm
            <span className="block bg-gradient-to-r from-blue-700 to-indigo-500 bg-clip-text text-transparent">
              {name}
            </span>
          </h1>

          <h2 className="mt-5 text-xl font-bold text-slate-700 sm:text-2xl">
            {role}
            <span className="text-blue-700"> | Problem Solver</span>
          </h2>

          <p className="mt-5 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
            I build modern, responsive and user-friendly web applications
            with a focus on clean code, practical solutions and great
            user experience.
          </p>

          {/* Action buttons */}
          <div className="mt-9 flex flex-wrap gap-4">
            <motion.a
              href="#projects"
              whileHover={{ y: -5, scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="group flex items-center gap-3 rounded-full bg-blue-700 px-7 py-4 font-semibold text-white shadow-lg shadow-blue-700/25 transition-colors hover:bg-blue-800"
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
              className="flex items-center gap-3 rounded-full border-2 border-slate-300 bg-white px-7 py-4 font-semibold text-slate-800 transition-all hover:border-blue-700 hover:text-blue-700"
            >
              <Mail size={18} />
              Contact Me
            </motion.a>
          </div>

          {/* Social links */}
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

        {/* Right profile image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotateY: 15 }}
          animate={{ opacity: 1, scale: 1, rotateY: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative mx-auto flex w-full max-w-md items-center justify-center"
          style={{ perspective: 1000 }}
        >
          <motion.div
            animate={{ y: [0, -14, 0], rotate: [0, 2, 0] }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="relative flex aspect-square w-full items-center justify-center rounded-[3rem] border border-blue-100 bg-gradient-to-br from-blue-100 via-white to-indigo-100 p-5 shadow-2xl shadow-blue-900/10"
          >
            <div className="absolute inset-8 rounded-full bg-blue-200/60 blur-2xl" />

            {photoAvailable ? (
              <img
                src="/images/profile.png"
                alt={`${name} profile`}
                onError={() => setPhotoAvailable(false)}
                className="relative z-10 h-full w-full rounded-[2.5rem] object-cover object-top"
              />
            ) : (
              <div className="relative z-10 flex h-full w-full items-center justify-center rounded-[2.5rem] bg-gradient-to-br from-blue-700 to-indigo-500 text-8xl font-extrabold text-white shadow-xl">
                {name.charAt(0).toUpperCase()}
              </div>
            )}

            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute -left-7 top-16 rounded-2xl border border-blue-100 bg-white p-4 shadow-xl"
            >
              <Code2 size={28} className="text-blue-700" />
            </motion.div>

            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -bottom-5 -right-5 rounded-2xl border border-blue-100 bg-white px-5 py-4 shadow-xl"
            >
              <p className="text-sm font-bold text-slate-900">
                Developer
              </p>
              <p className="text-xs text-slate-500">
                Always learning
              </p>
            </motion.div>
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;
