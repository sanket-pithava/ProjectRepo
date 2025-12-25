import { ExternalLink, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { allProjects } from '../data/projectsData';

const Projects = () => {
    // Show only first 4 projects on the main page
    const featuredProjects = allProjects.slice(0, 4);

    return (
        <section id="projects" className="py-16 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Title */}
                <div className="text-center mb-12">
                    <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
                        Featured Projects
                    </h2>
                    <div className="w-24 h-1 bg-primary-600 mx-auto rounded-full"></div>
                </div>

                {/* Projects Grid */}
                <div className="grid md:grid-cols-2 gap-6 mb-8">
                    {featuredProjects.map((project) => (
                        <div
                            key={project.id}
                            className={`bg-white rounded-xl overflow-hidden shadow-soft hover:shadow-card transition-all border-t-4 ${project.borderColor}`}
                        >
                            <div className="p-6">
                                {/* Category */}
                                <p className="text-xs font-bold text-gray-500 tracking-wider mb-2">
                                    {project.category}
                                </p>

                                {/* Project Name */}
                                <h3 className="text-2xl font-bold text-gray-900 mb-3">{project.name}</h3>

                                {/* Description */}
                                <p className="text-gray-600 leading-relaxed mb-4">{project.description}</p>

                                {/* Tech Stack */}
                                <div className="flex flex-wrap gap-2 mb-4">
                                    {project.techStack.map((tech, idx) => (
                                        <span
                                            key={idx}
                                            className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm font-medium"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>

                                {/* View Details Button */}
                                <a
                                    href={project.link || '#'}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={`inline-flex items-center gap-2 font-semibold transition-colors ${project.link
                                            ? 'text-primary-600 hover:text-primary-700'
                                            : 'text-gray-400 cursor-not-allowed'
                                        }`}
                                >
                                    View Details
                                    <ExternalLink size={16} />
                                </a>
                            </div>
                        </div>
                    ))}
                </div>

                {/* View More Projects Button */}
                <div className="text-center">
                    <Link
                        to="/projects"
                        className="inline-flex items-center gap-2 bg-primary-600 text-white px-8 py-3 rounded-lg hover:bg-primary-700 transition-all shadow-lg hover:shadow-xl font-semibold"
                    >
                        View More Projects
                        <ArrowRight size={20} />
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default Projects;
