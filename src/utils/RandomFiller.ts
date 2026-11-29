export const randomColorGen = () =>
  "#" +
  Math.floor(Math.random() * 16777215)
    .toString(16)
    .padStart(6, "0");

export const validCircles = ["doubleRing", "smallRing", "bigRing"] as const;
export const randomIndexGen = () =>
  Math.floor(Math.random() * validCircles.length);
export const generateRandomNumber = () => Math.floor(Math.random() * 4) + 1;
