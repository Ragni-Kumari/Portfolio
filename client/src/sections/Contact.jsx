
import { useState } from "react";
import { motion } from "framer-motion";

import {
  Mail,
  Send,
  User,
  MessageSquare,
  CheckCircle,
  AlertCircle
} from "lucide-react";

import { FaGithub, FaLinkedinIn } from "react-icons/fa";

import { sendContactMessage } from "../services/api";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({
    type: "",
    message: ""
  });

  // Handle input changes
  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));

    if (status.message) {
      setStatus({ type: "", message: "" });
    }
  };

  // Submit contact form
  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus({ type: "", message: "" });

    const name = formData.name.trim();
    const email = formData.email.trim();
    const subject = formData.subject.trim();
    const message = formData.message.trim();

    // Required field validation
    if (!name || !email || !message) {
      setStatus({
        type: "error",
        message: "Please fill in your name, email and message."
      });
      return;
    }

    // Email validation
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus({
        type: "error",
        message: "Please enter a valid email address."
      });
      return;
    }

    // Maximum length validation
    if (
      name.length > 100 ||
      email.length > 254 ||
      subject.length > 150 ||
      message.length > 3000
    ) {
      setStatus({
        type: "error",
        message: "One or more fields exceed the allowed length."
      });
      return;
    }

    try {
      setLoading(true);

      const response = await sendContactMessage({
        name,
        email,
        subject,
        message
      });

      setStatus({
        type: "success",
        message:
          response?.message ||
          response?.data?.message ||
          "Your message has been sent successfully!"
      });

      // Reset form after successful submission
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: ""
      });

    } catch (error) {
      console.error("Contact Form Error:", error);

      setStatus({
        type: "error",
        message:
          error.message ||
          "Unable to send your message. Please try again."
      });

    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className="scroll-mt-28 bg-white px-5 py-24 md:px-10 lg:px-16"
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
          <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-800">
            <Mail size={16} />
            Get In Touch
          </span>

          <h2 className="mt-5 text-4xl font-extrabold tracking-tight text-slate-950 md:text-5xl">
            Contact <span className="text-blue-700">Me</span>
          </h2>

          <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-500">
            Have an opportunity, project idea or question?
            I'd be happy to hear from you.
          </p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-5">

          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-950 via-blue-950 to-blue-800 p-8 text-white lg:col-span-2"
          >
            <div className="absolute -right-16 -top-16 h-52 w-52 rounded-full bg-blue-400/20 blur-3xl" />

            <div className="relative">
              <h3 className="text-2xl font-bold">
                Let's connect!
              </h3>

              <p className="mt-4 leading-7 text-blue-100">
                I'm open to discussing development opportunities,
                collaborations and interesting projects.
              </p>

              {/* Email */}
              <div className="mt-10 flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10">
                  <Mail size={22} />
                </div>

                <div className="min-w-0">
                  <p className="text-sm text-blue-200">Email</p>

                  <a
                    href="mailto:ragni2005kumari2021@gmail.com"
                    className="mt-1 break-all font-medium transition-colors hover:text-blue-200"
                  >
                    ragni2005kumari2021@gmail.com
                  </a>
                </div>
              </div>

              {/* Social Links */}
              <div className="mt-10">
                <p className="mb-4 text-sm font-semibold text-blue-200">
                  Find me online
                </p>

                <div className="flex gap-3">

                  {/* GitHub */}
                  <a
                    href="https://github.com/Ragni-Kumari"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub profile"
                    title="GitHub"
                    className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/20 bg-white/10 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:text-blue-900"
                  >
                    <FaGithub size={23} />
                  </a>

                  {/* LinkedIn */}
                  <a
                    href="https://www.linkedin.com/in/ragni-kumari-r28/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn profile"
                    title="LinkedIn"
                    className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/20 bg-white/10 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:text-blue-900"
                  >
                    <FaLinkedinIn size={22} />
                  </a>

                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-3xl border border-slate-200 bg-slate-50 p-6 shadow-sm sm:p-8 lg:col-span-3"
          >
            <form onSubmit={handleSubmit} className="space-y-5">

              <div className="grid gap-5 sm:grid-cols-2">

                {/* Name */}
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block text-sm font-semibold text-slate-700"
                  >
                    Your Name *
                  </label>

                  <div className="relative">
                    <User
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                      size={18}
                    />

                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      maxLength={100}
                      required
                      placeholder="Enter your name"
                      className="w-full rounded-xl border border-slate-200 bg-white py-3.5 pl-11 pr-4 text-sm text-slate-800 outline-none transition focus:border-blue-600 focus:ring-4 focus:ring-blue-100"
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block text-sm font-semibold text-slate-700"
                  >
                    Your Email *
                  </label>

                  <div className="relative">
                    <Mail
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                      size={18}
                    />

                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      maxLength={254}
                      required
                      placeholder="Enter your email"
                      className="w-full rounded-xl border border-slate-200 bg-white py-3.5 pl-11 pr-4 text-sm text-slate-800 outline-none transition focus:border-blue-600 focus:ring-4 focus:ring-blue-100"
                    />
                  </div>
                </div>

              </div>

              {/* Subject */}
              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Subject
                </label>

                <input
                  id="contact-subject"
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  maxLength={150}
                  placeholder="What is this regarding?"
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm text-slate-800 outline-none transition focus:border-blue-600 focus:ring-4 focus:ring-blue-100"
                />
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Your Message *
                </label>

                <div className="relative">
                  <MessageSquare
                    className="absolute left-4 top-4 text-slate-400"
                    size={18}
                  />

                  <textarea
                    id="contact-message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    maxLength={3000}
                    required
                    rows={6}
                    placeholder="Write your message here..."
                    className="w-full resize-y rounded-xl border border-slate-200 bg-white py-3.5 pl-11 pr-4 text-sm text-slate-800 outline-none transition focus:border-blue-600 focus:ring-4 focus:ring-blue-100"
                  />
                </div>

                <p className="mt-2 text-right text-xs text-slate-400">
                  {formData.message.length}/3000
                </p>
              </div>

              {/* Status Message */}
              {status.message && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`flex items-start gap-3 rounded-xl p-4 text-sm ${
                    status.type === "success"
                      ? "border border-green-200 bg-green-50 text-green-800"
                      : "border border-red-200 bg-red-50 text-red-700"
                  }`}
                >
                  {status.type === "success" ? (
                    <CheckCircle size={19} className="shrink-0" />
                  ) : (
                    <AlertCircle size={19} className="shrink-0" />
                  )}

                  {status.message}
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="inline-flex w-full items-center justify-center gap-3 rounded-xl bg-blue-700 px-6 py-4 font-semibold text-white shadow-lg shadow-blue-700/20 transition-all duration-300 hover:-translate-y-1 hover:bg-blue-800 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0 sm:w-auto"
              >
                {loading ? "Sending Message..." : "Send Message"}
                <Send size={18} />
              </button>

            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
