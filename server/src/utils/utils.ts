export function getStartOfToday() {
  const d = new Date();
  d.setHours(0, 0, 0, 0); // mulai 00:00:00
  return d;
}

export function getEndOfToday() {
  const d = new Date();
  d.setHours(23, 59, 59, 999); // akhir 23:59:59.999
  return d;
}
