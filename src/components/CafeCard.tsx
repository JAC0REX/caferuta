import { useState } from 'react';
import { Trash2 } from 'lucide-react';
import type { CafePlace } from '../types';
import { DEFAULT_CAFE_PLACEHOLDER_SVG } from '../utils/storage';

interface CafeCardProps {
  place: CafePlace;
  onDelete: (id: string) => void;
}

const STARS = [1, 2, 3, 4, 5] as const;

export function CafeCard({ place, onDelete }: CafeCardProps) {
  const [imgError, setImgError] = useState(false);

  const imageSrc =
    imgError || !place.imageDataUrl
      ? DEFAULT_CAFE_PLACEHOLDER_SVG
      : place.imageDataUrl;

  return (
    <article className="bg-[#FFFFFF] border border-[#4A2C2A]/12 rounded-xl overflow-hidden flex flex-col shadow-sm">
      <div className="aspect-[4/3] w-full bg-[#FAF6F0] overflow-hidden border-b border-[#4A2C2A]/10">
        <img
          src={imageSrc}
          alt={`Fotografía de ${place.name}`}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="p-5 flex flex-col flex-1">
        <h3 className="text-xl font-bold text-[#4A2C2A] leading-snug break-words">
          {place.name}
        </h3>

        <div
          className="mt-2 flex items-center gap-2"
          aria-label={`Calificación: ${place.rating} de 5 estrellas`}
        >
          <div className="inline-flex items-center gap-1" aria-hidden="true">
            {STARS.map((star) => {
              const isFilled = star <= place.rating;
              return (
                <svg
                  key={star}
                  viewBox="0 0 24 24"
                  className="w-4 h-4"
                >
                  <path
                    d="M12 2.5L14.92 8.42L21.45 9.37L16.72 13.97L17.84 20.47L12 17.4L6.16 20.47L7.28 13.97L2.55 9.37L9.08 8.42L12 2.5Z"
                    fill={isFilled ? '#D4A373' : '#FAF6F0'}
                    stroke="#4A2C2A"
                    strokeWidth="1.75"
                    strokeLinejoin="round"
                  />
                </svg>
              );
            })}
          </div>
          <span className="text-sm font-bold text-[#2B2118] tabular-nums">
            {place.rating}/5
          </span>
        </div>

        <p className="mt-3 text-sm text-[#2B2118]/90 leading-relaxed flex-1 break-words whitespace-pre-line">
          {place.description}
        </p>

        <div className="mt-5 pt-4 border-t border-[#4A2C2A]/10 flex justify-end">
          <button
            type="button"
            onClick={() => onDelete(place.id)}
            aria-label={`Eliminar ${place.name}`}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-lg bg-[#C1121F] text-[#FFFFFF] text-sm font-medium hover:bg-[#9e0e18] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C1121F] cursor-pointer whitespace-nowrap shrink-0"
          >
            <Trash2 className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Eliminar</span>
          </button>
        </div>
      </div>
    </article>
  );
}
