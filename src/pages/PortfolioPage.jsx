import CommercialPhotography from "@components/Sections/CommercialPhotography";
import EventsPhotography from "@components/Sections/EventsPhotography";
import Faqs from "@components/Sections/Faqs";
import HeaderSection from "@components/Sections/HeaderSection";
import PortraitsPhotography from "@components/Sections/PortraitsPhotography";
import Testimonials from "@components/Sections/Testimonials";

function PortfolioPage() {
    return (
        <div className="portfolio-page">
            <HeaderSection />
            <PortraitsPhotography />
            <EventsPhotography />
            <CommercialPhotography />
            <Faqs />
            <Testimonials />
        </div>
    )
}

export default PortfolioPage;