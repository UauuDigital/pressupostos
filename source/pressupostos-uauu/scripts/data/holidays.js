// Festius que fan que el dia anterior es tarifiqui com un dissabte.
// Format: [mes (1-12), dia]
const HOLIDAYS = [
  [1, 1],    // Cap d'Any
  [1, 6],    // Reis
  [5, 1],    // Dia del Treball
  [6, 24],   // Sant Joan
  [8, 15],   // L'Assumpció
  [9, 11],   // Diada
  [10, 12],  // Hispanitat
  [11, 1],   // Tots Sants
  [12, 6],   // Constitució
  [12, 8],   // Immaculada
  [12, 25],  // Nadal
  [12, 26],  // Sant Esteve
];

// Accepta 'YYYY-MM-DD'. Mira si l'endemà és festiu (Date gestiona el canvi de mes/any).
export function isHolidayEve(date) {
  if (!date) return false;
  const d = new Date(date + 'T12:00:00');
  if (Number.isNaN(d.getTime())) return false;
  d.setDate(d.getDate() + 1);
  const month = d.getMonth() + 1, day = d.getDate();
  return HOLIDAYS.some(([m, dd]) => m === month && dd === day);
}

// Dia de la setmana (0-6) que s'ha d'usar per a la tarifa: les vigílies de festiu compten com a dissabte (6).
export function getPricingDow(date) {
  const d = new Date(date + 'T12:00:00');
  return isHolidayEve(date) ? 6 : d.getDay();
}
