import ContactForm from "@components/Sections/ContactForm";
import HeaderSection from "@components/Sections/HeaderSection";
import Testimonials from "@components/Sections/Testimonials";

function ContactPage() {
    return (
        <div className="contact-page">
            <HeaderSection />
            <ContactForm />
            <Testimonials />
        </div>
    )
}

export default ContactPage;