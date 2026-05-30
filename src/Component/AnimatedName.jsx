import React from "react";
import { motion } from "framer-motion";

const AnimatedName = ({ text }) => {
    const letters = text.split("");
    return (
        <motion.h1
            className="text-4xl sm:text-5xl lg:text-7xl font-bold leading-tight gradient-name shine relative inline-block"
            initial="hidden"
            animate="visible"
            variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.05 } },
            }}
        >
            {letters.map((ch, i) => (
                <motion.span
                    key={i + ch}
                    className="inline-block"
                    variants={{
                        hidden: { opacity: 0, y: 40, rotateX: -90 },
                        visible: {
                            opacity: 1,
                            y: 0,
                            rotateX: 0,
                            transition: { type: "spring", stiffness: 500, damping: 30 },
                        },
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