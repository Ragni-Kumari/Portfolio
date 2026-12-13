
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  Download,
  Code2
} from "lucide-react";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Education", href: "#education" },
  { name: "Certifications", href: "#certifications" },
  { name: "Contact", href: "#contact" }
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const resumeUrl = `${
    import.meta.env.VITE_API_BASE_URL || "http://localhost:5000"
  }/api/resume/download`;

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="fixed left-0 top-0 z-50 w-full px-4 pt-4">
      <nav className="mx-auto flex max-w-7xl items-center justify-between rounded-2xl border border-white/70 bg-white/90 px-5 py-3 shadow-lg shadow-blue-950/5 backdrop-blur-xl md:px-8">

        {/* Logo */}
        <a
          href="#home"
          onClick={closeMenu}
          className="flex items-center gap-2"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-700 text-white transition-transform duration-300 hover:rotate-12">
            <Code2 size={23} />
          </span>

          <span className="text-2xl font-extrabold tracking-tight text-slate-950">
            Ragni<span className="text-blue-700">.</span>
          </span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-5 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="relative text-sm font-semibold text-slate-700 transition-colors duration-300 hover:text-blue-700"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 h-0.5 w-0 bg-blue-700 transition-all duration-300 hover:w-full" />
            </a>
          ))}
        </div>

        {/* Desktop Resume Download */}
        <a
          href={resumeUrl}
          className="hidden items-center gap-2 rounded-full bg-blue-700 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-blue-700/20 transition-all duration-300 hover:-translate-y-1 hover:bg-blue-800 hover:shadow-lg hover:shadow-blue-700/30 sm:flex"
        >
          <Download size={17} />
          Download Resume
        </a>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          className="rounded-lg p-2 text-slate-900 transition-colors hover:bg-blue-50 lg:hidden"
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="mx-4 mt-2 rounded-2xl border border-slate-200 bg-white p-5 shadow-xl lg:hidden"
          >
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={closeMenu}
                  className="rounded-lg px-4 py-3 font-medium text-slate-700 transition-all duration-300 hover:translate-x-1 hover:bg-blue-50 hover:text-blue-700"
                >
                  {link.name}
                </a>
              ))}

              <a
                href={resumeUrl}
                onClick={closeMenu}
                className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-blue-700 px-4 py-3 font-semibold text-white transition-all duration-300 hover:bg-blue-800"
              >
                <Download size={18} />
                Download Resume
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
