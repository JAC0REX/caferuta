import { useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { AlertCircle, Camera, Trash2 } from 'lucide-react';
import { compressImageFile } from '../utils/imageCompression';
import { DEFAULT_CAFE_PLACEHOLDER_SVG } from '../utils/storage';
import { StarRatingInput } from './StarRatingInput';

interface CafeFormProps {
  onAddPlace: (data: {
    name: string;
    description: string;
    rating: number;
    imageDataUrl: string;
  }) => boolean;
  storageError: string | null;
  onClearStorageError: () => void;
}

export function CafeForm({
  onAddPlace,
  storageError,
  onClearStorageError,
}: CafeFormProps) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [rating, setRating] = useState(5);
  const [previewDataUrl, setPreviewDataUrl] = useState<string>('');
  const [imageName, setImageName] = useState<string>('');
  const [isCompressing, setIsCompressing] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    setFormError(null);
    onClearStorageError();

    if (!file) {
      return;
    }

    setIsCompressing(true);
    try {
      const compressedBase64 = await compressImageFile(file);
      setPreviewDataUrl(compressedBase64);
      setImageName(file.name);
    } catch (err) {
      setFormError(
        err instanceof Error
          ? err.message
          : 'Ocurrió un problema al procesar la fotografía.'
      );
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    } finally {
      setIsCompressing(false);
    }
  };

  const handleClearImage = () => {
    setPreviewDataUrl('');
    setImageName('');
    setFormError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError(null);
    onClearStorageError();

    const trimmedName = name.trim();
    const trimmedDescription = description.trim();

    if (!trimmedName) {
      setFormError('Escribe el nombre de la cafetería antes de guardarla.');
      return;
    }

    if (!trimmedDescription) {
      setFormError('Agrega una breve descripción de tu experiencia en el lugar.');
      return;
    }

    if (isCompressing) {
      setFormError('Espera un momento mientras terminamos de optimizar la fotografía.');
      return;
    }

    const saved = onAddPlace({
      name: trimmedName,
      description: trimmedDescription,
      rating,
      imageDataUrl: previewDataUrl || DEFAULT_CAFE_PLACEHOLDER_SVG,
    });

    if (saved) {
      setName('');
      setDescription('');
      setRating(5);
      setPreviewDataUrl('');
      setImageName('');
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const activeError = storageError || formError;

  return (
    <section
      aria-labelledby="form-heading"
      className="bg-[#FFFFFF] border border-[#4A2C2A]/12 rounded-xl p-6 sm:p-8 shadow-sm"
    >
      <div className="mb-6">
        <h2
          id="form-heading"
          className="text-2xl font-bold text-[#4A2C2A] tracking-tight"
        >
          Registrar cafetería
        </h2>
        <p className="mt-1.5 text-sm text-[#2B2118]/80 leading-relaxed">
          Documenta tus paradas favoritas con foto, reseña y calificación personal.
        </p>
      </div>

      {activeError && (
        <div
          role="alert"
          className="mb-6 flex items-start gap-3 rounded-lg border border-[#C1121F] bg-[#C1121F]/8 px-4 py-3 text-sm text-[#C1121F]"
        >
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
          <p className="font-medium leading-snug">{activeError}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5" noValidate>
        <div>
          <label
            htmlFor="place-name"
            className="block text-sm font-medium text-[#2B2118] mb-1.5"
          >
            Nombre del lugar <span className="text-[#C1121F]" aria-hidden="true">*</span>
          </label>
          <input
            id="place-name"
            type="text"
            required
            maxLength={100}
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (formError) setFormError(null);
            }}
            placeholder="Ej. Café de la Esquina"
            className="w-full min-h-[44px] rounded-lg border border-[#4A2C2A]/25 bg-[#FAF6F0]/40 px-3.5 py-2.5 text-sm text-[#2B2118] placeholder:text-[#2B2118]/45 focus:outline-none focus:border-[#4A2C2A] focus:ring-2 focus:ring-[#D4A373]/60 transition-colors"
          />
        </div>

        <div>
          <label
            htmlFor="place-description"
            className="block text-sm font-medium text-[#2B2118] mb-1.5"
          >
            Descripción <span className="text-[#C1121F]" aria-hidden="true">*</span>
          </label>
          <textarea
            id="place-description"
            required
            rows={3}
            maxLength={400}
            value={description}
            onChange={(e) => {
              setDescription(e.target.value);
              if (formError) setFormError(null);
            }}
            placeholder="Notas sobre el espresso, ambiente, repostería o música..."
            className="w-full rounded-lg border border-[#4A2C2A]/25 bg-[#FAF6F0]/40 px-3.5 py-2.5 text-sm text-[#2B2118] placeholder:text-[#2B2118]/45 leading-relaxed focus:outline-none focus:border-[#4A2C2A] focus:ring-2 focus:ring-[#D4A373]/60 transition-colors resize-y"
          />
        </div>

        <StarRatingInput value={rating} onChange={setRating} />

        <div>
          <label
            htmlFor="place-photo"
            className="block text-sm font-medium text-[#2B2118] mb-1.5"
          >
            Fotografía del lugar
          </label>

          <input
            ref={fileInputRef}
            id="place-photo"
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="sr-only-radio peer"
          />

          <label
            htmlFor="place-photo"
            className="flex items-center justify-center gap-2.5 w-full min-h-[48px] px-4 py-3 rounded-lg border border-dashed border-[#4A2C2A]/35 bg-[#FAF6F0]/60 text-sm font-medium text-[#4A2C2A] hover:bg-[#FAF6F0] hover:border-[#4A2C2A] cursor-pointer transition-colors peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#4A2C2A]"
          >
            <Camera className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="truncate">
              {isCompressing
                ? 'Optimizando fotografía...'
                : previewDataUrl
                  ? 'Cambiar fotografía'
                  : 'Seleccionar fotografía del dispositivo'}
            </span>
          </label>

          <p className="mt-1.5 text-xs text-[#2B2118]/70">
            Se optimiza automáticamente (máx. 800 px de ancho, formato JPEG).
          </p>

          {previewDataUrl && (
            <div className="mt-3 rounded-lg border border-[#4A2C2A]/15 bg-[#FAF6F0]/50 p-3">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-md bg-[#FAF6F0]">
                <img
                  src={previewDataUrl}
                  alt={`Vista previa de ${name.trim() || 'la cafetería seleccionada'}`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="mt-2.5 flex items-center justify-between gap-3">
                <span className="text-xs text-[#2B2118]/80 truncate">
                  {imageName || 'Imagen optimizada lista'}
                </span>
                <button
                  type="button"
                  onClick={handleClearImage}
                  className="inline-flex items-center gap-1.5 min-h-[36px] px-2.5 py-1 rounded-md text-xs font-medium text-[#C1121F] hover:bg-[#C1121F]/10 transition-colors shrink-0 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Quitar</span>
                </button>
              </div>
            </div>
          )}
        </div>

        <button
          type="submit"
          disabled={isCompressing}
          className="w-full min-h-[48px] px-5 py-3 rounded-lg bg-[#4A2C2A] text-[#FAF6F0] text-sm font-medium hover:bg-[#38201e] disabled:opacity-60 disabled:cursor-not-allowed transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A2C2A] cursor-pointer"
        >
          {isCompressing ? 'Procesando imagen...' : 'Agregar a mi ruta'}
        </button>
      </form>
    </section>
  );
}
