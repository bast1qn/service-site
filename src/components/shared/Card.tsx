import { cn } from '@/lib/utils/cn';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

const Card = ({ children, className, hover = true }: CardProps) => {
  return (
    <div
      className={cn(
        'bg-dark-900 border border-dark-700 rounded-lg p-6',
        hover && 'transition-all duration-300 hover:shadow-xl hover:shadow-primary-900/20 hover:-translate-y-1 hover:border-primary-800',
        className
      )}
    >
      {children}
    </div>
  );
};

export default Card;
