import type { Metadata } from 'next';
import SectionHeading from '@/components/shared/SectionHeading';
import Button from '@/components/shared/Button';

export const metadata: Metadata = {
  title: 'About Me',
  description:
    'Learn more about Bastian Giersch, an 18-year-old IT System Integrator specializing in web development, server management, and automation.',
};

export default function AboutPage() {
  const techStack = [
    { category: 'Frontend', skills: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS'] },
    { category: 'Backend', skills: ['Node.js', 'Python (Flask/Django)', 'Java'] },
    { category: 'Databases', skills: ['MySQL', 'MongoDB', 'SQLite'] },
    { category: 'DevOps', skills: ['Docker', 'Nginx', 'Apache', 'Linux (Debian/Ubuntu)'] },
    { category: 'Tools', skills: ['Git', 'GitHub', 'VS Code', 'IntelliJ IDEA'] },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[40vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-dark-950 via-dark-900 to-primary-900/20" />

        <div className="relative container mx-auto px-4 py-20 text-center z-10">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            About Me
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto">
            IT System Integrator | Full-Stack Developer | Server Specialist
          </p>
        </div>
      </section>

      {/* Bio Section */}
      <section className="section-padding bg-dark-950">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <div className="w-32 h-32 bg-gradient-to-br from-primary-600 to-accent-500 rounded-full mx-auto mb-6 flex items-center justify-center text-5xl">
                👨‍💻
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Bastian Giersch
              </h2>
              <p className="text-lg text-primary-400 mb-6">
                Fachinformatiker für Systemintegration
              </p>
            </div>

            <div className="space-y-6 text-lg text-gray-300">
              <p>
                I'm an 18-year-old IT System Integrator currently in training at
                <span className="text-primary-400 font-semibold"> Agrofert Deutschland GmbH</span>.
                I specialize in web development, server management, game server hosting,
                and automation.
              </p>

              <p>
                My focus is on delivering <span className="text-primary-400 font-semibold">professional, production-ready solutions</span> with
                clean code and reliable infrastructure. I don't use templates or take shortcuts –
                every project is built from scratch tailored to your specific needs.
              </p>

              <p>
                Whether you need a custom website, automated workflows, Discord bots, Minecraft
                plugins, or professional server deployment – I provide high-quality IT services
                with comprehensive support.
              </p>

              <p className="font-semibold text-primary-400">
                I respond to all inquiries within 24 hours and offer bug-fix support for 7 days
                after delivery.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Tech Stack Section */}
      <section className="section-padding bg-dark-900">
        <div className="container mx-auto px-4">
          <SectionHeading
            title="Technology Stack"
            subtitle="Tools and technologies I work with daily"
          />

          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {techStack.map((category) => (
              <div key={category.category}>
                <h3 className="text-xl font-bold text-primary-400 mb-4">
                  {category.category}
                </h3>
                <ul className="space-y-2">
                  {category.skills.map((skill) => (
                    <li key={skill} className="text-gray-300 flex items-center gap-2">
                      <svg
                        className="w-4 h-4 text-accent-500"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="section-padding bg-dark-950">
        <div className="container mx-auto px-4">
          <SectionHeading
            title="Experience & Expertise"
            subtitle="What I can do for you"
          />

          <div className="max-w-3xl mx-auto space-y-6">
            <div className="bg-dark-900 border border-dark-700 rounded-lg p-6">
              <h3 className="text-xl font-bold mb-2">Web Development</h3>
              <p className="text-gray-300">
                Custom websites built with React, TypeScript, and modern frameworks.
                No WordPress, no templates – just clean, performant code.
              </p>
            </div>

            <div className="bg-dark-900 border border-dark-700 rounded-lg p-6">
              <h3 className="text-xl font-bold mb-2">Server Management</h3>
              <p className="text-gray-300">
                Professional Linux server deployment with Docker, Nginx, SSL certificates,
                and security hardening. Own infrastructure with 99.9% uptime.
              </p>
            </div>

            <div className="bg-dark-900 border border-dark-700 rounded-lg p-6">
              <h3 className="text-xl font-bold mb-2">Game Server Hosting</h3>
              <p className="text-gray-300">
                High-performance dedicated game servers with DDoS protection on enterprise
                hardware (Intel Xeon, 10 Gbit network).
              </p>
            </div>

            <div className="bg-dark-900 border border-dark-700 rounded-lg p-6">
              <h3 className="text-xl font-bold mb-2">Automation & Development</h3>
              <p className="text-gray-300">
                Python automation scripts, Discord bots, Minecraft plugins – all with
                clean code, documentation, and full source code delivery.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-dark-900">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Let's Work Together
          </h2>
          <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
            Ready to start your project? Get in touch and let's discuss how I can help.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href="/contact" size="lg">
              Contact Me
            </Button>
            <Button href="/#services" variant="outline" size="lg">
              View Services
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
