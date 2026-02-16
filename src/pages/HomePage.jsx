import About from "@components/Sections/About";
import Faqs from "@components/Sections/Faqs";
import HeroSection from "@components/Sections/HeroSection";
import Portfolios from "@components/Sections/Portfolios";
import Services from "@components/Sections/Services";
import Testimonials from "@components/Sections/Testimonials";

function HomePage() {
    return (
        <div className="home-page">
            <HeroSection />
            <About />
            <Services />
            <Portfolios />
            <Faqs />
            <Testimonials />
        </div>
    )
}

export default HomePage;