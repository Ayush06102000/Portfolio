import "../index.css";
import React, { useState, useEffect } from "react";
import { FaLinkedin, FaGithub, FaInstagram, FaBars, FaTimes } from "react-icons/fa";
import { FaSquareXTwitter } from "react-icons/fa6";
import { CgDarkMode } from "react-icons/cg";
import { MdLightMode } from "react-icons/md";
import { motion, AnimatePresence } from "motion/react";
import logo from "../assets/name-logo.svg";

const Navbar = () => {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem("theme");
    return saved ? saved === "dark" : true;
  });

  const [hiringStatus, setHiringStatus] = useState("open");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  const toggleHiringStatus = () => {
    setHiringStatus(hiringStatus === "open" ? "hired" : "open");
  };

  const SocialLinks = () => (
    <>
      <motion.a whileHover={{ scale: 1.2 }} href="https://www.linkedin.com/in/ayush-kumar-089134156/" target="_blank">
        <FaLinkedin />
      </motion.a>
      <motion.a whileHover={{ scale: 1.2 }} href="https://github.com/Ayush06102000" target="_blank">
        <FaGithub />
      </motion.a>
      <motion.a whileHover={{ scale: 1.2 }} href="https://www.instagram.com/ayushsah0610/" target="_blank">
        <FaInstagram />
      </motion.a>
      <motion.a whileHover={{ scale: 1.2 }} href="https://x.com/533Ayush79116" target="_blank">
        <FaSquareXTwitter />
      </motion.a>
    </>
  );

  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="sticky top-0 z-50 bg-white/80 dark:bg-neutral-950/80 backdrop-blur-md border-b border-gray-300 dark:border-neutral-800"
    >
      <div className="flex items-center justify-between py-4 px-4 md:px-8">
        {/* Left Section */}
        <div className="flex items-center gap-4">
          <img src={logo} alt="logo" className="size-12 md:size-14 hover:scale-110 transition-transform" />

          <motion.button
            onClick={toggleHiringStatus}
            whileHover={{ scale: 1.05 }}
            className={`hidden md:block px-3 py-1 rounded-full text-xs font-bold border transition-all ${
              hiringStatus === "open"
                ? "bg-green-500/20 text-green-700 dark:text-green-400 border-green-400"
                : "bg-blue-500/20 text-blue-700 dark:text-blue-400 border-blue-400"
            }`}
          >
            {hiringStatus === "open" ? "🟢 Open to Work" : "🟢 Open to Work"}
          </motion.button>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-6 text-2xl text-gray-700 dark:text-neutral-400">
          <SocialLinks />

          <motion.button
            whileHover={{ scale: 1.1 }}
            onClick={() => setDarkMode(!darkMode)}
            className="flex w-14 h-7 bg-gray-300 dark:bg-gray-600 rounded-full p-1"
          >
            <div
              className={`absolute w-5 h-5 bg-white dark:bg-yellow-400 rounded-full transition-all ${
                darkMode ? "translate-x-7" : "translate-x-0"
              }`}
            />
            <CgDarkMode />
            <MdLightMode />
          </motion.button>
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-2xl text-gray-700 dark:text-neutral-300"
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden flex flex-col items-center gap-4 pb-4 text-2xl text-gray-700 dark:text-neutral-400"
          >
            <motion.button
              onClick={toggleHiringStatus}
              className={`px-3 py-1 rounded-full text-xs font-bold border ${
                hiringStatus === "open"
                  ? "bg-green-500/20 text-green-700 dark:text-green-400 border-green-400"
                  : "bg-blue-500/20 text-blue-700 dark:text-blue-400 border-blue-400"
              }`}
            >
              {hiringStatus === "open" ? "🟢 Open to Work" : "🟢 Open to Work"}
            </motion.button>

            <div className="flex gap-5">
              <SocialLinks />
            </div>

            <motion.button
              whileHover={{ scale: 1.1 }}
              onClick={() => setDarkMode(!darkMode)}
              className="flex w-14 h-7 bg-gray-300 dark:bg-gray-600 rounded-full p-1"
            >
              <div
                className={`absolute w-5 h-5 bg-white dark:bg-yellow-400 rounded-full transition-all ${
                  darkMode ? "translate-x-7" : "translate-x-0"
                }`}
              />
              <CgDarkMode />
              <MdLightMode />
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
