import Header from '../components/Header';
import Hero from '../components/Hero';
import ProfessionalSummary from '../components/ProfessionalSummary';
import TechnicalExpertise from '../components/TechnicalExpertise';
import WorkExperience from '../components/WorkExperience';
import Projects from '../components/Projects';
import Education from '../components/Education';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

const HomePage = () => {
    return (
        <div className="min-h-screen">
            <Header />
            <main>
                <Hero />
                <ProfessionalSummary />
                <TechnicalExpertise />
                <WorkExperience />
                <Projects />
                <Education />
                <Contact />
            </main>
            <Footer />
        </div>
    );
};

export default HomePage;
