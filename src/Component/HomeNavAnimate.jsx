import React from "react";
import { motion } from "framer-motion";

const HomeNavAnimate = ({ text }) => {
    const letters = text.split("");

    return (
        <motion.h1
            className="text-sm sm:text-base lg:text-lg font-semibold tracking-wide relative inline-flex"
            initial="hidden"
            animate="visible"
            variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.02 } },
            }}
        >
            {letters.map((ch, index) => (
                <motion.span
                    key={index}
                    initial={{ opacity: 0, y: 10, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{
                        duration: 0.35,
                        delay: index * 0.02,
                        ease: "easeOut",
                    }}
                    className="
                        bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400
                        bg-clip-text text-transparent
                        inline-block
                        cursor-default
                        select-none
                    "
                    style={{
                        display: "inline-block",
                        width: ch === " " ? "0.35rem" : "auto",
                    }}
                    whileHover={{
                        y: -3,
                        scale: 1.1,
                        rotate: 2,
                        transition: { type: "spring", stiffness: 500, damping: 15 },
                    }}
                >
                    {ch === " " ? "\u00A0" : ch}
                </motion.span>
            ))}
        </motion.h1>
    );
};

export default HomeNavAnimate;