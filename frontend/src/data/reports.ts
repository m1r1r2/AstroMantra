import type { ComponentProps } from "react";
import type { Ionicons } from "@expo/vector-icons";

export type Report = {
  id: string;
  title: string;
  description: string;
  price: number;
  icon: ComponentProps<typeof Ionicons>["name"];
  tag?: string;
};

export const REPORTS: Report[] = [
  {
    id: "career",
    title: "Career & Profession",
    description: "Decode the cosmic blueprint of your professional path & timing of growth.",
    price: 499,
    icon: "briefcase-outline",
    tag: "Popular",
  },
  {
    id: "wealth",
    title: "Wealth & Finance",
    description: "Money houses, dhana yogas and the right muhurat for investments.",
    price: 599,
    icon: "cash-outline",
  },
  {
    id: "marriage",
    title: "Marriage & Love",
    description: "Timeline of love, life partner traits & doshas with remedies.",
    price: 699,
    icon: "heart-outline",
    tag: "Best Seller",
  },
  {
    id: "health",
    title: "Health & Vitality",
    description: "Planetary effect on your vitality and ayurvedic remedies.",
    price: 449,
    icon: "fitness-outline",
  },
  {
    id: "education",
    title: "Education & Higher Study",
    description: "Best stream, foreign study yoga and timing of milestones.",
    price: 399,
    icon: "school-outline",
  },
  {
    id: "yearly",
    title: "2026 Yearly Forecast",
    description: "Month-by-month transits with personalised guidance & remedies.",
    price: 899,
    icon: "calendar-outline",
    tag: "New",
  },
];
