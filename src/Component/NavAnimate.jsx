import React from "react";
import { motion } from "framer-motion";

const NavAnimate = ({ text }) => {
    const letters = text.split("");

    return (
        <motion.h1
            className="text-xs sm:text-sm lg:text-base font-medium tracking-wide relative inline-flex"
            initial="hidden"
            animate="visible"
            variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.015 } },
            }}
        >
            {letters.map((ch, index) => (
                <motion.span
                    key={index}
                    initial={{ opacity: 0, y: 6, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{
                        duration: 0.25,
                        delay: index * 0.015,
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
                        width: ch === " " ? "0.25rem" : "auto",
                    }}
                    whileHover={{
                        y: -2,
                        scale: 1.05,
                        rotate: 1.5,
                        transition: { type: "spring", stiffness: 500, damping: 18 },
                    }}
                >
                    {ch === " " ? "\u00A0" : ch}
                </motion.span>
            ))}
        </motion.h1>
    );
};

export default NavAnimate;