export type ChatThread = {
  id: string;
  astrologerId: string;
  name: string;
  avatar: string;
  lastMessage: string;
  time: string;
  unread: number;
  online: boolean;
};

export const CHAT_THREADS: ChatThread[] = [
  {
    id: "c1",
    astrologerId: "a1",
    name: "Pandit Arjun Sharma",
    avatar: "https://images.unsplash.com/photo-1725033489648-a819750348eb?w=200",
    lastMessage: "Your Saturn transit is favourable next month…",
    time: "2m ago",
    unread: 2,
    online: true,
  },
  {
    id: "c2",
    astrologerId: "a2",
    name: "Acharya Meera Kapoor",
    avatar: "https://images.unsplash.com/photo-1749639002356-7dac5abc8d0c?w=200",
    lastMessage: "I will pull a tarot spread for your career.",
    time: "1h ago",
    unread: 0,
    online: true,
  },
  {
    id: "c3",
    astrologerId: "a4",
    name: "Guru Lakshmi Iyer",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200",
    lastMessage: "Place the kalash in the north-east corner.",
    time: "Yesterday",
    unread: 0,
    online: false,
  },
];

export type CallEntry = {
  id: string;
  astrologerId: string;
  name: string;
  avatar: string;
  duration: string;
  date: string;
  type: "incoming" | "outgoing" | "missed";
};

export const CALL_HISTORY: CallEntry[] = [
  {
    id: "h1",
    astrologerId: "a1",
    name: "Pandit Arjun Sharma",
    avatar: "https://images.unsplash.com/photo-1725033489648-a819750348eb?w=200",
    duration: "06:12",
    date: "Today, 11:24 AM",
    type: "outgoing",
  },
  {
    id: "h2",
    astrologerId: "a3",
    name: "Dr. Rohan Vyas",
    avatar: "https://images.unsplash.com/photo-1497487231007-0a45e7b4b68a?w=200",
    duration: "—",
    date: "Yesterday, 7:10 PM",
    type: "missed",
  },
  {
    id: "h3",
    astrologerId: "a2",
    name: "Acharya Meera Kapoor",
    avatar: "https://images.unsplash.com/photo-1749639002356-7dac5abc8d0c?w=200",
    duration: "12:48",
    date: "Feb 10, 2026",
    type: "incoming",
  },
];
