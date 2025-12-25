import { ArrowRight, FileText, Briefcase } from 'lucide-react';

const Hero = () => {
    return (
        <section id="about" className="pt-24 pb-16 bg-gradient-to-br from-blue-50 via-white to-purple-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Left Content */}
                    <div className="space-y-6">
                        {/* Badge */}
                        <div className="inline-block">
                            <span className="bg-blue-100 text-primary-700 px-4 py-2 rounded-full text-sm font-medium">
                                Available for Freelance & Full-time Roles
                            </span>
                        </div>

                        {/* Heading */}
                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
                            Hi, I'm <span className="text-primary-600">Sanket Pithava</span>
                        </h1>

                        {/* Subtitle */}
                        <p className="text-lg sm:text-xl text-gray-700 font-medium">
                            .NET Developer | ASP.NET Core | C# | MVC | Blazor | SQL Server | Azure
                        </p>

                        {/* Description */}
                        <p className="text-gray-600 leading-relaxed">
                            Building scalable, secure and modern enterprise applications with clean
                            architecture. I transform complex requirements into robust, high-performance
                            software solutions.
                        </p>

                        {/* CTA Buttons */}
                        <div className="flex flex-wrap gap-4 pt-4">
                            <a
                                href="#contact"
                                className="flex items-center gap-2 bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700 transition-all shadow-lg hover:shadow-xl font-medium"
                            >
                                Hire Me
                                <ArrowRight size={18} />
                            </a>
                            <a
                                href="/resume.pdf"
                                download="Sanket_Pithava_Resume.pdf"
                                className="flex items-center gap-2 bg-white text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-50 transition-all border border-gray-300 font-medium"
                            >
                                <FileText size={18} />
                                View Resume
                            </a>
                        </div>
                    </div>

                    {/* Right Content - Profile Image */}
                    <div className="relative flex justify-center lg:justify-end">
                        <div className="relative">
                            {/* Profile Image */}
                            <div className="w-64 h-64 sm:w-80 sm:h-80 rounded-full overflow-hidden border-8 border-white shadow-2xl">
                                <img
                                    src="/SANKET.jpg"
                                    alt="Sanket Pithava"
                                    className="w-full h-full object-cover"
                                />
                            </div>

                            {/* Floating Card */}
                            <div className="absolute -bottom-4 -right-4 bg-white rounded-2xl shadow-xl p-4 border border-gray-100">
                                <div className="flex items-center gap-3">
                                    <div className="bg-primary-100 p-3 rounded-xl">
                                        <Briefcase className="text-primary-600" size={24} />
                                    </div>
                                    <div>
                                        <p className="text-xs text-gray-500 uppercase font-medium">Experience</p>
                                        <p className="text-lg font-bold text-gray-900">4+ Years Working</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
