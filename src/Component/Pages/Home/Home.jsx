import React, { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import Navigation from "../Navigation";
import HeroSection from "../../HeroSection";
import ScrollIndicator from "../../ScrollIndicator";
import ServicesSection from "../../ServicesSection";
import LoadingScreen from "../../LoadingScreen";


const Home = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      ref={containerRef}
      className="min-h-screen bg-gray-900 text-white overflow-hidden relative"
    >
      <Navigation />
      <AnimatePresence>
        {isLoading && <LoadingScreen isLoading={isLoading} />}
      </AnimatePresence>

      <div className="pt-16 md:pt-20 w-full">
        <motion.div style={{ y, opacity }} className="w-full">
          <HeroSection isLoading={isLoading} />
        </motion.div>

        <ScrollIndicator isLoading={isLoading} />

        <ServicesSection isLoading={isLoading} />
      </div>
    </div>
  );
};

export default Home;