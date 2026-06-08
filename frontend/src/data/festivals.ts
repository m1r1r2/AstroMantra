export type Festival = {
  id: string;
  name: string;
  date: string;
  description: string;
  image: string;
};

export const FESTIVALS: Festival[] = [
  {
    id: "f1",
    name: "Maha Shivratri",
    date: "Feb 26, 2026",
    description: "Night of cosmic awakening. Special remedies & puja muhurat inside.",
    image: "https://images.pexels.com/photos/27977090/pexels-photo-27977090.jpeg?w=800",
  },
  {
    id: "f2",
    name: "Holi · Festival of Colours",
    date: "Mar 13, 2026",
    description: "Cleanse karmic debts. Auspicious time to begin new ventures.",
    image: "https://images.pexels.com/photos/7952546/pexels-photo-7952546.jpeg?w=800",
  },
];
