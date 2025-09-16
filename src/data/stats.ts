export interface Stat {
  id: number;
  label: string;
  value: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
}

export const stats: Stat[] = [
  {
    id: 1,
    label: "Tonnes produites annuellement",
    value: 450,
    suffix: "T",
    duration: 2.5
  },
  {
    id: 2,
    label: "Années d'expertise",
    value: 35,
    duration: 3
  },
  {
    id: 3,
    label: "Partenaires restaurateurs",
    value: 120,
    suffix: "+",
    duration: 2
  },
  {
    id: 4,
    label: "Emplois locaux créés",
    value: 42,
    duration: 2.8
  }
];

export interface ChartData {
  name: string;
  value: number;
  color: string;
}

export const productionData: ChartData[] = [
  { name: "Produits frais", value: 45, color: "#0088FE" },
  { name: "Produits fumés", value: 30, color: "#00C49F" },
  { name: "Préparations", value: 15, color: "#FFBB28" },
  { name: "Spécialités", value: 10, color: "#FF8042" }
];

export const salesData = [
  { name: "Jan", ventes: 42000, previsions: 38000 },
  { name: "Fév", ventes: 52000, previsions: 43000 },
  { name: "Mar", ventes: 58000, previsions: 50000 },
  { name: "Avr", ventes: 75000, previsions: 67000 },
  { name: "Mai", ventes: 82000, previsions: 78000 },
  { name: "Jui", ventes: 90000, previsions: 85000 }
];
