'use client';

import Button from '../shared/Button';

const HeroSection = () => {
  const scrollToServices = () => {
    const servicesSection = document.getElementById('services');
    if (servicesSection) {
      servicesSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-[calc(100vh-4rem)] flex items-center justify-center overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-dark-950 via-dark-900 to-primary-900/20" />

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `linear-gradient(rgba(8, 145, 178, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(8, 145, 178, 0.1) 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }}
      />

      {/* Content */}
      <div className="relative container mx-auto px-4 py-20 lg:py-32 text-center z-10">
        <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-6 lg:mb-8 leading-tight">
          Professional IT Solutions
          <br />
          <span className="text-gradient">From Development to Deployment</span>
        </h1>

        <p className="text-lg md:text-xl lg:text-2xl text-gray-300 mb-8 lg:mb-12 max-w-4xl mx-auto leading-relaxed">
          Custom Web Development, Server Management & Automation by Bastian Giersch,
          <br className="hidden md:block" />
          Fachinformatiker für Systemintegration
        </p>

        <div className="flex flex-col sm:flex-row gap-4 lg:gap-6 justify-center items-center">
          <Button
            size="lg"
            onClick={scrollToServices}
            className="w-full sm:w-auto"
          >
            View Services
          </Button>
          <Button
            variant="outline"
            size="lg"
            href="/contact"
            className="w-full sm:w-auto"
          >
            Contact Me
          </Button>
        </div>

        {/* Tech Stack Banner */}
        <div className="mt-16 lg:mt-24 flex flex-wrap justify-center items-center gap-4 lg:gap-8 opacity-60">
          <div className="text-sm lg:text-base text-gray-400">Tech Stack:</div>
          {['React', 'TypeScript', 'Python', 'Docker', 'Linux'].map((tech) => (
            <div
              key={tech}
              className="px-4 py-2 lg:px-6 lg:py-3 bg-dark-800/50 border border-dark-700 rounded-lg text-gray-300 text-sm lg:text-base font-medium"
            >
              {tech}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
