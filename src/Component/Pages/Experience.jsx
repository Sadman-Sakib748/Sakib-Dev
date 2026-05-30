import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Briefcase, Calendar, MapPin, Code, Users, Award, Star, CheckCircle } from "lucide-react";
import LoadingScreen from "../LoadingScreen";
import AnimatedName from "../AnimatedName";

const Experience = () => {
  const [experiences, setExperiences] = useState([]);
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const expRes = await fetch("/experiences.json");
        const skillsRes = await fetch("/skills.json");

        const expData = await expRes.json();
        const skillsData = await skillsRes.json();

        setExperiences(expData);
        setSkills(skillsData);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return <LoadingScreen />;
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white w-full font-inter pt-16 md:pt-20 pb-16">
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-16">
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
            <Briefcase className="w-8 h-8 sm:w-10 sm:h-10 text-pink-400" />
          </motion.div>
          
          {/* Fixed: সরাসরি AnimatedName কম্পোনেন্ট ব্যবহার করে h1 এর ক্লাসগুলো AnimatedName-এ দিয়ে দিন */}
          <AnimatedName text="Experience" />
          
          <p className="text-sm sm:text-base text-gray-400 max-w-2xl mx-auto font-inter">
            My professional journey and impact
          </p>
        </motion.div>

        {/* Experience Timeline */}
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mb-16"
        >
          <div className="relative">
            <div className="absolute left-6 sm:left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-pink-400 to-purple-500"></div>

            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.2 }}
                viewport={{ once: true }}
                className="relative mb-8 ml-12 sm:ml-16"
              >
                <motion.div
                  whileHover={{ scale: 1.3 }}
                  className="absolute -left-8 sm:-left-10 top-5 w-3 h-3 bg-pink-400 rounded-full border-4 border-gray-900"
                />

                <motion.div
                  whileHover={{ y: -3 }}
                  className="bg-gray-800/90 rounded-xl p-4 sm:p-6 border border-gray-700/40 hover:border-pink-400/40 transition-all"
                >
                  <div className="mb-4">
                    <h3 className="text-lg sm:text-xl font-bold text-pink-400 mb-1 font-poppins">
                      {exp.title}
                    </h3>
                    <div className="flex flex-wrap gap-3 text-gray-400 text-xs sm:text-sm">
                      <span className="flex items-center gap-1">
                        <Briefcase className="w-3 h-3" />
                        {exp.company}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {exp.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {exp.period}
                      </span>
                    </div>
                  </div>

                  <p className="text-gray-300 mb-4 text-sm">{exp.description}</p>

                  <div className="space-y-3">
                    <div>
                      <h4 className="font-semibold text-pink-400 mb-2 text-sm flex items-center">
                        <Code className="w-3 h-3 mr-2" />
                        Tech Stack
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {exp.technologies?.map((tech, i) => (
                          <span
                            key={i}
                            className="bg-gray-700/70 px-2 py-0.5 rounded-full text-xs text-gray-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="font-semibold text-pink-400 mb-2 text-sm flex items-center">
                        <Award className="w-3 h-3 mr-2" />
                        Key Achievements
                      </h4>
                      <ul className="space-y-1">
                        {exp.achievements?.slice(0, 2).map((achievement, i) => (
                          <li key={i} className="text-gray-400 text-xs flex items-start gap-2">
                            <CheckCircle className="w-3 h-3 text-green-400 mt-0.5 flex-shrink-0" />
                            {achievement}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Skills Section - Simplified */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-2xl sm:text-3xl font-bold mb-8 text-center font-poppins">
            Tech Skills
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {skills.map((skillGroup, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -3 }}
                className="bg-gray-800/90 p-4 rounded-xl border border-gray-700/40 hover:border-pink-400/40"
              >
                <h3 className="font-semibold text-pink-400 mb-2 text-base font-poppins">
                  {skillGroup.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {skillGroup.items?.slice(0, 6).map((skill, i) => (
                    <span
                      key={i}
                      className="bg-gray-700/70 px-2 py-0.5 rounded-full text-xs text-gray-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>
      </div>
    </div>
  );
};

export default Experience;