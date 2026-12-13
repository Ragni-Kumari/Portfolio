
import { motion } from "framer-motion";

import {
  Mail,
  ArrowUp,
  Code2
} from "lucide-react";

import {
  FaGithub,
  FaLinkedinIn
} from "react-icons/fa";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Education", href: "#education" },
    { name: "Certifications", href: "#certifications" },
    { name: "Contact", href: "#contact" }
  ];

  return (
    <footer className="border-t border-slate-800 bg-slate-950 text-white">

      <div className="mx-auto max-w-7xl px-6 py-14 md:px-10">

        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-3">

          {/* Branding */}
          <div>
            <a
              href="#home"
              className="inline-flex items-center gap-3"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 transition-transform duration-300 hover:rotate-12">
                <Code2 size={24} />
              </span>

              <span className="text-2xl font-extrabold">
                Ragni<span className="text-blue-400">.</span>
              </span>
            </a>

            <p className="mt-5 max-w-sm leading-7 text-slate-400">
              Passionate Computer Science Engineering student
              interested in building modern, responsive and
              user-friendly web applications.
            </p>

            {/* Social Links */}
            <div className="mt-6 flex gap-3">

              <motion.a
                whileHover={{ y: -5, scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                href="https://github.com/Ragni-Kumari"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="rounded-xl border border-slate-700 p-3 text-slate-300 transition-colors duration-300 hover:border-blue-500 hover:bg-blue-600 hover:text-white"
              >
                <FaGithub size={20} />
              </motion.a>

              <motion.a
                whileHover={{ y: -5, scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                href="https://www.linkedin.com/in/ragni-kumari-r28/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="rounded-xl border border-slate-700 p-3 text-slate-300 transition-colors duration-300 hover:border-blue-500 hover:bg-blue-600 hover:text-white"
              >
                <FaLinkedinIn size={20} />
              </motion.a>

              <motion.a
                whileHover={{ y: -5, scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                href="mailto:ragni2005kumari2021@gmail.com"
                aria-label="Email"
                className="rounded-xl border border-slate-700 p-3 text-slate-300 transition-colors duration-300 hover:border-blue-500 hover:bg-blue-600 hover:text-white"
              >
                <Mail size={20} />
              </motion.a>

            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold">
              Quick Links
            </h3>

            <div className="mt-6 grid grid-cols-2 gap-x-5 gap-y-4">
              {quickLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-sm text-slate-400 transition-all duration-300 hover:translate-x-1 hover:text-blue-400"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold">
              Let's Connect
            </h3>

            <p className="mt-6 leading-7 text-slate-400">
              Have a project idea or an opportunity?
              Feel free to connect with me.
            </p>

            <a
              href="mailto:ragni2005kumari2021@gmail.com"
              className="mt-5 inline-flex items-center gap-2 break-all text-sm text-blue-400 transition-colors hover:text-blue-300"
            >
              <Mail size={18} />
              ragni2005kumari2021@gmail.com
            </a>
          </div>

        </div>

        {/* Bottom Footer */}
        <div className="mt-14 flex flex-col items-center justify-between gap-5 border-t border-slate-800 pt-7 text-center sm:flex-row">

          <p className="text-sm text-slate-400">
            © {currentYear} Ragni Kumari. All rights reserved.
          </p>

          <motion.a
            href="#home"
            whileHover={{ y: -4 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-500"
          >
            Back to Top
            <ArrowUp size={16} />
          </motion.a>

        </div>

      </div>
    </footer>
  );
};

export default Footer;
