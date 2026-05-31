import React from "react";
import { motion } from "framer-motion";

const LoadingScreen = ({ isLoading }) => {
  // নামের প্রতিটি অক্ষর আলাদা করার জন্য array
  const nameText = "Sakib Portfolio";
  
  return (
    <motion.div
      key="loader"
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-gradient-to-br from-[#0a0a0a] via-[#1a1a2e] to-[#16213e]"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: [0.43, 0.13, 0.23, 0.96] }}
    >
      {/* Animated background circles */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.3 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-500 rounded-full blur-3xl"
        />
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.2 }}
          transition={{ duration: 1.5, ease: "easeOut", delay: 0.3 }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-pink-500 rounded-full blur-3xl"
        />
      </div>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="flex flex-col items-center gap-8 z-10"
      >
        {/* Animated Ring with pulsing effect */}
        <div className="relative">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
            className="w-16 h-16 border-4 border-purple-400/30 border-t-purple-400 border-r-pink-400 rounded-full"
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ repeat: Infinity, duration: 1.2, ease: "linear" }}
            className="absolute inset-0 w-16 h-16 border-4 border-transparent border-b-cyan-400 rounded-full"
          />
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            className="absolute inset-2 w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full blur-sm"
          />
        </div>

        {/* Animated Text with Stagger Effect */}
        <div className="text-4xl md:text-5xl font-bold">
          {nameText.split("").map((char, index) => (
            <motion.span
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.4,
                delay: index * 0.03,
                ease: "easeOut",
              }}
              className="bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent inline-block"
              style={{
                display: char === " " ? "inline-block" : "inline-block",
                width: char === " " ? "0.5rem" : "auto",
              }}
            >
              {char === " " ? "\u00A0" : char}
            </motion.span>
          ))}
        </div>

        {/* Creative Loading Text */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="relative"
        >
          <motion.p
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
            className="text-sm font-medium text-gray-300 tracking-wider"
          >
            Loading awesome stuff
          </motion.p>
          
          {/* Floating dots with different colors */}
          <div className="flex justify-center gap-3 mt-4">
            {[
              { delay: 0, color: "bg-purple-400" },
              { delay: 0.2, color: "bg-pink-400" },
              { delay: 0.4, color: "bg-cyan-400" },
              { delay: 0.6, color: "bg-purple-400" },
            ].map((dot, i) => (
              <motion.div
                key={i}
                initial={{ y: 0 }}
                animate={{ y: [-10, 0, -10] }}
                transition={{
                  repeat: Infinity,
                  duration: 1.5,
                  delay: dot.delay,
                  ease: "easeInOut",
                }}
                className={`w-2 h-2 ${dot.color} rounded-full`}
              />
            ))}
          </div>
        </motion.div>

        {/* Subtle progress bar */}
        <motion.div
          initial={{ width: 0, opacity: 0 }}
          animate={{ width: "100%", opacity: 1 }}
          transition={{ delay: 0.5, duration: 1.5, ease: "easeInOut" }}
          className="absolute bottom-12 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-purple-500 to-transparent"
        />
      </motion.div>
    </motion.div>
  );
};

export default LoadingScreen;