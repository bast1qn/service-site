import Button from '../shared/Button';
import SectionHeading from '../shared/SectionHeading';

const ContactSection = () => {
  return (
    <section className="section-padding bg-dark-950">
      <div className="container mx-auto px-4 max-w-6xl">
        <SectionHeading
          title="Ready to Start Your Project?"
          subtitle="Get in touch and let's discuss how I can help bring your ideas to life."
        />

        <div className="max-w-3xl mx-auto text-center">
          <p className="text-lg lg:text-xl text-gray-300 mb-8 lg:mb-12 leading-relaxed">
            I respond to all inquiries within 24 hours. Whether you need a custom solution
            or have questions about my services, I'm here to help.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 lg:gap-6 justify-center">
            <Button
              href="/contact"
              size="lg"
              className="w-full sm:w-auto"
            >
              Contact Me
            </Button>
            <Button
              href="/#services"
              variant="outline"
              size="lg"
              className="w-full sm:w-auto"
            >
              View All Services
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
