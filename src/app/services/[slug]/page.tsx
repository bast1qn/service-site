import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getServiceBySlug, getAllServiceSlugs } from '@/lib/services/serviceData';
import PricingTable from '@/components/services/PricingTable';
import FAQSection from '@/components/services/FAQSection';
import SectionHeading from '@/components/shared/SectionHeading';
import Button from '@/components/shared/Button';

// Generate static params for all services
export async function generateStaticParams() {
  const slugs = getAllServiceSlugs();
  return slugs.map((slug) => ({
    slug,
  }));
}

// Generate metadata for each service page
export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const service = getServiceBySlug(params.slug);

  if (!service) {
    return {
      title: 'Service Not Found',
    };
  }

  return {
    title: service.name,
    description: service.shortDescription,
    openGraph: {
      title: `${service.name} | Bastian Giersch`,
      description: service.shortDescription,
    },
  };
}

export default function ServicePage({ params }: { params: { slug: string } }) {
  const service = getServiceBySlug(params.slug);

  if (!service) {
    notFound();
  }

  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[40vh] flex items-center justify-center overflow-hidden">
        {/* Background Gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-dark-950 via-dark-900 to-primary-900/20" />

        <div className="relative container mx-auto px-4 py-20 text-center z-10">
          <div className="mb-4">
            <span className="text-5xl">{getIconEmoji(service.name)}</span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            {service.name}
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto mb-6">
            {service.fullDescription}
          </p>
          <div className="text-primary-400 text-lg font-semibold">
            {service.priceRange}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="section-padding bg-dark-950">
        <div className="container mx-auto px-4 max-w-7xl">
          <SectionHeading
            title="Pricing Plans"
            subtitle="Choose the package that best fits your needs"
          />

          <PricingTable tiers={service.tiers} serviceName={service.name} />
        </div>
      </section>

      {/* Deliverables Section */}
      <section className="section-padding bg-dark-900">
        <div className="container mx-auto px-4 max-w-6xl">
          <SectionHeading
            title="What You Get"
            subtitle="Included in all packages"
          />

          <div className="max-w-4xl mx-auto">
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6">
              {service.deliverables.map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <svg
                    className="w-6 h-6 text-accent-500 flex-shrink-0 mt-1"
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
                  <span className="text-gray-300 text-base lg:text-lg">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Tech Stack Section */}
      {service.techStack && service.techStack.length > 0 && (
        <section className="section-padding bg-dark-950">
          <div className="container mx-auto px-4 max-w-6xl">
            <SectionHeading
              title="Technology Stack"
              subtitle="Professional tools and technologies I use"
            />

            <div className="max-w-4xl mx-auto flex flex-wrap justify-center gap-4 lg:gap-6">
              {service.techStack.map((tech, index) => (
                <div
                  key={index}
                  className="px-6 py-3 lg:px-8 lg:py-4 bg-dark-800 border border-dark-700 rounded-lg text-gray-300 font-medium hover:border-primary-700 transition-colors text-base lg:text-lg"
                >
                  {tech}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Hardware Specs (only for Game Server Hosting) */}
      {service.hardwareSpecs && (
        <section className="section-padding bg-dark-900">
          <div className="container mx-auto px-4">
            <SectionHeading
              title="Hardware Specifications"
              subtitle="Enterprise-grade infrastructure"
            />

            <div className="max-w-2xl mx-auto bg-dark-800 border border-dark-700 rounded-lg p-6">
              <dl className="space-y-4">
                {Object.entries(service.hardwareSpecs).map(([key, value]) => (
                  <div key={key} className="flex flex-col sm:flex-row sm:justify-between gap-2">
                    <dt className="font-semibold text-primary-400 capitalize">
                      {key.replace(/([A-Z])/g, ' $1').trim()}:
                    </dt>
                    <dd className="text-gray-300">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>
      )}

      {/* FAQ Section */}
      {service.faqs && service.faqs.length > 0 && (
        <FAQSection faqs={service.faqs} />
      )}

      {/* CTA Section */}
      <section className="section-padding bg-dark-950">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
            Contact me to discuss your project and get a custom quote.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              href={`/contact?service=${encodeURIComponent(service.name)}`}
              size="lg"
            >
              Contact Me
            </Button>
            <Button
              href="/#services"
              variant="outline"
              size="lg"
            >
              View All Services
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}

// Helper function for emoji icons (temporary)
function getIconEmoji(name: string): string {
  const emojiMap: Record<string, string> = {
    'Game Server Hosting': '🎮',
    'Professional Website Development': '💻',
    'Python Automation Scripts': '🐍',
    'Custom Discord Bots': '🤖',
    'Minecraft Plugin Development': '⚒️',
    'Linux Server Deployment': '🐧',
  };
  return emojiMap[name] || '📦';
}
