interface CafeRutaLogoProps {
  className?: string;
}

export function CafeRutaLogo({ className = 'w-11 h-11' }: CafeRutaLogoProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      {/* Medallón claro para contraste nítido sobre fondos #4A2C2A */}
      <circle cx="32" cy="32" r="30" fill="#FAF6F0" stroke="#D4A373" strokeWidth="2.2" />

      {/* Vapor que asciende desde la taza y forma un pin de ubicación en el mapa */}
      <path
        d="M30 8C24.5 8 20 12.4 20 17.8C20 23.8 27.6 30.2 29.7 32.1C30.9 30.9 32.8 29.1 34.8 27C37.9 23.8 40 20.6 40 17.8C40 12.4 35.5 8 30 8Z"
        fill="#D4A373"
        stroke="#4A2C2A"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <circle cx="30" cy="17.5" r="3.6" fill="#4A2C2A" />

      {/* Hilo de vapor ondulado conectando la crema con el pin */}
      <path
        d="M29.8 32.2C27.2 33.8 27.6 35.6 30.4 36.8"
        stroke="#D4A373"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <path
        d="M36.5 34.8C38.6 33.1 39.2 31.1 37.8 29.4"
        stroke="#D4A373"
        strokeWidth="1.7"
        strokeLinecap="round"
      />

      {/* Plato en perspectiva */}
      <ellipse
        cx="30"
        cy="52"
        rx="16.5"
        ry="4"
        fill="#D4A373"
        stroke="#4A2C2A"
        strokeWidth="1.7"
      />

      {/* Cuerpo de la taza vista en perspectiva */}
      <path
        d="M17.5 37.5C17.5 45.8 22.3 50.8 30 50.8C37.7 50.8 42.5 45.8 42.5 37.5H17.5Z"
        fill="#4A2C2A"
        stroke="#4A2C2A"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />

      {/* Asa de la taza */}
      <path
        d="M42.2 39.6C46.8 39.6 48.2 44.8 43.2 46.6C41.8 47.1 40.4 47.1 39.6 46.9"
        stroke="#4A2C2A"
        strokeWidth="3.2"
        strokeLinecap="round"
      />

      {/* Borde superior y crema del café en perspectiva */}
      <ellipse
        cx="30"
        cy="37.5"
        rx="12.5"
        ry="3.4"
        fill="#FAF6F0"
        stroke="#4A2C2A"
        strokeWidth="1.6"
      />
      <ellipse cx="30" cy="37.7" rx="10" ry="2.2" fill="#D4A373" />
    </svg>
  );
}
