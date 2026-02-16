import CommercialPhotography from "@components/Sections/CommercialPhotography";
import EventsPhotography from "@components/Sections/EventsPhotography";
import Faqs from "@components/Sections/Faqs";
import HeaderSection from "@components/Sections/HeaderSection";
import PortraitsPhotography from "@components/Sections/PortraitsPhotography";

function ServicesPage() {
    return (
        <div className="services-page">
            <HeaderSection />
            <PortraitsPhotography />
            <EventsPhotography />
            <CommercialPhotography />
            <Faqs />
        </div>
    )
}

export default ServicesPage;