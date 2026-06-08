import type { ComponentProps } from "react";
import type { Ionicons } from "@expo/vector-icons";

export type Service = {
  id: string;
  label: string;
  icon: ComponentProps<typeof Ionicons>["name"];
  route: string;
  caption: string;
};

export const SERVICES: Service[] = [
  { id: "chat", label: "Chat", icon: "chatbubbles-outline", route: "/chat", caption: "Live Astrologers" },
  { id: "call", label: "Call", icon: "call-outline", route: "/call", caption: "Talk now" },
  { id: "kundali", label: "Kundali", icon: "planet-outline", route: "/kundali", caption: "Your birth chart" },
  { id: "match", label: "Match", icon: "heart-outline", route: "/match-making", caption: "Compatibility" },
  { id: "reports", label: "Reports", icon: "document-text-outline", route: "/reports", caption: "Detailed insights" },
  { id: "live", label: "Live", icon: "videocam-outline", route: "/call", caption: "Streaming now" },
];
