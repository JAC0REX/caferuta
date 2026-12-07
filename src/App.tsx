import { useState } from 'react';
import { Download } from 'lucide-react';
import { CafeCard } from './components/CafeCard';
import { CafeForm } from './components/CafeForm';
import { CafeRutaLogo } from './components/CafeRutaLogo';
import type { CafePlace } from './types';
import { downloadPlacesCsv } from './utils/csvExport';
import {
  generatePlaceId,
  loadInitialPlaces,
  savePlacesToStorage,
} from './utils/storage';

export default function App() {
  const [places, setPlaces] = useState<CafePlace[]>(() => loadInitialPlaces());
  const [storageError, setStorageError] = useState<string | null>(null);

  const handleAddPlace = (input: {
    name: string;
    description: string;
    rating: number;
    imageDataUrl: string;
  }): boolean => {
    const newPlace: CafePlace = {
      id: generatePlaceId(),
      name: input.name,
      description: input.description,
      rating: input.rating,
      imageDataUrl: input.imageDataUrl,
      createdAt: Date.now(),
    };

    const nextPlaces = [newPlace, ...places];
    const result = savePlacesToStorage(nextPlaces);

    if (!result.ok) {
      setStorageError(result.message);
      return false;
    }

    setStorageError(null);
    setPlaces(nextPlaces);
    return true;
  };

  const handleDeletePlace = (id: string) => {
    const nextPlaces = places.filter((place) => place.id !== id);
    const result = savePlacesToStorage(nextPlaces);

    if (!result.ok) {
      setStorageError(result.message);
      return;
    }

    setStorageError(null);
    setPlaces(nextPlaces);
  };

  const handleDownloadCsv = () => {
    downloadPlacesCsv(places);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF6F0] text-[#2B2118]">
      <header className="bg-[#4A2C2A] text-[#FAF6F0] border-b border-[#D4A373]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between gap-4 flex-wrap sm:flex-nowrap">
          <div className="flex items-center gap-3 shrink-0">
            <CafeRutaLogo className="w-11 h-11 shrink-0" />
            <h1 className="text-2xl sm:text-3xl font-bold text-[#FAF6F0] tracking-tight whitespace-nowrap">
              CaféRuta
            </h1>
          </div>

          <button
            type="button"
            onClick={handleDownloadCsv}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-lg bg-[#D4A373] text-[#2B2118] text-sm font-medium hover:bg-[#c6915f] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF6F0] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Descargar lista (CSV)</span>
          </button>
        </div>
      </header>

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 xl:col-span-4 lg:sticky lg:top-6">
            <CafeForm
              onAddPlace={handleAddPlace}
              storageError={storageError}
              onClearStorageError={() => setStorageError(null)}
            />
          </div>

          <section
            aria-labelledby="places-heading"
            className="lg:col-span-7 xl:col-span-8"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-3 pb-4 mb-6 border-b border-[#4A2C2A]/15">
              <h2
                id="places-heading"
                className="text-2xl sm:text-3xl font-bold text-[#4A2C2A] tracking-tight"
              >
                Tu ruta cafetera
              </h2>
              <p className="text-sm font-medium text-[#2B2118]/75 tabular-nums">
                {places.length}{' '}
                {places.length === 1 ? 'lugar guardado' : 'lugares guardados'}
              </p>
            </div>

            {places.length === 0 ? (
              <div className="bg-[#FFFFFF] border border-[#4A2C2A]/12 rounded-xl px-6 py-12 text-center shadow-sm">
                <CafeRutaLogo className="w-16 h-16 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-[#4A2C2A]">
                  Aún no hay cafeterías en tu ruta
                </h3>
                <p className="mt-2 text-sm text-[#2B2118]/80 max-w-md mx-auto leading-relaxed">
                  Registra tu primera cafetería usando el formulario para empezar a construir tu colección personal de café.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {places.map((place) => (
                  <CafeCard
                    key={place.id}
                    place={place}
                    onDelete={handleDeletePlace}
                  />
                ))}
              </div>
            )}
          </section>
        </div>
      </main>

      <footer className="bg-[#4A2C2A] text-[#FAF6F0] border-t border-[#D4A373]/30 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-center gap-3 text-center">
          <CafeRutaLogo className="w-8 h-8 shrink-0" />
          <p className="text-sm text-[#FAF6F0]">
            Desarrollado por [Renata Arevalo, Eimy Meghan y Kevin Torres].
          </p>
        </div>
      </footer>
    </div>
  );
}
