import { useState } from 'react';

interface StarRatingInputProps {
  value: number;
  onChange: (rating: number) => void;
}

const STARS = [1, 2, 3, 4, 5] as const;

export function StarRatingInput({ value, onChange }: StarRatingInputProps) {
  const [hovered, setHovered] = useState<number | null>(null);
  const displayValue = hovered ?? value;

  return (
    <fieldset className="border-0 p-0 m-0">
      <div className="flex items-center justify-between gap-3 mb-2">
        <legend className="text-sm font-medium text-[#2B2118] p-0">
          Calificación <span className="text-[#C1121F]" aria-hidden="true">*</span>
        </legend>
        <span
          className="text-sm font-bold text-[#4A2C2A] tabular-nums"
          aria-live="polite"
        >
          {value}/5
        </span>
      </div>

      <div
        className="inline-flex items-center gap-1.5"
        onMouseLeave={() => setHovered(null)}
      >
        {STARS.map((star) => {
          const isFilled = star <= displayValue;
          const inputId = `caferuta-rating-${star}`;

          return (
            <div key={star} className="relative">
              <input
                id={inputId}
                type="radio"
                name="cafe-rating"
                value={star}
                checked={value === star}
                onChange={() => onChange(star)}
                className="sr-only-radio peer"
                aria-label={`${star} de 5 estrellas`}
              />
              <label
                htmlFor={inputId}
                onMouseEnter={() => setHovered(star)}
                title={`${star} ${star === 1 ? 'estrella' : 'estrellas'}`}
                className="flex items-center justify-center min-w-[44px] min-h-[44px] w-11 h-11 rounded-lg cursor-pointer transition-transform duration-150 hover:scale-105 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#4A2C2A] peer-focus-visible:bg-[#FAF6F0]"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="w-7 h-7 transition-colors duration-150"
                  aria-hidden="true"
                >
                  <path
                    d="M12 2.5L14.92 8.42L21.45 9.37L16.72 13.97L17.84 20.47L12 17.4L6.16 20.47L7.28 13.97L2.55 9.37L9.08 8.42L12 2.5Z"
                    fill={isFilled ? '#D4A373' : '#FAF6F0'}
                    stroke="#4A2C2A"
                    strokeWidth="1.75"
                    strokeLinejoin="round"
                  />
                </svg>
              </label>
            </div>
          );
        })}
      </div>
    </fieldset>
  );
}
