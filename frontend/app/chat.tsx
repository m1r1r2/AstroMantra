import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { useState } from "react";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { ChipRow } from "@/src/components/ChipRow";
import { BottomTabBar } from "@/src/components/BottomTabBar";
import { EmptyState } from "@/src/components/EmptyState";
import { CALL_HISTORY, CHAT_THREADS } from "@/src/data/chats";
import { colors, fonts, radii } from "@/src/theme";

const TABS = ["Chats", "Calls"] as const;
type Tab = (typeof TABS)[number];

export default function ChatList() {
  const insets = useSafeAreaInsets();
  const [tab, setTab] = useState<Tab>("Chats");

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <Text style={styles.eyebrow}>YOUR CONNECTIONS</Text>
        <Text style={styles.title}>Messages</Text>
      </View>

      <ChipRow options={TABS} value={tab} onChange={setTab} testIDPrefix="messages-tab" />

      {tab === "Chats" ? (
        CHAT_THREADS.length === 0 ? (
          <EmptyState title="No cosmic connections yet" subtitle="Tap a star and start a chat to receive guidance." />
        ) : (
          <FlatList
            data={CHAT_THREADS}
            keyExtractor={(item) => item.id}
            contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 120 + insets.bottom, gap: 4 }}
            renderItem={({ item, index }) => (
              <Pressable testID={`chat-list-item-${index}`} style={styles.row}>
                <View style={styles.avatarWrap}>
                  <Image source={{ uri: item.avatar }} style={styles.avatar} contentFit="cover" />
                  {item.online && <View style={styles.onlineDot} />}
                </View>
                <View style={{ flex: 1 }}>
                  <View style={styles.rowTop}>
                    <Text style={styles.name} numberOfLines={1}>{item.name}</Text>
                    <Text style={styles.time}>{item.time}</Text>
                  </View>
                  <View style={styles.rowBottom}>
                    <Text style={styles.message} numberOfLines={1}>{item.lastMessage}</Text>
                    {item.unread > 0 && (
                      <View style={styles.badge}>
                        <Text style={styles.badgeText}>{item.unread}</Text>
                      </View>
                    )}
                  </View>
                </View>
              </Pressable>
            )}
            ItemSeparatorComponent={() => <View style={styles.separator} />}
          />
        )
      ) : (
        <FlatList
          data={CALL_HISTORY}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 120 + insets.bottom, gap: 4 }}
          renderItem={({ item, index }) => {
            const iconName =
              item.type === "missed"
                ? "call-outline"
                : item.type === "incoming"
                ? "arrow-down-circle-outline"
                : "arrow-up-circle-outline";
            const iconColor =
              item.type === "missed"
                ? colors.error
                : item.type === "incoming"
                ? colors.success
                : colors.gold;
            return (
              <Pressable testID={`call-history-${index}`} style={styles.row}>
                <Image source={{ uri: item.avatar }} style={styles.avatar} contentFit="cover" />
                <View style={{ flex: 1 }}>
                  <Text style={styles.name}>{item.name}</Text>
                  <View style={{ flexDirection: "row", alignItems: "center", gap: 6, marginTop: 4 }}>
                    <Ionicons name={iconName} size={12} color={iconColor} />
                    <Text style={styles.message}>{item.date} · {item.duration}</Text>
                  </View>
                </View>
                <Pressable style={styles.callBtn} testID={`call-redial-${index}`}>
                  <Ionicons name="call" size={16} color={colors.gold} />
                </Pressable>
              </Pressable>
            );
          }}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
        />
      )}
      <BottomTabBar />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  header: { paddingHorizontal: 24, paddingTop: 8, paddingBottom: 4 },
  eyebrow: { fontFamily: fonts.bodyBold, fontSize: 10, color: colors.gold, letterSpacing: 1.8, marginBottom: 4 },
  title: { fontFamily: fonts.heading, fontSize: 28, color: colors.textPrimary },
  row: { flexDirection: "row", alignItems: "center", gap: 14, paddingVertical: 14 },
  avatarWrap: { position: "relative" },
  avatar: { width: 56, height: 56, borderRadius: 28, backgroundColor: colors.surface2 },
  onlineDot: {
    position: "absolute",
    right: 2,
    bottom: 2,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: colors.success,
    borderWidth: 2,
    borderColor: colors.bg,
  },
  rowTop: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  rowBottom: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginTop: 4 },
  name: { fontFamily: fonts.heading, fontSize: 16, color: colors.textPrimary },
  time: { fontFamily: fonts.bodyRegular, fontSize: 11, color: colors.textSecondary },
  message: { flex: 1, fontFamily: fonts.bodyRegular, fontSize: 13, color: colors.textSecondary, marginRight: 10 },
  badge: {
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: colors.gold,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 6,
  },
  badgeText: { color: colors.bg, fontFamily: fonts.bodyBold, fontSize: 11 },
  separator: { height: 1, backgroundColor: colors.border, marginLeft: 70 },
  callBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.surface1,
    borderWidth: 1,
    borderColor: colors.goldBorder,
    alignItems: "center",
    justifyContent: "center",
  },
  _r: { borderRadius: radii.md },
});
