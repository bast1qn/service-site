import Button from '../shared/Button';
import SectionHeading from '../shared/SectionHeading';

const AboutSection = () => {
  return (
    <section className="section-padding bg-dark-900">
      <div className="container mx-auto px-4 max-w-6xl">
        <SectionHeading
          title="About Me"
          subtitle=""
        />

        <div className="max-w-4xl mx-auto text-center">
          <p className="text-lg lg:text-xl text-gray-300 mb-6 lg:mb-8 leading-relaxed">
            I'm <span className="text-primary-400 font-semibold">Bastian Giersch</span>,
            an 18-year-old IT System Integrator (Fachinformatiker für Systemintegration)
            specializing in web development, server management, and automation.
          </p>

          <p className="text-lg lg:text-xl text-gray-300 mb-6 lg:mb-8 leading-relaxed">
            Currently in training at Agrofert Deutschland GmbH, I build professional
            solutions with clean code and reliable infrastructure. I focus on delivering
            high-quality IT services without templates or shortcuts.
          </p>

          <p className="text-lg lg:text-xl text-gray-300 mb-8 lg:mb-12 leading-relaxed">
            Whether you need a custom website, automated workflows, game server hosting,
            or server deployment – I provide production-ready solutions with professional support.
          </p>

          <Button
            href="/about"
            variant="outline"
            size="md"
          >
            Learn More About Me
          </Button>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
