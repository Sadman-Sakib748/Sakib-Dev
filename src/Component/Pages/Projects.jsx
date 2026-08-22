import React, { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, Users, Code2, Sparkles, Rocket, Layers, Briefcase, ChevronDown, Filter, X } from "lucide-react";
import AnimatedName from "../AnimatedName";
import ProjectModal from "./Modal/ProjectModal";
import LoadingScreen from "../LoadingScreen";

const Projects = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [visibleCount, setVisibleCount] = useState(6);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [projectsData, setProjectsData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const modalRef = useRef(null);

  // Fallback data in case JSON fetch fails
  const FALLBACK_PROJECTS = [
    {
      title: "E-Commerce Platform",
      description: "A full-featured e-commerce platform with payment integration and admin dashboard.",
      category: "Web Development",
      image: "https://images.unsplash.com/photo-1557821552-17105176677c?w=400&h=200&fit=crop",
      technologies: ["React", "Node.js", "MongoDB", "Stripe"],
      links: {
        live: "https://example.com",
        github: "https://github.com/example"
      }
    },
    {
      title: "Task Management App",
      description: "Collaborative task management system with real-time updates.",
      category: "Web App",
      image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=400&h=200&fit=crop",
      technologies: ["Vue.js", "Firebase", "Tailwind CSS"],
      links: {
        live: "#",
        github: "https://github.com/example"
      }
    },
    {
      title: "Mobile Chat Application",
      description: "Real-time messaging app with voice and video call features.",
      category: "Mobile App",
      image: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=400&h=200&fit=crop",
      technologies: ["React Native", "Socket.io", "Node.js"],
      links: {
        live: "https://example.com",
        github: "https://github.com/example"
      }
    }
  ];

  // Header icons animation
  const headerIcons = [<Code2 />, <Sparkles />, <Rocket />, <Layers />, <Briefcase />];
  const [currentIconIndex, setCurrentIconIndex] = useState(0);

  // Fetch projects data
  useEffect(() => {
    const fetchProjects = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // Try multiple paths
        let response = await fetch('/projectsData.json');
        
        // If not found, try with ./ prefix
        if (!response.ok) {
          console.warn('Trying alternative path: ./projectsData.json');
          response = await fetch('./projectsData.json');
        }
        
        // If still not found, try with public prefix
        if (!response.ok) {
          console.warn('Trying alternative path: public/projectsData.json');
          response = await fetch('/public/projectsData.json');
        }

        if (!response.ok) {
          throw new Error(`Failed to fetch projects data (Status: ${response.status})`);
        }

        const data = await response.json();
        console.log("✅ Projects data fetched successfully:", data);
        
        // Handle different data structures
        let projects = [];
        if (data.projectsData && Array.isArray(data.projectsData)) {
          projects = data.projectsData;
        } else if (Array.isArray(data)) {
          projects = data;
        } else if (data.projects && Array.isArray(data.projects)) {
          projects = data.projects;
        } else {
          throw new Error("Invalid data format: Expected array of projects");
        }
        
        if (projects.length === 0) {
          console.warn("No projects found in JSON, using fallback data");
          projects = FALLBACK_PROJECTS;
        }
        
        setProjectsData(projects);
        
      } catch (err) {
        console.error("❌ Error fetching projects:", err);
        setError(err.message);
        // Use fallback data when fetch fails
        console.log("Using fallback projects data");
        setProjectsData(FALLBACK_PROJECTS);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  // Header animation interval
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIconIndex((prev) => (prev + 1) % headerIcons.length);
    }, 2000);
    return () => clearInterval(interval);
  }, [headerIcons.length]);

  // Body scroll cleanup
  useEffect(() => {
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, []);

  // Callbacks
  const openModal = useCallback((project) => {
    if (project && !isModalOpen) {
      setSelectedProject(project);
      setIsModalOpen(true);
      document.body.style.overflow = 'hidden';
    }
  }, [isModalOpen]);

  const closeModal = useCallback(() => {
    setIsModalOpen(false);
    setTimeout(() => {
      setSelectedProject(null);
    }, 300);
    document.body.style.overflow = 'auto';
  }, []);

  // Check if live link is valid
  const isValidLiveLink = useCallback((liveUrl) => {
    return liveUrl && liveUrl !== "#" && liveUrl !== "" && liveUrl !== null;
  }, []);

  // Handle live link click
  const handleLiveClick = useCallback(async (e, liveUrl) => {
    e.stopPropagation();
    e.preventDefault();

    if (isValidLiveLink(liveUrl)) {
      let url = liveUrl;
      if (!url.startsWith('http://') && !url.startsWith('https://')) {
        url = 'https://' + url;
      }

      console.log("Opening live URL from card:", url);

      try {
        // Method 1: Direct window.open
        let newWindow = window.open(url, '_blank', 'noopener,noreferrer');
        
        // If blocked, try alternative method
        if (!newWindow || newWindow.closed || typeof newWindow.closed === 'undefined') {
          console.warn("Popup blocked, trying anchor method");
          const anchor = document.createElement('a');
          anchor.href = url;
          anchor.target = '_blank';
          anchor.rel = 'noopener noreferrer';
          document.body.appendChild(anchor);
          anchor.click();
          document.body.removeChild(anchor);
        }
      } catch (error) {
        console.error("Error opening link:", error);
        // Last resort: copy to clipboard
        if (window.confirm(`Unable to open link automatically. Do you want to copy the URL?\n\n${url}`)) {
          await navigator.clipboard.writeText(url);
          alert("✅ URL copied to clipboard!");
        }
      }
    } else {
      alert("⚠️ Live demo link is not available for this project");
    }
  }, [isValidLiveLink]);

  // Handle See More
  const handleSeeMore = () => {
    if (hasMoreProjects) {
      setVisibleCount(prev => Math.min(prev + 6, filteredProjects.length));
    }
  };

  const handleShowLess = () => {
    setVisibleCount(6);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    setVisibleCount(6);
    setIsFilterOpen(false);
  };

  // Computed values
  let categories = ["All"];
  let filteredProjects = [];
  let hasMoreProjects = false;
  let displayedProjects = [];

  if (!loading && projectsData.length > 0) {
    categories = ["All", ...new Set(projectsData.map((project) => project.category))];
    filteredProjects = projectsData.filter((project) => {
      return selectedCategory === "All" || project.category === selectedCategory;
    });
    displayedProjects = filteredProjects.slice(0, visibleCount);
    hasMoreProjects = visibleCount < filteredProjects.length;
  }

  // Loading State
  if (loading) {
    return <LoadingScreen />;
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white w-full font-inter pt-16 md:pt-20 pb-16">
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-16">
        {/* Error Message (if any) */}
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 p-4 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-sm text-center"
          >
            ⚠️ {error} - Showing sample projects instead
          </motion.div>
        )}

        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-8 md:mb-12"
        >
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="inline-flex items-center justify-center w-6 h-6 sm:w-12 sm:h-12 bg-gradient-to-br from-pink-500/20 to-purple-500/20 rounded-2xl mb-6"
          >
            <motion.div
              key={currentIconIndex}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              transition={{ duration: 0.3 }}
              className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 text-pink-400"
            >
              {headerIcons[currentIconIndex]}
            </motion.div>
          </motion.div>
          <AnimatedName text="My Projects" />
          <p className="text-sm sm:text-base text-gray-400 max-w-2xl mx-auto font-inter mt-2">
            A showcase of my work spanning mobile apps, web applications, and innovative solutions across various domains.
          </p>
        </motion.div>

        {/* Filter Bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
            <button
              onClick={() => setIsFilterOpen(!isFilterOpen)}
              className="sm:hidden w-full flex items-center justify-center gap-2 px-4 py-2 bg-gray-800 rounded-lg border border-gray-700"
            >
              <Filter className="w-4 h-4" />
              <span>Filter Categories</span>
              <ChevronDown className={`w-4 h-4 transition-transform ${isFilterOpen ? 'rotate-180' : ''}`} />
            </button>

            <div className="hidden sm:flex flex-wrap justify-center gap-2 w-full">
              {categories.map((cat, i) => (
                <motion.button
                  key={cat}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.05 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleCategoryChange(cat)}
                  className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300 whitespace-nowrap ${
                    selectedCategory === cat
                      ? "bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow-lg shadow-pink-500/30"
                      : "bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-white"
                  }`}
                >
                  {cat}
                </motion.button>
              ))}
            </div>
          </div>

          <div className="sm:hidden">
            <AnimatePresence>
              {isFilterOpen && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                  className="mt-3 overflow-hidden"
                >
                  <div className="flex flex-wrap gap-2">
                    {categories.map((cat) => (
                      <button
                        key={cat}
                        onClick={() => handleCategoryChange(cat)}
                        className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                          selectedCategory === cat
                            ? "bg-gradient-to-r from-pink-500 to-purple-600 text-white"
                            : "bg-gray-800 text-gray-400"
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Projects Grid */}
        {displayedProjects.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayedProjects.map((project, idx) => (
              <motion.div
                key={project.title + idx}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05, duration: 0.3 }}
                whileHover={{ y: -8 }}
                className="group relative h-full"
              >
                <div
                  className="relative bg-gray-800/90 backdrop-blur-sm rounded-xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 h-full flex flex-col border border-gray-700/50 hover:border-pink-500/30 cursor-pointer"
                  onClick={() => openModal(project)}
                >
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-pink-500 via-purple-500 to-blue-500 group-hover:w-1.5 transition-all duration-300 z-20"></div>

                  <div className="relative pt-4 px-4 flex-shrink-0">
                    <div className="relative w-full h-40 rounded-lg overflow-hidden shadow-lg">
                      <img
                        src={project.image || "https://via.placeholder.com/400x200?text=Project+Image"}
                        alt={project.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        loading="lazy"
                        onError={(e) => {
                          e.target.src = 'https://via.placeholder.com/400x200?text=Image+Not+Found';
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300"></div>
                    </div>
                  </div>

                  <div className="p-4 flex flex-col flex-grow">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="text-lg font-bold text-white group-hover:text-pink-400 transition-colors line-clamp-1">
                        {project.title}
                      </h3>
                      <div className="px-2 py-0.5 bg-gradient-to-r from-pink-500/20 to-purple-600/20 rounded-lg border border-pink-500/30 flex-shrink-0 ml-2">
                        <span className="text-xs font-bold text-pink-400">{project.category}</span>
                      </div>
                    </div>

                    <p className="text-gray-400 mb-3 line-clamp-2 text-sm">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-1 mb-3">
                      {project.technologies?.slice(0, 3).map((tech, i) => (
                        <span key={i} className="px-2 py-0.5 rounded text-xs bg-gray-700 text-gray-300">
                          {tech}
                        </span>
                      ))}
                      {project.technologies?.length > 3 && (
                        <span className="px-2 py-0.5 rounded text-xs bg-pink-500/20 text-pink-400">
                          +{project.technologies.length - 3}
                        </span>
                      )}
                    </div>

                    <div className="flex gap-2 mt-auto pt-2">
                      {isValidLiveLink(project.links?.live) ? (
                        <button
                          onClick={(e) => handleLiveClick(e, project.links.live)}
                          className="flex-1 bg-gradient-to-r from-pink-500 to-purple-600 text-white py-1.5 rounded-lg text-sm font-semibold hover:opacity-90 transition-opacity"
                        >
                          Live Demo
                        </button>
                      ) : (
                        <button
                          disabled
                          className="flex-1 bg-gray-700 text-gray-500 py-1.5 rounded-lg text-sm font-semibold cursor-not-allowed"
                        >
                          No Live Demo
                        </button>
                      )}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          openModal(project);
                        }}
                        className="flex-1 bg-gray-700 text-white py-1.5 rounded-lg text-sm font-semibold hover:bg-gray-600 transition-colors"
                      >
                        Details
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <Code2 className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-400 mb-2">No projects found</h3>
            <p className="text-gray-500">Try adjusting your filter criteria</p>
          </div>
        )}

        {/* Load More / Show Less Button */}
        {filteredProjects.length > 6 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex justify-center gap-3 mt-8"
          >
            {hasMoreProjects && (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleSeeMore}
                className="px-8 py-3 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full font-semibold shadow-lg shadow-pink-500/30"
              >
                Load More Projects ({filteredProjects.length - visibleCount} left)
              </motion.button>
            )}
            {visibleCount > 6 && (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleShowLess}
                className="px-8 py-3 bg-gray-700 rounded-full font-semibold hover:bg-gray-600"
              >
                Show Less
              </motion.button>
            )}
          </motion.div>
        )}

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-16 p-8 bg-gradient-to-r from-gray-800/50 to-gray-800/30 rounded-2xl border border-gray-700/40"
        >
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">
            Ready to Build Something <span className="bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">Amazing?</span>
          </h2>
          <p className="text-gray-400 mb-6 max-w-2xl mx-auto">
            I'm always open to discussing new opportunities and exciting projects.
          </p>
          <button 
            onClick={() => window.location.href = '/contact'}
            className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white px-8 py-3 rounded-lg font-semibold transition-all transform hover:scale-105 shadow-lg shadow-pink-500/30"
          >
            Get In Touch
          </button>
        </motion.div>
      </div>

      {/* Project Modal */}
      <AnimatePresence mode="wait">
        {isModalOpen && selectedProject && (
          <ProjectModal
            key={selectedProject.title}
            project={selectedProject}
            onClose={closeModal}
            isOpen={isModalOpen}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default Projects;