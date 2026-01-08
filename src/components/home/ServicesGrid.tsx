import { services } from '@/lib/services/serviceData';
import ServiceCard from '@/components/services/ServiceCard';
import SectionHeading from '@/components/shared/SectionHeading';

const ServicesGrid = () => {
  return (
    <section id="services" className="section-padding bg-dark-950">
      <div className="container mx-auto px-4 max-w-7xl">
        <SectionHeading
          title="My Services"
          subtitle="Professional IT solutions tailored to your needs. From game server hosting to full-stack web development."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 xl:gap-10">
          {services.map((service) => (
            <ServiceCard
              key={service.id}
              icon={service.icon}
              name={service.name}
              description={service.shortDescription}
              priceRange={service.priceRange}
              slug={service.slug}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesGrid;
