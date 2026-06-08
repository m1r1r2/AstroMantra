import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { REPORTS, Report } from "@/src/data/reports";
import { BottomTabBar } from "@/src/components/BottomTabBar";
import { colors, fonts, radii } from "@/src/theme";

export default function ReportsScreen() {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <Text style={styles.eyebrow}>DETAILED INSIGHTS</Text>
        <Text style={styles.title}>Astro Reports</Text>
        <Text style={styles.subtitle}>
          Hand-curated PDF reports prepared by senior astrologers within 24 hours.
        </Text>
      </View>

      <FlatList
        data={REPORTS}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={{ gap: 12 }}
        contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 120 + insets.bottom, gap: 12 }}
        renderItem={({ item }) => <ReportCard report={item} />}
      />
      <BottomTabBar />
    </View>
  );
}

function ReportCard({ report }: { report: Report }) {
  return (
    <View style={styles.card} testID={`report-card-${report.id}`}>
      <LinearGradient
        colors={[colors.surface2, colors.surface1]}
        style={StyleSheet.absoluteFillObject}
      />
      {report.tag ? (
        <View style={styles.tag}>
          <Text style={styles.tagText}>{report.tag}</Text>
        </View>
      ) : null}
      <View style={styles.iconWrap}>
        <Ionicons name={report.icon} size={24} color={colors.gold} />
      </View>
      <Text style={styles.cardTitle}>{report.title}</Text>
      <Text style={styles.cardDesc} numberOfLines={3}>{report.description}</Text>
      <View style={styles.cardFooter}>
        <View>
          <Text style={styles.priceLabel}>Starts at</Text>
          <Text style={styles.price}>₹{report.price}</Text>
        </View>
        <Pressable style={styles.buyBtn} testID={`report-buy-${report.id}`}>
          <Text style={styles.buyText}>Buy</Text>
          <Ionicons name="arrow-forward" size={12} color={colors.gold} />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  header: { paddingHorizontal: 24, paddingTop: 8, paddingBottom: 18 },
  eyebrow: { fontFamily: fonts.bodyBold, fontSize: 10, color: colors.gold, letterSpacing: 1.8, marginBottom: 4 },
  title: { fontFamily: fonts.heading, fontSize: 28, color: colors.textPrimary },
  subtitle: { fontFamily: fonts.bodyRegular, fontSize: 13, color: colors.textSecondary, marginTop: 6, lineHeight: 20 },
  card: {
    flex: 1,
    minHeight: 240,
    padding: 16,
    borderRadius: radii.lg,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: colors.goldBorder,
    backgroundColor: colors.surface1,
    gap: 10,
  },
  iconWrap: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.goldDim,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 4,
  },
  cardTitle: { fontFamily: fonts.heading, fontSize: 16, color: colors.textPrimary },
  cardDesc: { fontFamily: fonts.bodyRegular, fontSize: 12, color: colors.textSecondary, lineHeight: 18, flex: 1 },
  cardFooter: { flexDirection: "row", alignItems: "flex-end", justifyContent: "space-between", marginTop: 6 },
  priceLabel: { fontFamily: fonts.bodyRegular, fontSize: 10, color: colors.textSecondary },
  price: { fontFamily: fonts.heading, fontSize: 18, color: colors.gold },
  buyBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: radii.pill,
    borderWidth: 1,
    borderColor: colors.gold,
  },
  buyText: { fontFamily: fonts.bodyBold, fontSize: 12, color: colors.gold },
  tag: {
    position: "absolute",
    top: 12,
    right: 12,
    backgroundColor: colors.gold,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  tagText: { fontFamily: fonts.bodyBold, fontSize: 9, color: colors.bg, letterSpacing: 0.5 },
});
