import { Code2, Layers, Database, Cloud, TestTube, Wrench } from 'lucide-react';

const TechnicalExpertise = () => {
    const skillCategories = [
        {
            icon: Code2,
            title: 'Languages',
            skills: ['C#', 'JavaScript', 'TypeScript', 'HTML5', 'CSS3', 'SQL'],
            color: 'blue',
        },
        {
            icon: Layers,
            title: 'Frameworks & Libs',
            skills: ['ASP.NET Core', 'Blazor', 'React', 'MVC', 'Entity Framework', 'LINQ'],
            color: 'purple',
        },
        {
            icon: Database,
            title: 'Databases',
            skills: ['SQL Server', 'MySQL', 'PostgreSQL', 'MongoDB', 'Redis'],
            color: 'green',
        },
        {
            icon: Cloud,
            title: 'Tools & Cloud',
            skills: ['Azure', 'Git', 'Docker', 'Visual Studio', 'VS Code', 'Postman'],
            color: 'orange',
        },
        {
            icon: TestTube,
            title: 'Testing',
            skills: ['xUnit', 'NUnit', 'Moq', 'Integration Testing', 'Unit Testing'],
            color: 'red',
        },
        {
            icon: Wrench,
            title: 'Utilities & Others',
            skills: ['RESTful APIs', 'JWT', 'SignalR', 'Swagger', 'AutoMapper', 'Dapper'],
            color: 'indigo',
        },
    ];

    const colorClasses = {
        blue: 'bg-blue-100 text-blue-700',
        purple: 'bg-purple-100 text-purple-700',
        green: 'bg-green-100 text-green-700',
        orange: 'bg-orange-100 text-orange-700',
        red: 'bg-red-100 text-red-700',
        indigo: 'bg-indigo-100 text-indigo-700',
    };

    const iconBgClasses = {
        blue: 'bg-blue-100 text-blue-600',
        purple: 'bg-purple-100 text-purple-600',
        green: 'bg-green-100 text-green-600',
        orange: 'bg-orange-100 text-orange-600',
        red: 'bg-red-100 text-red-600',
        indigo: 'bg-indigo-100 text-indigo-600',
    };

    return (
        <section id="skills" className="py-16 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Title */}
                <div className="text-center mb-12">
                    <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
                        Technical Expertise
                    </h2>
                    <div className="w-24 h-1 bg-primary-600 mx-auto rounded-full"></div>
                </div>

                {/* Skills Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {skillCategories.map((category, index) => {
                        const Icon = category.icon;
                        return (
                            <div
                                key={index}
                                className="bg-white rounded-xl p-6 shadow-soft hover:shadow-card transition-shadow border border-gray-100"
                            >
                                <div className="flex items-center gap-3 mb-4">
                                    <div className={`p-3 rounded-lg ${iconBgClasses[category.color]}`}>
                                        <Icon size={24} />
                                    </div>
                                    <h3 className="text-lg font-bold text-gray-900">{category.title}</h3>
                                </div>
                                <div className="flex flex-wrap gap-2">
                                    {category.skills.map((skill, idx) => (
                                        <span
                                            key={idx}
                                            className={`px-3 py-1.5 rounded-full text-sm font-medium ${colorClasses[category.color]
                                                }`}
                                        >
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default TechnicalExpertise;
