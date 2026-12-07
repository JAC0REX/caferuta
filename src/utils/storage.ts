import type { CafePlace } from '../types';

const PLACES_STORAGE_KEY = 'caferuta_lugares';
const INITIALIZED_FLAG_KEY = 'caferuta_inicializado';

function svgToDataUri(svg: string): string {
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg.trim())}`;
}

export const DEFAULT_CAFE_PLACEHOLDER_SVG = svgToDataUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" width="800" height="600">
  <rect width="800" height="600" fill="#FAF6F0"/>
  <rect x="40" y="40" width="720" height="520" rx="24" fill="#FFFFFF" stroke="#D4A373" stroke-width="3"/>
  <circle cx="400" cy="260" r="110" fill="#FAF6F0"/>
  <path d="M320 265 C320 330, 355 365, 400 365 C445 365, 480 330, 480 265 Z" fill="#4A2C2A"/>
  <ellipse cx="400" cy="265" rx="80" ry="18" fill="#D4A373"/>
  <path d="M478 282 C510 282, 514 326, 474 332" fill="none" stroke="#4A2C2A" stroke-width="12" stroke-linecap="round"/>
  <ellipse cx="400" cy="378" rx="115" ry="16" fill="#D4A373" opacity="0.45"/>
  <path d="M400 135 C378 135, 362 152, 362 173 C362 201, 400 232, 400 232 C400 232, 438 201, 438 173 C438 152, 422 135, 400 135 Z" fill="#D4A373"/>
  <circle cx="400" cy="172" r="14" fill="#FAF6F0"/>
  <text x="400" y="460" text-anchor="middle" font-family="Georgia, serif" font-size="28" font-weight="700" fill="#4A2C2A">CaféRuta</text>
  <text x="400" y="495" text-anchor="middle" font-family="system-ui, sans-serif" font-size="16" fill="#2B2118" opacity="0.75">Fotografía pendiente de agregar</text>
</svg>
`);

const SAMPLE_ESPRESSO_BAR_SVG = svgToDataUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" width="800" height="600">
  <defs>
    <linearGradient id="warmBg1" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FAF6F0"/>
      <stop offset="100%" stop-color="#EFE3D3"/>
    </linearGradient>
  </defs>
  <rect width="800" height="600" fill="url(#warmBg1)"/>
  <rect x="0" y="420" width="800" height="180" fill="#4A2C2A"/>
  <rect x="0" y="410" width="800" height="18" fill="#D4A373"/>
  <rect x="110" y="130" width="210" height="280" rx="12" fill="#FFFFFF" stroke="#4A2C2A" stroke-width="5"/>
  <circle cx="215" cy="215" r="46" fill="#D4A373" opacity="0.28"/>
  <path d="M175 215 Q215 170 255 215 Q215 260 175 215 Z" fill="#4A2C2A"/>
  <path d="M196 196 Q215 215 234 234" stroke="#FAF6F0" stroke-width="5" fill="none" stroke-linecap="round"/>
  <rect x="155" y="295" width="120" height="12" rx="6" fill="#4A2C2A" opacity="0.8"/>
  <rect x="175" y="322" width="80" height="8" rx="4" fill="#D4A373"/>
  <g transform="translate(465, 225)">
    <ellipse cx="95" cy="186" rx="110" ry="18" fill="#D4A373"/>
    <path d="M18 85 C18 158, 52 182, 95 182 C138 182, 172 158, 172 85 Z" fill="#FFFFFF" stroke="#4A2C2A" stroke-width="6"/>
    <path d="M170 105 C208 105, 208 152, 165 156" fill="none" stroke="#4A2C2A" stroke-width="10" stroke-linecap="round"/>
    <ellipse cx="95" cy="85" rx="77" ry="18" fill="#4A2C2A"/>
    <ellipse cx="95" cy="85" rx="64" ry="13" fill="#D4A373"/>
    <path d="M72 85 Q95 72 118 85 Q95 98 72 85 Z" fill="#FAF6F0"/>
    <path d="M75 50 Q62 28 78 6" fill="none" stroke="#4A2C2A" stroke-width="5" stroke-linecap="round" opacity="0.65"/>
    <path d="M105 46 Q120 22 104 -2" fill="none" stroke="#D4A373" stroke-width="5" stroke-linecap="round"/>
  </g>
</svg>
`);

const SAMPLE_TERRACE_CAFE_SVG = svgToDataUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" width="800" height="600">
  <defs>
    <linearGradient id="sunlight" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FAF6F0"/>
      <stop offset="100%" stop-color="#EEDEC9"/>
    </linearGradient>
  </defs>
  <rect width="800" height="600" fill="url(#sunlight)"/>
  <circle cx="620" cy="135" r="78" fill="#D4A373" opacity="0.35"/>
  <path d="M80 430 L80 140 Q80 90 130 90 L330 90 Q380 90 380 140 L380 430 Z" fill="#FFFFFF" stroke="#4A2C2A" stroke-width="6"/>
  <line x1="230" y1="90" x2="230" y2="430" stroke="#4A2C2A" stroke-width="5"/>
  <line x1="80" y1="255" x2="380" y2="255" stroke="#4A2C2A" stroke-width="5"/>
  <rect x="0" y="430" width="800" height="170" fill="#2B2118"/>
  <rect x="0" y="422" width="800" height="14" fill="#D4A373"/>
  <g transform="translate(455, 215)">
    <path d="M55 75 L155 75 L138 205 L72 205 Z" fill="#FAF6F0" stroke="#4A2C2A" stroke-width="6" stroke-linejoin="round"/>
    <path d="M62 118 L148 118 L138 205 L72 205 Z" fill="#4A2C2A"/>
    <path d="M64 118 Q105 130 146 118 L148 100 Q105 110 62 100 Z" fill="#D4A373"/>
    <path d="M75 75 L105 32 L135 75" fill="none" stroke="#4A2C2A" stroke-width="5" stroke-linejoin="round"/>
    <circle cx="105" cy="24" r="14" fill="#D4A373"/>
  </g>
  <g transform="translate(170, 310)">
    <path d="M35 112 L105 112 L94 48 L46 48 Z" fill="#D4A373" stroke="#4A2C2A" stroke-width="4"/>
    <path d="M70 48 C50 18, 25 18, 22 38 C42 42, 56 45, 70 48 Z" fill="#4A2C2A"/>
    <path d="M70 48 C90 12, 118 14, 120 35 C100 40, 84 44, 70 48 Z" fill="#4A2C2A" opacity="0.85"/>
    <path d="M70 48 C64 14, 76 0, 74 -14" stroke="#4A2C2A" stroke-width="4" fill="none" stroke-linecap="round"/>
  </g>
</svg>
`);

const INITIAL_SAMPLE_PLACES: CafePlace[] = [
  {
    id: 'ejemplo-tostador-valle',
    name: 'Tostador del Valle',
    description:
      'Barra de especialidad con granos de altura veracruzanos, extracción V60 muy limpia y panqué de cardamomo recién horneado.',
    rating: 5,
    imageDataUrl: SAMPLE_ESPRESSO_BAR_SVG,
    createdAt: 1733500000000,
  },
  {
    id: 'ejemplo-patio-ambar',
    name: 'Patio Ámbar Café',
    description:
      'Terraza tranquila con sombra natural, ideal para trabajar en la tarde mientras disfrutas un cold brew con notas a cacao tostado.',
    rating: 4,
    imageDataUrl: SAMPLE_TERRACE_CAFE_SVG,
    createdAt: 1733400000000,
  },
];

export type SavePlacesResult =
  | { ok: true }
  | { ok: false; isQuotaError: boolean; message: string };

function isQuotaExceededError(err: unknown): boolean {
  if (err instanceof DOMException) {
    return (
      err.name === 'QuotaExceededError' ||
      err.name === 'NS_ERROR_DOM_QUOTA_REACHED' ||
      err.code === 22 ||
      err.code === 1014
    );
  }
  return false;
}

export function savePlacesToStorage(places: CafePlace[]): SavePlacesResult {
  try {
    localStorage.setItem(PLACES_STORAGE_KEY, JSON.stringify(places));
    return { ok: true };
  } catch (err) {
    if (isQuotaExceededError(err)) {
      return {
        ok: false,
        isQuotaError: true,
        message:
          'La memoria local del navegador (localStorage) está llena. Elimina registros antiguos antes de guardar nuevas cafeterías o fotografías.',
      };
    }
    return {
      ok: false,
      isQuotaError: false,
      message:
        'No se pudieron guardar los cambios en el navegador. Verifica que el almacenamiento local esté habilitado.',
    };
  }
}

export function loadInitialPlaces(): CafePlace[] {
  try {
    const initialized = localStorage.getItem(INITIALIZED_FLAG_KEY);
    const rawPlaces = localStorage.getItem(PLACES_STORAGE_KEY);

    if (!initialized) {
      localStorage.setItem(INITIALIZED_FLAG_KEY, 'true');
      if (!rawPlaces) {
        localStorage.setItem(
          PLACES_STORAGE_KEY,
          JSON.stringify(INITIAL_SAMPLE_PLACES)
        );
        return INITIAL_SAMPLE_PLACES;
      }
    }

    if (!rawPlaces) {
      return [];
    }

    const parsed: unknown = JSON.parse(rawPlaces);
    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed.filter(
      (item): item is CafePlace =>
        typeof item === 'object' &&
        item !== null &&
        typeof (item as CafePlace).id === 'string' &&
        typeof (item as CafePlace).name === 'string' &&
        typeof (item as CafePlace).description === 'string' &&
        typeof (item as CafePlace).rating === 'number' &&
        typeof (item as CafePlace).imageDataUrl === 'string'
    );
  } catch {
    return [];
  }
}

export function generatePlaceId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `cafe-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}
