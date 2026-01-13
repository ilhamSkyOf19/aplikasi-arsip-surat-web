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

// get start month
export function getStartOfCurrentMonth(): Date {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), 1, 0, 0, 0, 0);
}

// get end month
export function getEndOfCurrentMonth(): Date {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth() + 1, 1, 0, 0, 0, 0);
}
