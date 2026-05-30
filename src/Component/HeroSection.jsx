import React from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Twitter, Instagram, Download } from "lucide-react";
import { Link } from "react-router";
import Typewriter from "./Typewriter";
import AnimatedName from "./AnimatedName";

const HeroSection = ({ isLoading }) => {
  const floatingDots = [
    { top: "30%", left: "25%", color: "bg-pink-400" },
    { top: "55%", left: "70%", color: "bg-purple-400" },
    { top: "40%", left: "60%", color: "bg-pink-400" },
    { top: "65%", left: "35%", color: "bg-purple-400" },
    { top: "50%", left: "15%", color: "bg-pink-400" },
  ];

  return (
    <motion.section
      className={`min-h-[calc(100vh-4rem)] md:min-h-[calc(100vh-5rem)] w-full flex items-center justify-center transition-opacity duration-700 ${
        isLoading ? "opacity-0 pointer-events-none select-none" : "opacity-100"
      }`}
    >
      <div className="w-full mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-16 3xl:px-24 4xl:px-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 lg:gap-12 xl:gap-16 2xl:gap-20 3xl:gap-24 4xl:gap-28 items-center w-full">
          {/* Left Content */}
          <motion.div
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: isLoading ? -100 : 0, opacity: isLoading ? 0 : 1 }}
            transition={{ duration: 1, ease: "easeOut", delay: isLoading ? 0 : 0.1 }}
            className="space-y-3 md:space-y-4 lg:space-y-5 xl:space-y-6 2xl:space-y-7 3xl:space-y-8 order-2 lg:order-1"
          >
            <AnimatedName text="Sadman Sakib" />

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: isLoading ? 0 : 1, y: isLoading ? 30 : 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="font-inter text-base sm:text-xl lg:text-2xl xl:text-3xl 2xl:text-4xl 3xl:text-5xl 4xl:text-6xl font-medium"
            >
              I'm{" "}
              <span className="text-pink-400 font-semibold">
                <Typewriter
                  words={[
                    "Web Developer",
                    "Backend Developer",
                    "Frontend Developer",
                    "Mern Stack Developer",
                    "Open Source Contributor",
                  ]}
                  typeSpeed={85}
                  deleteSpeed={45}
                  delayBetween={1400}
                />
              </span>
              <span className="type-cursor" />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: isLoading ? 0 : 1, y: isLoading ? 30 : 0 }}
              transition={{ delay: 0.7, duration: 0.8 }}
              className="font-inter text-gray-400 text-sm sm:text-base lg:text-lg xl:text-xl 2xl:text-2xl 3xl:text-3xl leading-relaxed max-w-2xl"
            >
              Focused on providing programming excellence with modern
              technologies and innovative solutions.
            </motion.p>

            <motion.div
              className="flex space-x-3 md:space-x-4 lg:space-x-5 xl:space-x-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: isLoading ? 0 : 1, y: isLoading ? 30 : 0 }}
              transition={{ delay: 0.9, duration: 0.8 }}
            >
              {[
                { Icon: Github, href: "https://github.com/Sadman-Sakib748" },
                { Icon: Linkedin, href: "https://www.linkedin.com/in/sadman-sakib-442804372/" },
                { Icon: Twitter, href: "https://x.com/Sadmansakib6163" },
                { Icon: Instagram, href: "https://www.instagram.com/sakib1223123/" },
              ].map(({ Icon, href }, idx) => (
                <motion.a
                  key={idx}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.2, y: -5 }}
                  whileTap={{ scale: 0.9 }}
                  className="p-2 sm:p-2.5 lg:p-3 xl:p-4 2xl:p-5 rounded-full bg-gray-800 hover:bg-gray-700 transition-all duration-300"
                >
                  <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4 lg:w-5 lg:h-5 xl:w-6 xl:h-6 2xl:w-7 2xl:h-7" />
                </motion.a>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: isLoading ? 0 : 1, y: isLoading ? 30 : 0 }}
              transition={{ delay: 1.1, duration: 0.8 }}
              className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-3 md:space-x-4 lg:space-x-5"
            >
              <a
                href="https://drive.google.com/file/d/1jA7bqWROomE-8aXCsXR0--q3Wbl51WWk/view?usp=sharing"
                download
                className="font-space bg-pink-500 hover:bg-pink-600 text-white px-4 py-2 sm:px-6 sm:py-2.5 lg:px-8 lg:py-3 xl:px-10 xl:py-4 2xl:px-12 2xl:py-5 rounded-lg font-semibold flex items-center justify-center space-x-2 group transition-all duration-300 text-xs sm:text-sm lg:text-base xl:text-lg 2xl:text-xl"
              >
                <Download className="w-3.5 h-3.5 sm:w-4 sm:h-4 lg:w-5 lg:h-5 xl:w-6 xl:h-6 2xl:w-7 2xl:h-7 group-hover:animate-bounce" />
                <span>Download Resume</span>
              </a>
              <Link to="/projects">
                <button className="font-space border border-pink-400 text-pink-400 hover:bg-pink-400 hover:text-white px-4 py-2 sm:px-6 sm:py-2.5 lg:px-8 lg:py-3 xl:px-10 xl:py-4 2xl:px-12 2xl:py-5 rounded-lg font-semibold bg-transparent transition-all duration-300 text-xs sm:text-sm lg:text-base xl:text-lg 2xl:text-xl w-full sm:w-auto text-center">
                  View Projects
                </button>
              </Link>
            </motion.div>
          </motion.div>

          {/* Right Visual - Super Large on 2560px screens */}
          <motion.div
            initial={{ x: 100, opacity: 0 }}
            animate={{ x: isLoading ? 100 : 0, opacity: isLoading ? 0 : 1 }}
            transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
            className="relative order-1 lg:order-2 mb-8 lg:mb-0 flex justify-center lg:justify-end"
          >
            <motion.div
              animate={{
                y: [0, -20, 0],
                rotate: [0, 2, -2, 0],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="relative z-10"
            >
              {/* Outer Circle - Gradient Background */}
              <div className="w-48 h-48 sm:w-56 sm:h-56 md:w-64 md:h-64 lg:w-80 lg:h-80 xl:w-[450px] xl:h-[450px] 2xl:w-[550px] 2xl:h-[550px] 3xl:w-[650px] 3xl:h-[650px] 4xl:w-[750px] 4xl:h-[750px] bg-gradient-to-br from-pink-500/20 to-purple-500/20 rounded-full flex items-center justify-center mx-auto lg:mx-0">
                {/* Inner Image Container */}
                <div className="w-40 h-40 sm:w-48 sm:h-48 md:w-52 md:h-52 lg:w-64 lg:h-64 xl:w-[350px] xl:h-[350px] 2xl:w-[420px] 2xl:h-[420px] 3xl:w-[500px] 3xl:h-[500px] 4xl:w-[580px] 4xl:h-[580px] bg-gray-800 rounded-2xl flex items-center justify-center relative overflow-hidden">
                  <motion.div
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 4, repeat: Infinity }}
                    className="w-full h-full"
                  >
                    <img
                      src="https://i.ibb.co/N6Kg0tjv/480333197-645221228030124-8691638388967413239-n.jpg"
                      alt="Sadman Sakib"
                      className="w-full h-full object-cover"
                    />
                  </motion.div>
                </div>
              </div>
            </motion.div>

            {floatingDots.map((dot, i) => (
              <motion.div
                key={i}
                animate={{
                  x: [0, 15, -10, 0],
                  y: [0, -12, 8, 0],
                  rotate: [0, 180, 360],
                }}
                transition={{
                  duration: 4 + i,
                  repeat: Infinity,
                  delay: i * 0.4,
                  ease: "easeInOut",
                }}
                className={`absolute w-2 h-2 sm:w-2.5 sm:h-2.5 lg:w-3 lg:h-3 xl:w-4 xl:h-4 2xl:w-5 2xl:h-5 rounded-full ${dot.color}`}
                style={{ top: dot.top, left: dot.left }}
              />
            ))}
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};

export default HeroSection;