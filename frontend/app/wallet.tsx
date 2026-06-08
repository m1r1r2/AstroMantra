import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Button } from "@/src/components/Button";
import { ScreenHeader } from "@/src/components/ScreenHeader";
import { TRANSACTIONS } from "@/src/data/transactions";
import { colors, fonts, radii } from "@/src/theme";

const PRESETS = [100, 250, 500, 1000, 2500, 5000];

export default function Wallet() {
  const insets = useSafeAreaInsets();
  const [amount, setAmount] = useState<number>(500);

  return (
    <View style={styles.container}>
      <ScreenHeader title="Wallet" />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 48 + insets.bottom }}
      >
        {/* Balance card */}
        <View style={styles.balanceCard} testID="wallet-balance-card">
          <LinearGradient
            colors={["#3B265E", "#23153A"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={StyleSheet.absoluteFillObject}
          />
          <View style={styles.balTop}>
            <View>
              <Text style={styles.balLabel}>AVAILABLE BALANCE</Text>
              <Text style={styles.balAmount}>₹ 1,250.00</Text>
              <Text style={styles.balHint}>≈ 39 mins of chat</Text>
            </View>
            <View style={styles.balIconWrap}>
              <MaterialCommunityIcons name="wallet" size={24} color={colors.gold} />
            </View>
          </View>
          <View style={styles.balActions}>
            <Pressable style={styles.balAction} testID="wallet-history-button">
              <Ionicons name="time-outline" size={14} color={colors.gold} />
              <Text style={styles.balActionText}>History</Text>
            </Pressable>
            <Pressable style={styles.balAction} testID="wallet-redeem-button">
              <Ionicons name="gift-outline" size={14} color={colors.gold} />
              <Text style={styles.balActionText}>Redeem</Text>
            </Pressable>
          </View>
        </View>

        {/* Quick recharge */}
        <Text style={styles.sectionTitle}>Quick Recharge</Text>
        <View style={styles.presetGrid}>
          {PRESETS.map((p) => {
            const active = amount === p;
            return (
              <Pressable
                key={p}
                style={[styles.preset, active && styles.presetActive]}
                onPress={() => setAmount(p)}
                testID={`wallet-preset-${p}`}
              >
                <Text style={[styles.presetText, active && { color: colors.bg }]}>₹{p}</Text>
                {p === 500 && (
                  <Text style={[styles.presetBonus, active && { color: colors.bg }]}>+5% extra</Text>
                )}
              </Pressable>
            );
          })}
        </View>

        <Button
          testID="wallet-recharge-button"
          title={`Recharge ₹${amount}`}
          onPress={() => {}}
          style={{ marginTop: 16 }}
          rightIcon={<Ionicons name="arrow-forward" size={16} color={colors.bg} />}
        />

        {/* Transactions */}
        <Text style={[styles.sectionTitle, { marginTop: 28 }]}>Recent Transactions</Text>
        <View style={styles.txList} testID="wallet-transaction-list">
          {TRANSACTIONS.map((t, i) => {
            const credit = t.amount > 0;
            const icon =
              t.type === "recharge"
                ? "arrow-down-circle"
                : t.type === "chat"
                ? "chatbubbles"
                : t.type === "call"
                ? "call"
                : "document-text";
            return (
              <View
                key={t.id}
                style={[styles.txRow, i < TRANSACTIONS.length - 1 && styles.txRowBorder]}
                testID={`wallet-transaction-${t.id}`}
              >
                <View style={[styles.txIcon, credit && { backgroundColor: "rgba(3,218,198,0.15)" }]}>
                  <Ionicons
                    name={icon}
                    size={16}
                    color={credit ? colors.success : colors.gold}
                  />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.txTitle}>{t.title}</Text>
                  <Text style={styles.txDate}>{t.date}</Text>
                </View>
                <Text style={[styles.txAmount, credit ? styles.txCredit : styles.txDebit]}>
                  {credit ? "+" : "-"}₹{Math.abs(t.amount)}
                </Text>
              </View>
            );
          })}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  balanceCard: {
    overflow: "hidden",
    borderRadius: radii.lg,
    padding: 20,
    borderWidth: 1,
    borderColor: colors.goldBorder,
    marginTop: 12,
  },
  balTop: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start" },
  balLabel: { fontFamily: fonts.bodyBold, fontSize: 11, color: colors.gold, letterSpacing: 1.5 },
  balAmount: { fontFamily: fonts.heading, fontSize: 36, color: colors.textPrimary, marginTop: 6 },
  balHint: { fontFamily: fonts.bodyRegular, fontSize: 11, color: colors.textSecondary, marginTop: 2 },
  balIconWrap: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.goldDim,
    borderWidth: 1,
    borderColor: colors.goldBorder,
    alignItems: "center",
    justifyContent: "center",
  },
  balActions: { flexDirection: "row", gap: 10, marginTop: 18 },
  balAction: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: radii.pill,
    backgroundColor: "rgba(212, 175, 55, 0.1)",
    borderWidth: 1,
    borderColor: colors.goldBorder,
  },
  balActionText: { fontFamily: fonts.bodyBold, fontSize: 12, color: colors.gold },
  sectionTitle: {
    fontFamily: fonts.bodyBold,
    fontSize: 11,
    color: colors.gold,
    letterSpacing: 1.5,
    marginTop: 24,
    marginBottom: 12,
    textTransform: "uppercase",
  },
  presetGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  preset: {
    width: "31.5%",
    paddingVertical: 16,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface1,
    alignItems: "center",
    gap: 2,
  },
  presetActive: { backgroundColor: colors.gold, borderColor: colors.gold },
  presetText: { fontFamily: fonts.heading, fontSize: 18, color: colors.textPrimary },
  presetBonus: { fontFamily: fonts.bodyBold, fontSize: 9, color: colors.gold, letterSpacing: 0.5 },
  txList: {
    backgroundColor: colors.surface1,
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: "hidden",
  },
  txRow: { flexDirection: "row", alignItems: "center", gap: 12, padding: 14 },
  txRowBorder: { borderBottomWidth: 1, borderBottomColor: colors.border },
  txIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.goldDim,
    alignItems: "center",
    justifyContent: "center",
  },
  txTitle: { fontFamily: fonts.bodyBold, fontSize: 13, color: colors.textPrimary },
  txDate: { fontFamily: fonts.bodyRegular, fontSize: 11, color: colors.textSecondary, marginTop: 2 },
  txAmount: { fontFamily: fonts.bodyBold, fontSize: 14 },
  txCredit: { color: colors.success },
  txDebit: { color: colors.textPrimary },
});
