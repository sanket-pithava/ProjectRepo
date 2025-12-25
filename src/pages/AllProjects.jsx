import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { allProjects } from '../data/projectsData';
import Header from '../components/Header';
import Footer from '../components/Footer';

const AllProjects = () => {
    return (
        <div className="min-h-screen bg-gray-50">
            <Header />

            <div className="pt-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                    {/* Back Button */}
                    <Link
                        to="/"
                        className="inline-flex items-center gap-2 text-primary-600 hover:text-primary-700 font-semibold mb-8 transition-colors"
                    >
                        <ArrowLeft size={20} />
                        Back to Home
                    </Link>

                    {/* Page Title */}
                    <div className="text-center mb-12">
                        <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
                            All Projects
                        </h1>
                        <div className="w-24 h-1 bg-primary-600 mx-auto rounded-full mb-4"></div>
                        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                            Explore my complete portfolio of projects showcasing expertise in .NET development,
                            web applications, and enterprise solutions.
                        </p>
                    </div>

                    {/* Projects Grid */}
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {allProjects.map((project) => (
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
                                    <h3 className="text-xl font-bold text-gray-900 mb-3">{project.name}</h3>

                                    {/* Description */}
                                    <p className="text-gray-600 leading-relaxed mb-4 text-sm">
                                        {project.description}
                                    </p>

                                    {/* Tech Stack */}
                                    <div className="flex flex-wrap gap-2">
                                        {project.techStack.map((tech, idx) => (
                                            <span
                                                key={idx}
                                                className="bg-blue-50 text-blue-700 px-2.5 py-1 rounded-full text-xs font-medium"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <Footer />
        </div>
    );
};

export default AllProjects;
