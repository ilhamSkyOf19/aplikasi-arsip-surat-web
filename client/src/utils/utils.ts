export const formatDateID = (date: Date): string => {
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
};

// slice text
export const sliceText = (text: string, slice: number): string => {
  if (text.length > slice) {
    return text.slice(0, slice).concat("...");
  } else {
    return text;
  }
};
