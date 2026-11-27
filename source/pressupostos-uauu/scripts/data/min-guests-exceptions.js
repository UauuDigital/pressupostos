// Excepcions temporals al mínim de convidats que ve del Google Sheet.
// Substitueixen el mínim per a totes les finques i formats al mes indicat.
// Per modificar o retirar una excepció, edita aquesta llista.
const MIN_GUESTS_EXCEPTIONS = [
  { year: 2028, month: 5, minGuests: 80 }, // Maig 2028
];

// `year` i `month` (1-12) són els de la data demanada, no els de la tarifa aplicada.
export function applyMinGuestsException(slot, year, month) {
  if (!slot) return slot;
  const exception = MIN_GUESTS_EXCEPTIONS.find(e => e.year === year && e.month === month);
  return exception ? { ...slot, minGuests: exception.minGuests } : slot;
}
