import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router";
import {
  Code2,
  Layout,
  Server,
  Database,
  Zap,
  Globe,
  Layers
} from "lucide-react";
import AnimatedName from "./AnimatedName";

const ServicesSection = ({ isLoading }) => {
  const services = [
    {
      title: "Frontend Development",
      description: "Building responsive, interactive, and modern user interfaces with React, Next.js, and Tailwind CSS",
      icon: <Layout className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 lg:w-8 lg:h-8 xl:w-9 xl:h-9" />,
      link: "/projects",
      color: "from-blue-500 to-cyan-500",
    },
    {
      title: "Backend Development",
      description: "Creating robust and scalable server-side applications with Node.js, Express",
      icon: <Server className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 lg:w-8 lg:h-8 xl:w-9 xl:h-9" />,
      link: "/experience",
      color: "from-green-500 to-emerald-500",
    },
    {
      title: "Full Stack Development",
      description: "Complete end-to-end web application development using MERN, MEAN, PERN stacks",
      icon: <Layers className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 lg:w-8 lg:h-8 xl:w-9 xl:h-9" />,
      link: "/projects",
      color: "from-purple-500 to-pink-500",
    },
    {
      title: "API Development & Integration",
      description: "Designing RESTful APIs and integrating third-party services for seamless functionality",
      icon: <Globe className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 lg:w-8 lg:h-8 xl:w-9 xl:h-9" />,
      link: "/experience",
      color: "from-orange-500 to-red-500",
    },
    {
      title: "Database Management",
      description: "Efficient database design and management with MongoDB, PostgreSQL, and MySQL",
      icon: <Database className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 lg:w-8 lg:h-8 xl:w-9 xl:h-9" />,
      link: "/education",
      color: "from-yellow-500 to-amber-500",
    },
    {
      title: "Performance Optimization",
      description: "Improving website speed, SEO, and performance for better user experience",
      icon: <Zap className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 lg:w-8 lg:h-8 xl:w-9 xl:h-9" />,
      link: "/projects",
      color: "from-sky-500 to-blue-500",
    },
  ];

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
        ease: "easeOut"
      }
    }
  };

  const itemVariants = {
    hidden: {
      opacity: 0,
      y: 50,
      scale: 0.95
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: [0.25, 0.46, 0.45, 0.94]
      }
    }
  };

  const titleVariants = {
    hidden: {
      opacity: 0,
      y: 20
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  const subtitleVariants = {
    hidden: {
      opacity: 0,
      y: 20
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        delay: 0.2,
        ease: "easeOut"
      }
    }
  };

  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: isLoading ? 0 : 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true, amount: 0.2 }}
      className="w-full mt-12 sm:mt-16 md:mt-20 lg:mt-24 xl:mt-28 py-6 sm:py-8 md:py-10 lg:py-12 xl:py-16"
    >
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-16 3xl:px-24 4xl:px-32">
        <div className="text-center mb-5 sm:mb-6 md:mb-8 lg:mb-10 xl:mb-12">
          <motion.h2
            variants={titleVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold mb-2 sm:mb-3 md:mb-4 font-poppins"
          >
            <AnimatedName text="My Web Development Services" />
          </motion.h2>
          <motion.p
            variants={subtitleVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="text-gray-400 text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl max-w-3xl mx-auto px-4 leading-relaxed font-inter"
          >
            Comprehensive web solutions tailored to your needs, from concept to deployment
          </motion.p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 md:gap-5 lg:gap-6 xl:gap-7"
        >
          {services.map((item, index) => (
            <motion.div
              key={item.title}
              variants={itemVariants}
              whileHover={{
                scale: 1.02,
                y: -4,
                transition: {
                  duration: 0.3,
                  ease: "easeOut"
                }
              }}
              whileTap={{ scale: 0.98 }}
              className="group bg-gray-800/90 backdrop-blur-sm p-3 sm:p-4 md:p-5 lg:p-6 rounded-xl sm:rounded-2xl hover:bg-gray-800 transition-all duration-500 cursor-pointer h-full relative overflow-hidden border border-gray-700/50 hover:border-pink-400/40 shadow-lg hover:shadow-pink-500/10"
            >
              <motion.div
                className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
                initial={false}
              />

              <motion.div
                className="absolute inset-0 rounded-xl sm:rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  boxShadow: "inset 0 0 20px rgba(236, 72, 153, 0.2)"
                }}
              />

              <Link to={item.link} className="block h-full relative z-10">
                <motion.div
                  className="mb-2 sm:mb-3 md:mb-4 inline-block p-1.5 sm:p-2 md:p-2.5 rounded-xl bg-gray-700/50 group-hover:bg-gray-700 transition-all duration-500"
                  whileHover={{ rotate: [0, -5, 5, 0] }}
                  transition={{ duration: 0.4 }}
                >
                  <motion.div
                    className="text-pink-400 group-hover:scale-110 group-hover:text-pink-300 transition-all duration-500"
                    whileHover={{ scale: 1.1 }}
                  >
                    {item.icon}
                  </motion.div>
                </motion.div>

                <motion.h3
                  className="text-sm sm:text-base md:text-lg lg:text-xl font-semibold mb-1.5 sm:mb-2 text-pink-400 group-hover:text-pink-300 transition-colors duration-300 break-words font-poppins"
                >
                  {item.title}
                </motion.h3>

                <motion.p
                  className="text-xs sm:text-sm md:text-base text-gray-400 group-hover:text-gray-300 leading-relaxed transition-colors duration-300 break-words font-inter"
                >
                  {item.description}
                </motion.p>

                <motion.div
                  className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-pink-400 to-purple-400"
                  initial={{ width: "0%" }}
                  whileHover={{ width: "100%" }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                />
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
};

export default ServicesSection;