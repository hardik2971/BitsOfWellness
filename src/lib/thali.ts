/** Food items on /images/hero-thali.webp, with hotspot positions (% of the square photo). */
export type ThaliItem = {
  name: string;
  portion: string;
  kcal: number;
  protein: number;
  x: number;
  y: number;
};

export const thaliItems: ThaliItem[] = [
  { name: "Moong dal", portion: "1 katori (150 ml)", kcal: 105, protein: 7, x: 39.5, y: 14 },
  { name: "Paneer curry", portion: "½ katori, 50 g paneer", kcal: 140, protein: 8, x: 75, y: 24 },
  { name: "Mixed sabzi and salad", portion: "Half the plate", kcal: 95, protein: 3, x: 23, y: 41.5 },
  { name: "Curd", portion: "½ katori (100 g)", kcal: 50, protein: 3, x: 85, y: 48.5 },
  { name: "Whole-wheat rotis", portion: "2 rotis", kcal: 170, protein: 6, x: 52.5, y: 60 },
  { name: "Brown rice", portion: "½ cup cooked", kcal: 110, protein: 3, x: 73, y: 72 },
];

export const thaliTotals = thaliItems.reduce(
  (t, i) => ({ kcal: t.kcal + i.kcal, protein: t.protein + i.protein }),
  { kcal: 0, protein: 0 },
);
