import { Star } from 'lucide-react';
import { clsx } from 'clsx';

interface StarRatingProps {
  rating: number;
  maxRating?: number;
  size?: 'sm' | 'md' | 'lg';
  interactive?: boolean;
  onRate?: (rating: number) => void;
}

const sizeClasses = {
  sm: 'w-3 h-3',
  md: 'w-4 h-4',
  lg: 'w-6 h-6',
};

export default function StarRating({ rating, maxRating = 5, size = 'md', interactive, onRate }: StarRatingProps) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: maxRating }, (_, i) => {
        const starValue = i + 1;
        const filled = starValue <= Math.round(rating);
        return (
          <button
            key={i}
            type="button"
            disabled={!interactive}
            onClick={() => interactive && onRate?.(starValue)}
            className={clsx(
              'transition-colors',
              interactive && 'cursor-pointer hover:scale-110',
              !interactive && 'cursor-default',
            )}
            aria-label={`Rate ${starValue} stars`}
          >
            <Star
              className={clsx(
                sizeClasses[size],
                filled ? 'fill-amber-400 text-amber-400' : 'fill-transparent text-slate-600',
              )}
            />
          </button>
        );
      })}
      <span className="ml-1 text-sm text-slate-400">{rating.toFixed(1)}</span>
    </div>
  );
}
