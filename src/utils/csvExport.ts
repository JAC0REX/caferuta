import type { CafePlace } from '../types';

const FORMULA_PREFIX_REGEX = /^[=+\-@\t\r]/;

function sanitizeCsvFormula(value: string): string {
  if (FORMULA_PREFIX_REGEX.test(value)) {
    return `'${value}`;
  }
  return value;
}

function escapeCsvField(rawValue: string): string {
  const safeValue = sanitizeCsvFormula(rawValue);
  if (/[",\r\n]/.test(safeValue)) {
    return `"${safeValue.replace(/"/g, '""')}"`;
  }
  return safeValue;
}

export function buildPlacesCsv(places: CafePlace[]): string {
  const headers = ['Nombre', 'Descripción', 'Calificación'];
  const rows: string[] = [headers.map(escapeCsvField).join(',')];

  for (const place of places) {
    const row = [
      escapeCsvField(place.name),
      escapeCsvField(place.description),
      escapeCsvField(String(place.rating)),
    ];
    rows.push(row.join(','));
  }

  return `\uFEFF${rows.join('\r\n')}`;
}

export function downloadPlacesCsv(places: CafePlace[]): void {
  const csvContent = buildPlacesCsv(places);
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', 'caferuta-lugares.csv');
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  URL.revokeObjectURL(url);
}
