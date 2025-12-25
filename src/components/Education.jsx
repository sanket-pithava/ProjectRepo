import { GraduationCap, Award } from 'lucide-react';

const Education = () => {
    return (
        <section className="py-16 bg-white">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Title */}
                <div className="text-center mb-12">
                    <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">Education</h2>
                    <div className="w-24 h-1 bg-primary-600 mx-auto rounded-full"></div>
                </div>

                {/* Education Card */}
                <div className="bg-gray-50 rounded-xl p-8 border border-gray-100 shadow-soft">
                    <div className="flex items-start gap-6">
                        {/* Icon */}
                        <div className="bg-primary-100 p-4 rounded-xl flex-shrink-0">
                            <GraduationCap className="text-primary-600" size={32} />
                        </div>

                        {/* Content */}
                        <div className="flex-1">
                            <h3 className="text-2xl font-bold text-gray-900 mb-2">
                                Bachelor of Science in Information Technology
                            </h3>
                            <p className="text-lg text-gray-600 mb-3">Veer Narmad South Gujarat University</p>
                            <div className="flex items-center gap-2 text-gray-700">
                                <Award size={18} className="text-yellow-500" />
                                <span className="font-semibold">CGPA: 7.5</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Education;
