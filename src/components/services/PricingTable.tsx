import type { PricingTier } from '@/types/service';
import Card from '../shared/Card';
import Button from '../shared/Button';
import { cn } from '@/lib/utils/cn';

interface PricingTableProps {
  tiers: PricingTier[];
  serviceName: string;
}

const PricingTable = ({ tiers, serviceName }: PricingTableProps) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 xl:gap-10 max-w-7xl mx-auto">
      {tiers.map((tier, index) => {
        const isRecommended = tier.level === 'standard';

        return (
          <Card
            key={tier.level}
            className={cn(
              'relative',
              isRecommended && 'border-primary-600 shadow-xl shadow-primary-900/30'
            )}
            hover={false}
          >
            {/* Recommended Badge */}
            {isRecommended && (
              <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                <span className="bg-primary-600 text-white px-4 py-1 rounded-full text-sm font-medium">
                  Recommended
                </span>
              </div>
            )}

            {/* Tier Name & Level */}
            <div className="mb-4">
              <div className="text-sm text-primary-400 uppercase tracking-wide font-semibold mb-2">
                {tier.level}
              </div>
              <h3 className="text-2xl font-bold">{tier.name}</h3>
            </div>

            {/* Price */}
            <div className="mb-6">
              <div className="text-4xl font-bold text-gradient mb-2">
                ${tier.price}
              </div>
              <div className="text-sm text-gray-400">
                Delivery: {tier.deliveryTime}
              </div>
              <div className="text-sm text-gray-400">
                {typeof tier.revisions === 'number'
                  ? `${tier.revisions} Revision${tier.revisions !== 1 ? 's' : ''}`
                  : tier.revisions}
              </div>
            </div>

            {/* Features */}
            <div className="mb-6">
              <ul className="space-y-3">
                {tier.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-sm text-gray-300">
                    <svg
                      className="w-5 h-5 text-accent-500 flex-shrink-0 mt-0.5"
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
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Suitable For */}
            {tier.suitableFor && tier.suitableFor.length > 0 && (
              <div className="mb-6 pt-6 border-t border-dark-700">
                <div className="text-sm font-semibold text-gray-400 mb-2">
                  Suitable for:
                </div>
                <ul className="space-y-1 text-sm text-gray-400">
                  {tier.suitableFor.map((use, idx) => (
                    <li key={idx}>• {use}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* CTA Button */}
            <Button
              href={`/contact?service=${encodeURIComponent(serviceName)}&tier=${tier.level}`}
              variant={isRecommended ? 'primary' : 'outline'}
              className="w-full"
            >
              Get Started
            </Button>
          </Card>
        );
      })}
    </div>
  );
};

export default PricingTable;
