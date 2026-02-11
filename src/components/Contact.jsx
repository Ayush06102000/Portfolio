import React, { useState } from "react";
import { CONTACT } from "../constants";
import { motion } from "motion/react";
import { FiMail, FiPhone, FiCheck, FiCopy, FiArrowRight } from "react-icons/fi";
import { FaLinkedin, FaGithub, FaTwitter, FaInstagram } from "react-icons/fa";

const Contact = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(CONTACT.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const socialLinks = [
    { icon: FaLinkedin, url: "https://www.linkedin.com/in/ayush-kumar-089134156/", label: "LinkedIn", color: "hover:text-blue-600 dark:hover:text-blue-400" },
    { icon: FaGithub, url: "https://github.com/Ayush06102000", label: "GitHub", color: "hover:text-gray-800 dark:hover:text-white" },
    { icon: FaTwitter, url: "https://x.com/533Ayush79116", label: "Twitter", color: "hover:text-blue-400" },
    { icon: FaInstagram, url: "https://www.instagram.com/ayushsah0610/", label: "Instagram", color: "hover:text-pink-500" },
  ];

  return (
    <div className="border-b border-neutral-900 pb-24" id="contact">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center py-16"
      >
        <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-4">
          Let's Build Something <span className='dark:bg-gradient-to-r dark:from-purple-400 dark:via-pink-400 dark:to-purple-500 dark:bg-clip-text dark:text-transparent text-purple-600'>Extraordinary</span>
        </h1>
        <p className="text-xl text-gray-700 dark:text-neutral-300 max-w-3xl mx-auto mb-8">
          Whether you have a project in mind, want to collaborate, exploring hiring opportunities, or just want to chat about tech—I'm always excited to connect and discuss how we can work together.
        </p>
      </motion.div>

      <div className="flex justify-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-5xl px-8"
        >
          {/* Main CTA Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {/* Email Card */}
            <motion.div
              whileHover={{ y: -8, boxShadow: "0 20px 40px rgba(168, 85, 247, 0.15)" }}
              className="p-8 rounded-xl dark:bg-gradient-to-br dark:from-neutral-800/70 dark:to-neutral-900/70 from-purple-50 to-pink-50 dark:border-2 dark:border-purple-500/30 border-2 border-purple-300 hover:dark:border-purple-400 hover:border-purple-400 transition-all duration-300 cursor-pointer group"
            >
              <div className="flex items-start justify-between mb-6">
                <div>
                  <FiMail className="text-4xl text-purple-600 dark:text-purple-400 mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Email Me</h3>
                </div>
                <span className="px-3 py-1 bg-green-500/20 text-green-700 dark:text-green-400 rounded-full text-xs font-semibold">24h Response</span>
              </div>
              <p className="text-gray-700 dark:text-neutral-400 mb-2 text-sm">For projects, collaborations & opportunities</p>
              <p className="text-lg font-semibold text-gray-900 dark:text-white mb-6 break-all">{CONTACT.email}</p>
              <div className="space-y-3">
                <button
                  onClick={handleCopyEmail}
                  className="flex items-center justify-center gap-2 w-full px-4 py-3 rounded-lg bg-purple-600 dark:bg-purple-600 hover:bg-purple-700 dark:hover:bg-purple-700 text-white font-semibold transition-all duration-200 group"
                >
                  {copied ? (
                    <>
                      <FiCheck size={18} />
                      Copied!
                    </>
                  ) : (
                    <>
                      <FiCopy size={18} />
                      Copy Email
                    </>
                  )}
                </button>
                <a
                  href={`mailto:${CONTACT.email}?subject=Exciting%20Opportunity%20for%20You!`}
                  className="flex items-center justify-center gap-2 w-full px-4 py-3 rounded-lg dark:bg-purple-500/20 dark:text-purple-300 bg-purple-200/50 text-purple-700 font-semibold hover:dark:bg-purple-500/30 hover:bg-purple-300/50 transition-all duration-200"
                >
                  Compose Email
                  <FiArrowRight size={18} />
                </a>
              </div>
            </motion.div>

            {/* Phone Card */}
            <motion.div
              whileHover={{ y: -8, boxShadow: "0 20px 40px rgba(168, 85, 247, 0.15)" }}
              className="p-8 rounded-xl dark:bg-gradient-to-br dark:from-neutral-800/70 dark:to-neutral-900/70 from-purple-50 to-pink-50 dark:border-2 dark:border-purple-500/30 border-2 border-purple-300 hover:dark:border-purple-400 hover:border-purple-400 transition-all duration-300 cursor-pointer group"
            >
              <div className="flex items-start justify-between mb-6">
                <div>
                  <FiPhone className="text-4xl text-purple-600 dark:text-purple-400 mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Call Me</h3>
                </div>
                <span className="px-3 py-1 bg-blue-500/20 text-blue-700 dark:text-blue-400 rounded-full text-xs font-semibold">Available</span>
              </div>
              <p className="text-gray-700 dark:text-neutral-400 mb-2 text-sm">For quick chats & interviews</p>
              <p className="text-lg font-semibold text-gray-900 dark:text-white mb-6">{CONTACT.phoneNo}</p>
              <a
                href={`tel:${CONTACT.phoneNo.replace(/\s/g, '')}`}
                className="flex items-center justify-center gap-2 w-full px-4 py-3 rounded-lg bg-purple-600 dark:bg-purple-600 hover:bg-purple-700 dark:hover:bg-purple-700 text-white font-semibold transition-all duration-200 group"
              >
                <FiPhone size={18} />
                Call Now
                <FiArrowRight size={18} />
              </a>
            </motion.div>
          </div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="bg-gradient-to-r dark:from-purple-900/20 dark:to-pink-900/20 from-purple-200/30 to-pink-200/30 border dark:border-purple-500/30 border-purple-400/50 rounded-xl p-8 mb-12 text-center"
          >
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Connect on Social</h3>
            <div className="flex justify-center items-center gap-6 flex-wrap">
              {socialLinks.map((social, index) => {
                const Icon = social.icon;
                return (
                  <motion.a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.2, rotate: 5 }}
                    whileTap={{ scale: 0.95 }}
                    className={`p-4 rounded-lg dark:bg-neutral-800/50 bg-white/50 dark:hover:bg-neutral-700 hover:bg-purple-100 transition-all duration-200 text-gray-700 dark:text-neutral-400 ${social.color}`}
                    title={social.label}
                  >
                    <Icon size={28} />
                  </motion.a>
                );
              })}
            </div>
            <p className="text-sm text-gray-600 dark:text-neutral-400 mt-6">Follow me for updates, projects, and tech insights</p>
          </motion.div>

          {/* Bottom CTA */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="relative overflow-hidden rounded-xl p-1 dark:bg-gradient-to-r dark:from-purple-600 dark:to-pink-600 bg-gradient-to-r from-purple-400 to-pink-400"
          >
            <div className="dark:bg-neutral-950 bg-white rounded-lg p-8 text-center relative z-10">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">Open to Opportunities</h3>
              <p className="text-gray-700 dark:text-neutral-300 mb-6">I'm actively looking for internships, freelance projects, and full-time roles. Whether you want to collaborate on a project or discuss a career opportunity, let's connect!</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href={`mailto:${CONTACT.email}?subject=Let's%20Work%20Together!`}
                  className="px-8 py-3 bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-lg transition-all duration-200 flex items-center justify-center gap-2 group"
                >
                  Send Email
                  <FiArrowRight className="group-hover:translate-x-1 transition-transform" size={18} />
                </a>
                <a
                  href={`tel:${CONTACT.phoneNo.replace(/\s/g, '')}`}
                  className="px-8 py-3 dark:bg-purple-600/20 dark:text-purple-300 bg-purple-200/50 text-purple-700 font-semibold rounded-lg hover:dark:bg-purple-600/40 hover:bg-purple-300/50 transition-all duration-200 flex items-center justify-center gap-2 group"
                >
                  <FiPhone size={18} />
                  Schedule Call
                </a>
              </div>
            </div>
          </motion.div>

          {/* Footer Note */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-center text-gray-600 dark:text-neutral-500 text-sm mt-8"
          >
            💼 Recruiters & Collaborators Welcome! 💡 Email gets the fastest response - let's create something amazing together!
          </motion.p>
        </motion.div>
      </div>
    </div>
  );
};

export default Contact;
