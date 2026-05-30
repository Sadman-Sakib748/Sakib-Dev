import React from "react";
import { motion } from "framer-motion";

const LoadingScreen = ({ isLoading }) => {
  return (
    <motion.div
      key="loader"
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-gray-900"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: "easeInOut" }}
    >
      <motion.div
        initial={{ scale: 0.7, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 160, damping: 20 }}
        className="flex flex-col items-center gap-6"
      >
        <div className="loader-ring" />
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.05 } } }}
          className="text-2xl sm:text-3xl md:text-4xl font-bold gradient-name shine relative text-center px-4"
        >
          {"Loading Sakib Portfolio".split("").map((ch, i) => (
            <motion.span
              key={i}
              className="inline-block"
              variants={{
                hidden: { opacity: 0, y: 30, scale: 0.8 },
                visible: {
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  transition: { type: "spring", stiffness: 400, damping: 28 },
                },
              }}
            >
              {ch === " " ? "\u00A0" : ch}
            </motion.span>
          ))}
        </motion.div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          transition={{ repeat: Infinity, duration: 1.2, repeatType: "reverse" }}
          className="uppercase tracking-widest text-xs text-pink-300"
        >
          Preparing Experience...
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default LoadingScreen;