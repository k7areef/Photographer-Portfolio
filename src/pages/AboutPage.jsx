import About from "@components/Sections/About";
import HeaderSection from "@components/Sections/HeaderSection";
import Testimonials from "@components/Sections/Testimonials";

function AboutPage() {
    return (
        <div className="about-page">
            <HeaderSection />
            <About />
            <Testimonials />
        </div>
    )
}

export default AboutPage;