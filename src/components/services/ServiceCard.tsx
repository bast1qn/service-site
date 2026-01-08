import Link from 'next/link';
import Card from '../shared/Card';
import Button from '../shared/Button';

interface ServiceCardProps {
  icon: string;
  name: string;
  description: string;
  priceRange: string;
  slug: string;
}

const ServiceCard = ({
  icon,
  name,
  description,
  priceRange,
  slug,
}: ServiceCardProps) => {
  return (
    <Card>
      {/* Icon Placeholder - Will be replaced with actual SVG */}
      <div className="mb-4">
        <div className="w-16 h-16 bg-primary-900/30 rounded-lg flex items-center justify-center">
          <span className="text-3xl">{getIconEmoji(name)}</span>
        </div>
      </div>

      {/* Service Name */}
      <h3 className="text-xl md:text-2xl font-bold mb-3">{name}</h3>

      {/* Description */}
      <p className="text-gray-400 mb-4 line-clamp-3">{description}</p>

      {/* Price Range */}
      <div className="mb-6">
        <span className="inline-block px-3 py-1 bg-primary-900/30 border border-primary-700 rounded-full text-primary-400 text-sm font-medium">
          {priceRange}
        </span>
      </div>

      {/* Learn More Button */}
      <Button
        href={`/services/${slug}`}
        variant="outline"
        size="sm"
        className="w-full"
      >
        Learn More
      </Button>
    </Card>
  );
};

// Helper function for temporary emoji icons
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

export default ServiceCard;
