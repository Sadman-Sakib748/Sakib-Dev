import React from "react";
import { motion } from "framer-motion";
import {
  GraduationCap,
  Calendar,
  MapPin,
  Award,
  BookOpen,
  School,
  Trophy,
  Users,
  Lightbulb,
  Target,
  Star,
  CheckCircle
} from "lucide-react";
import AnimatedName from "../AnimatedName";

export const educationData = [
  {
    degree: "Diploma in Agriculture",
    institution: "Afazuddin Krishi Institude",
    location: "Dhaka, Bangladesh",
    period: "2020 - 2024 ",
    description:
      "Completed a diploma program with focus on agricultural science, crop management, and modern farming techniques.",
    achievements: ["Practical Training", "Project Work on Sustainable Farming"],
    courses: [
      "Crop Production",
      "Soil Science",
      "Irrigation & Water Management",
      "Agricultural Economics",
    ],
  },
  {
    degree: "Secondary School Certificate (SSC)",
    institution: "Sristy College of Tangail",
    location: "Dhaka, Bangladesh",
    period: "2019 - 2020",
    description:
      "Completed SSC in Science group with emphasis on mathematics, physics, and chemistry.",
    achievements: ["Board Scholarship", "Good Result in Science Group"],
    courses: ["Mathematics", "Physics", "Chemistry", "Biology"],
  },
];

const fadeUp = (delay = 0, y = 40) => ({
  hidden: { opacity: 0, y },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, delay, ease: "easeOut" } },
});

const scaleIn = (delay = 0) => ({
  hidden: { opacity: 0, scale: 0.85 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.5, delay } },
});

const Education = () => {
  return (
    <div className="min-h-screen bg-gray-900 text-white w-full font-inter pt-16 md:pt-20 pb-16">
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-16 3xl:px-24 4xl:px-32">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 md:mb-16"
        >
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-pink-500/20 to-purple-500/20 rounded-2xl mb-4"
          >
            <GraduationCap className="w-8 h-8 sm:w-10 sm:h-10 text-pink-400" />
          </motion.div>
          <AnimatedName text="Experience" />

          <p className="text-sm sm:text-base text-gray-400 max-w-2xl mx-auto font-inter">
            My academic journey and continuous learning path in technology and computer science.
          </p>
        </motion.div>

        {/* Education Timeline */}
        <section aria-label="Academic Background" className="mb-16 sm:mb-20">
          <motion.h2
            variants={fadeUp(0.1)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="text-2xl sm:text-3xl md:text-4xl font-bold mb-8 sm:mb-10 md:mb-12 text-center font-poppins"
          >
            Academic Background
          </motion.h2>

          <div className="relative">
            {/* Vertical Timeline Line */}
            <div className="absolute left-6 sm:left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-pink-400 via-pink-500/60 to-purple-500" />

            {educationData.map((edu, index) => (
              <motion.article
                key={edu.degree + index}
                variants={fadeUp(index * 0.15, 60)}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                className="relative mb-8 sm:mb-10 md:mb-12 ml-12 sm:ml-16"
              >
                {/* Timeline Dot */}
                <motion.span
                  whileHover={{ scale: 1.2 }}
                  className="absolute -left-8 sm:-left-10 top-5 sm:top-6 w-3 h-3 sm:w-4 sm:h-4 bg-pink-400 rounded-full border-4 border-gray-900 shadow-[0_0_0_4px_rgba(236,72,153,0.25)]"
                  aria-hidden="true"
                />

                <motion.div
                  whileHover={{ scale: 1.02, y: -5 }}
                  className="group bg-gray-800/90 backdrop-blur rounded-xl sm:rounded-2xl p-4 sm:p-6 md:p-8 border border-gray-700/40 hover:border-pink-400/40 transition-all duration-300 shadow-lg hover:shadow-pink-500/10"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3 sm:gap-4 mb-3 sm:mb-4">
                    <div className="flex-1">
                      <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-pink-400 mb-2 leading-snug font-poppins">
                        {edu.degree}
                      </h3>

                      <div className="flex flex-wrap items-center gap-x-4 sm:gap-x-6 gap-y-2 text-gray-400 mb-2 text-xs sm:text-sm md:text-base">
                        <span className="flex items-center gap-1">
                          <School className="w-3 h-3 sm:w-4 sm:h-4" /> {edu.institution}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3 h-3 sm:w-4 sm:h-4" /> {edu.location}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-x-4 sm:gap-x-6 gap-y-2 text-gray-400 text-xs sm:text-sm md:text-base">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3 sm:w-4 sm:h-4" /> {edu.period}
                        </span>
                      </div>
                    </div>
                  </div>

                  <p className="text-gray-300 mb-4 sm:mb-6 leading-relaxed text-xs sm:text-sm md:text-base font-inter">
                    {edu.description}
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                    {/* Achievements */}
                    <div>
                      <h4 className="font-semibold text-pink-400 mb-2 sm:mb-3 flex items-center text-xs sm:text-sm md:text-base tracking-wide font-poppins">
                        <Star className="w-3 h-3 sm:w-4 sm:h-4 mr-2" /> Achievements
                      </h4>
                      <ul className="space-y-1.5 sm:space-y-2">
                        {edu.achievements.map((achievement, i) => (
                          <motion.li
                            key={achievement + i}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.08 }}
                            viewport={{ once: true }}
                            className="text-gray-400 flex items-start gap-2 text-xs sm:text-sm md:text-base font-inter"
                          >
                            <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4 text-green-400 mt-0.5 flex-shrink-0" />
                            <span>{achievement}</span>
                          </motion.li>
                        ))}
                      </ul>
                    </div>

                    {/* Courses */}
                    <div>
                      <h4 className="font-semibold text-pink-400 mb-2 sm:mb-3 flex items-center text-xs sm:text-sm md:text-base tracking-wide font-poppins">
                        <Lightbulb className="w-3 h-3 sm:w-4 sm:h-4 mr-2" /> Key Courses
                      </h4>
                      <div className="flex flex-wrap gap-1.5 sm:gap-2">
                        {edu.courses.map((course, i) => (
                          <motion.span
                            key={course + i}
                            variants={scaleIn(i * 0.05)}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            whileHover={{ scale: 1.08 }}
                            className="bg-gray-700/70 px-2 py-0.5 sm:px-3 sm:py-1 rounded-full text-xs sm:text-sm text-gray-300 border border-gray-600/50 hover:border-pink-400/40 transition-colors font-inter"
                          >
                            {course}
                          </motion.span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              </motion.article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Education;