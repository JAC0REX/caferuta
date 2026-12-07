const MAX_WIDTH = 800;
const JPEG_QUALITY = 0.72;

export function compressImageFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    if (!file.type.startsWith('image/')) {
      reject(new Error('Por favor selecciona un archivo de imagen válido (JPG, PNG, WebP o HEIC).'));
      return;
    }

    const objectUrl = URL.createObjectURL(file);
    const img = new Image();

    img.onload = () => {
      try {
        const srcWidth = img.naturalWidth || img.width;
        const srcHeight = img.naturalHeight || img.height;

        if (srcWidth === 0 || srcHeight === 0) {
          throw new Error('La imagen seleccionada está vacía o dañada.');
        }

        const scale = srcWidth > MAX_WIDTH ? MAX_WIDTH / srcWidth : 1;
        const targetWidth = Math.round(srcWidth * scale);
        const targetHeight = Math.round(srcHeight * scale);

        const canvas = document.createElement('canvas');
        canvas.width = targetWidth;
        canvas.height = targetHeight;

        const ctx = canvas.getContext('2d');
        if (!ctx) {
          throw new Error('No se pudo inicializar el lienzo para procesar la imagen.');
        }

        // Fill white background so transparent PNGs convert cleanly to JPEG
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, targetWidth, targetHeight);
        ctx.drawImage(img, 0, 0, targetWidth, targetHeight);

        const base64Jpeg = canvas.toDataURL('image/jpeg', JPEG_QUALITY);
        resolve(base64Jpeg);
      } catch (err) {
        reject(
          err instanceof Error
            ? err
            : new Error('No se pudo comprimir la imagen seleccionada.')
        );
      } finally {
        URL.revokeObjectURL(objectUrl);
      }
    };

    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error('No se pudo leer la imagen seleccionada. Prueba con otro archivo.'));
    };

    img.src = objectUrl;
  });
}
