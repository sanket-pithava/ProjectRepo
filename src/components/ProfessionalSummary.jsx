const ProfessionalSummary = () => {
    return (
        <section className="py-16 bg-white">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Title */}
                <div className="text-center mb-12">
                    <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
                        Professional Summary
                    </h2>
                    <div className="w-24 h-1 bg-primary-600 mx-auto rounded-full"></div>
                </div>

                {/* Content */}
                <div className="bg-gray-50 rounded-2xl p-8 sm:p-10 border border-gray-100">
                    <p className="text-gray-700 leading-relaxed text-lg mb-4">
                        Highly skilled .NET Developer with over 4 years of hands-on experience in designing,
                        developing, and maintaining enterprise-level web applications. I specialize in the Microsoft
                        technology stack, including <span className="font-semibold text-primary-700">ASP.NET Core</span>,{' '}
                        <span className="font-semibold text-primary-700">MVC</span>,{' '}
                        <span className="font-semibold text-primary-700">Blazor</span>,{' '}
                        <span className="font-semibold text-primary-700">C#</span>,{' '}
                        <span className="font-semibold text-primary-700">SQL Server</span>, and{' '}
                        <span className="font-semibold text-primary-700">Azure</span>.
                    </p>
                    <p className="text-gray-700 leading-relaxed text-lg">
                        My expertise extends to building scalable RESTful APIs, optimizing database performance,
                        and implementing secure authentication mechanisms. I am passionate about clean code,
                        modern architecture, and delivering high-quality software solutions that solve real-world
                        business problems.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default ProfessionalSummary;
