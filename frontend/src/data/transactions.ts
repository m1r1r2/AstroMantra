export type Transaction = {
  id: string;
  title: string;
  date: string;
  amount: number; // negative = debit
  type: "recharge" | "chat" | "call" | "report";
};

export const TRANSACTIONS: Transaction[] = [
  { id: "t1", title: "Wallet Recharge", date: "Feb 12, 2026", amount: 500, type: "recharge" },
  { id: "t2", title: "Chat with Acharya Meera", date: "Feb 11, 2026", amount: -125, type: "chat" },
  { id: "t3", title: "Career Report", date: "Feb 09, 2026", amount: -499, type: "report" },
  { id: "t4", title: "Call with Pandit Arjun", date: "Feb 07, 2026", amount: -192, type: "call" },
  { id: "t5", title: "Wallet Recharge", date: "Feb 01, 2026", amount: 1000, type: "recharge" },
  { id: "t6", title: "Chat with Tara Devi", date: "Jan 28, 2026", amount: -90, type: "chat" },
];
