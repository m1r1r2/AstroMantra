export type Astrologer = {
  id: string;
  name: string;
  avatar: string;
  specialties: string[];
  languages: string[];
  experienceYears: number;
  rating: number;
  reviews: number;
  pricePerMin: number;
  online: boolean;
  live?: boolean;
  about: string;
  category: "Vedic" | "Tarot" | "Numerology" | "Vastu" | "Palmistry";
};

const AVATARS = [
  "https://images.unsplash.com/photo-1725033489648-a819750348eb?w=400",
  "https://images.unsplash.com/photo-1749639002356-7dac5abc8d0c?w=400",
  "https://images.unsplash.com/photo-1497487231007-0a45e7b4b68a?w=400",
  "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400",
  "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400",
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400",
];

export const ASTROLOGERS: Astrologer[] = [
  {
    id: "a1",
    name: "Pandit Arjun Sharma",
    avatar: AVATARS[0],
    specialties: ["Vedic", "Marriage", "Career"],
    languages: ["Hindi", "English", "Sanskrit"],
    experienceYears: 18,
    rating: 4.9,
    reviews: 2480,
    pricePerMin: 32,
    online: true,
    live: true,
    category: "Vedic",
    about:
      "A devoted Vedic astrologer guiding clients through career, relationships, and life path using parashari and KP systems.",
  },
  {
    id: "a2",
    name: "Acharya Meera Kapoor",
    avatar: AVATARS[1],
    specialties: ["Tarot", "Love", "Healing"],
    languages: ["English", "Hindi"],
    experienceYears: 11,
    rating: 4.8,
    reviews: 1820,
    pricePerMin: 25,
    online: true,
    category: "Tarot",
    about:
      "Tarot reader & energy healer. Specialises in love compatibility, soulmate readings and chakra alignment.",
  },
  {
    id: "a3",
    name: "Dr. Rohan Vyas",
    avatar: AVATARS[2],
    specialties: ["Numerology", "Business"],
    languages: ["English", "Gujarati"],
    experienceYears: 22,
    rating: 4.7,
    reviews: 3100,
    pricePerMin: 40,
    online: false,
    category: "Numerology",
    about:
      "PhD in Vedic numerology. Helps clients align names, dates and business launches with cosmic vibrations.",
  },
  {
    id: "a4",
    name: "Guru Lakshmi Iyer",
    avatar: AVATARS[3],
    specialties: ["Vastu", "Home", "Office"],
    languages: ["Tamil", "English", "Hindi"],
    experienceYears: 15,
    rating: 4.9,
    reviews: 1540,
    pricePerMin: 28,
    online: true,
    category: "Vastu",
    about:
      "Vastu consultant blending traditional sastra with modern architecture for harmonious living spaces.",
  },
  {
    id: "a5",
    name: "Pandit Karan Joshi",
    avatar: AVATARS[4],
    specialties: ["Vedic", "Finance"],
    languages: ["Hindi", "Marathi"],
    experienceYears: 9,
    rating: 4.6,
    reviews: 820,
    pricePerMin: 18,
    online: true,
    live: true,
    category: "Vedic",
    about: "Young Vedic scholar focused on financial astrology and muhurat selection.",
  },
  {
    id: "a6",
    name: "Tara Devi",
    avatar: AVATARS[5],
    specialties: ["Palmistry", "Tarot"],
    languages: ["English", "Bengali"],
    experienceYears: 13,
    rating: 4.8,
    reviews: 2210,
    pricePerMin: 30,
    online: false,
    category: "Palmistry",
    about:
      "Reads the lines of your palms with intuitive tarot pulls to reveal life's hidden chapters.",
  },
];

export const ASTROLOGER_CATEGORIES = ["All", "Vedic", "Tarot", "Numerology", "Vastu", "Palmistry"] as const;
