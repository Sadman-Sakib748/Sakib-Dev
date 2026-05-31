// ProjectModal.js - সম্পূর্ণ আপডেটেড ভার্সন
import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, Users, Code2, Sparkles, Rocket, Layers, Briefcase, ChevronDown, Filter, X, ExternalLink, Github } from "lucide-react";

const ProjectModal = ({ project, onClose, isOpen }) => {
    useEffect(() => {
        const handleEscKey = (e) => {
            if (e.key === 'Escape' && isOpen) {
                onClose();
            }
        };
        
        if (isOpen) {
            document.body.style.overflow = 'hidden';
            window.addEventListener('keydown', handleEscKey);
        }
        
        return () => {
            document.body.style.overflow = 'unset';
            window.removeEventListener('keydown', handleEscKey);
        };
    }, [onClose, isOpen]);

    if (!project) return null;

    const isValidLiveLink = () => {
        const liveLink = project.links?.live;
        return liveLink && liveLink !== "#" && liveLink !== "" && liveLink !== null;
    };

    const isValidGithubLink = () => {
        const githubLink = project.links?.github;
        return githubLink && githubLink !== "#" && githubLink !== "" && githubLink !== null;
    };

    const handleLiveClick = async () => {
        try {
            let liveUrl = project.links?.live;
            
            if (isValidLiveLink()) {
                // Ensure URL has proper protocol
                if (!liveUrl.startsWith('http://') && !liveUrl.startsWith('https://')) {
                    liveUrl = 'https://' + liveUrl;
                }
                
                console.log("Opening live URL:", liveUrl);
                
                // Method 1: Using window.open with different parameters
                const newWindow = window.open(liveUrl, '_blank', 'noopener,noreferrer');
                
                // Check if popup was blocked
                if (!newWindow || newWindow.closed || typeof newWindow.closed === 'undefined') {
                    console.warn("Popup was blocked. Trying alternative method...");
                    
                    // Method 2: Create and click anchor element
                    const anchor = document.createElement('a');
                    anchor.href = liveUrl;
                    anchor.target = '_blank';
                    anchor.rel = 'noopener noreferrer';
                    document.body.appendChild(anchor);
                    anchor.click();
                    document.body.removeChild(anchor);
                    
                    // Method 3: If still not working, show instruction
                    setTimeout(() => {
                        alert(`Please allow popups for this site or manually open:\n${liveUrl}`);
                    }, 100);
                }
            } else {
                alert("Live demo link is not available for this project");
            }
        } catch (error) {
            console.error("Error opening live link:", error);
            alert("Unable to open live demo link. Please check your popup blocker settings.");
        }
    };

    const handleGithubClick = async () => {
        try {
            let githubUrl = project.links?.github;
            
            if (isValidGithubLink()) {
                if (!githubUrl.startsWith('http://') && !githubUrl.startsWith('https://')) {
                    githubUrl = 'https://' + githubUrl;
                }
                
                console.log("Opening GitHub URL:", githubUrl);
                
                const newWindow = window.open(githubUrl, '_blank', 'noopener,noreferrer');
                
                if (!newWindow || newWindow.closed || typeof newWindow.closed === 'undefined') {
                    const anchor = document.createElement('a');
                    anchor.href = githubUrl;
                    anchor.target = '_blank';
                    anchor.rel = 'noopener noreferrer';
                    document.body.appendChild(anchor);
                    anchor.click();
                    document.body.removeChild(anchor);
                }
            } else {
                alert("GitHub link is not available for this project");
            }
        } catch (error) {
            console.error("Error opening GitHub link:", error);
            alert("Unable to open GitHub link");
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4 overflow-y-auto"
        >
            <motion.div
                initial={{ scale: 0.9, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.9, opacity: 0, y: 20 }}
                transition={{ type: "spring", damping: 25, stiffness: 300 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-gray-800 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto relative shadow-2xl"
            >
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 z-10 p-2 bg-gray-900/80 rounded-full hover:bg-gray-700 transition-colors"
                >
                    <X className="w-5 h-5" />
                </button>

                {project.image && (
                    <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-64 object-cover rounded-t-2xl"
                        onError={(e) => {
                            e.target.src = 'https://via.placeholder.com/800x400?text=Project+Image';
                        }}
                    />
                )}

                <div className="p-6">
                    <h2 className="text-2xl font-bold text-pink-400 mb-2">{project.title}</h2>
                    <div className="flex flex-wrap gap-2 mb-4">
                        <span className="px-2 py-1 bg-pink-500/20 rounded-full text-xs text-pink-400">{project.category}</span>
                        <span className="px-2 py-1 bg-green-500/20 rounded-full text-xs text-green-400">{project.status || "Completed"}</span>
                    </div>

                    <p className="text-gray-300 mb-4 leading-relaxed">{project.description}</p>

                    {project.technologies && project.technologies.length > 0 && (
                        <div className="mb-4">
                            <h3 className="font-semibold text-white mb-2">Technologies</h3>
                            <div className="flex flex-wrap gap-2">
                                {project.technologies.map((tech, i) => (
                                    <span key={i} className="px-2 py-1 bg-gray-700 rounded-lg text-xs text-gray-300">
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}

                    {project.features && project.features.length > 0 && (
                        <div className="mb-4">
                            <h3 className="font-semibold text-white mb-2">Key Features</h3>
                            <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                                {project.features.map((feature, i) => (
                                    <li key={i} className="flex items-start gap-2 text-sm text-gray-300">
                                        <Sparkles className="w-4 h-4 text-pink-400 mt-0.5 flex-shrink-0" />
                                        <span>{feature}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}

                    <div className="flex gap-3 mt-6">
                        {isValidLiveLink() ? (
                            <button
                                onClick={handleLiveClick}
                                className="flex-1 bg-gradient-to-r from-pink-500 to-purple-600 text-white py-2 rounded-lg font-semibold hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
                            >
                                <ExternalLink className="w-4 h-4" />
                                Live Demo
                            </button>
                        ) : (
                            <button
                                disabled
                                className="flex-1 bg-gray-700 text-gray-500 py-2 rounded-lg font-semibold cursor-not-allowed flex items-center justify-center gap-2"
                            >
                                <ExternalLink className="w-4 h-4" />
                                No Live Demo
                            </button>
                        )}
                        
                        {isValidGithubLink() ? (
                            <button
                                onClick={handleGithubClick}
                                className="flex-1 bg-gray-700 text-white py-2 rounded-lg font-semibold hover:bg-gray-600 transition-colors flex items-center justify-center gap-2"
                            >
                                <Github className="w-4 h-4" />
                                GitHub
                            </button>
                        ) : (
                            <button
                                disabled
                                className="flex-1 bg-gray-700 text-gray-500 py-2 rounded-lg font-semibold cursor-not-allowed flex items-center justify-center gap-2"
                            >
                                <Github className="w-4 h-4" />
                                No GitHub
                            </button>
                        )}
                    </div>
                    
                    {/* Popup Blocker Warning */}
                    <div className="mt-4 text-xs text-center text-gray-500">
                        <p>If link doesn't open, please check your popup blocker settings.</p>
                    </div>
                </div>
            </motion.div>
        </motion.div>
    );
};

export default ProjectModal;