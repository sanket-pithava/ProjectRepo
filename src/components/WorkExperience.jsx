import { Briefcase, Calendar } from 'lucide-react';

const WorkExperience = () => {
    const experiences = [
        {
            role: '.NET Developer',
            company: 'Tatva Tech',
            duration: 'July 2021 – July 2025',
            responsibilities: [
                'Developed and maintained enterprise-level web applications using <strong>ASP.NET Core</strong>, <strong>MVC</strong>, and <strong>Blazor</strong>',
                'Designed and implemented <strong>RESTful APIs</strong> with secure authentication using <strong>JWT</strong> and <strong>RBAC</strong>',
                'Optimized database queries and stored procedures in <strong>SQL Server</strong> for improved performance',
                'Integrated third-party services and payment gateways like <strong>Stripe</strong> and <strong>PayPal</strong>',
                'Implemented real-time features using <strong>SignalR</strong> for live notifications and chat functionality',
                'Collaborated with cross-functional teams using <strong>Agile/Scrum</strong> methodologies',
                'Deployed applications to <strong>Azure</strong> cloud platform with CI/CD pipelines',
            ],
        },
    ];

    return (
        <section id="experience" className="py-16 bg-white">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Title */}
                <div className="text-center mb-12">
                    <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
                        Work Experience
                    </h2>
                    <div className="w-24 h-1 bg-primary-600 mx-auto rounded-full"></div>
                </div>

                {/* Timeline */}
                <div className="relative">
                    {/* Vertical Line */}
                    <div className="absolute left-0 md:left-8 top-0 bottom-0 w-0.5 bg-primary-200"></div>

                    {experiences.map((exp, index) => (
                        <div key={index} className="relative pl-8 md:pl-20 pb-12">
                            {/* Timeline Dot */}
                            <div className="absolute left-0 md:left-6 top-1 w-5 h-5 bg-primary-600 rounded-full border-4 border-white shadow-md"></div>

                            {/* Content Card */}
                            <div className="bg-gray-50 rounded-xl p-6 sm:p-8 border border-gray-100 shadow-soft">
                                <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                                    <div>
                                        <h3 className="text-2xl font-bold text-gray-900 mb-1">{exp.role}</h3>
                                        <p className="text-lg text-primary-600 font-semibold">{exp.company}</p>
                                    </div>
                                    <div className="flex items-center gap-2 text-gray-600 bg-white px-4 py-2 rounded-lg border border-gray-200">
                                        <Calendar size={16} />
                                        <span className="text-sm font-medium">{exp.duration}</span>
                                    </div>
                                </div>

                                <ul className="space-y-3">
                                    {exp.responsibilities.map((resp, idx) => (
                                        <li key={idx} className="flex gap-3 text-gray-700">
                                            <span className="text-primary-600 mt-1.5 flex-shrink-0">•</span>
                                            <span
                                                className="leading-relaxed"
                                                dangerouslySetInnerHTML={{ __html: resp }}
                                            />
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default WorkExperience;
