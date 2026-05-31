import React from "react";
import { motion } from "framer-motion";

const AnimatedName = ({ text }) => {
    const letters = text.split("");

    return (
        <motion.h1
            className="text-2xl sm:text-4xl lg:text-4xl font-bold leading-tight relative inline-block"
            initial="hidden"
            animate="visible"
            variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.03 } },
            }}
        >
            {letters.map((ch, index) => (
                <motion.span
                    key={index + ch}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                        duration: 0.4,
                        delay: index * 0.03,
                        ease: "easeOut",
                    }}
                    className="bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent inline-block"
                    style={{
                        display: "inline-block",
                        width: ch === " " ? "0.5rem" : "auto",
                    }}
                    whileHover={{
                        y: -6,
                        scale: 1.15,
                        rotate: 3,
                        transition: { type: "spring", stiffness: 400, damping: 12 },
                    }}
                >
                    {ch === " " ? "\u00A0" : ch}
                </motion.span>
            ))}
        </motion.h1>
    );
};

export default AnimatedName;