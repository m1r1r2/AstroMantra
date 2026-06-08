import { Ionicons } from "@expo/vector-icons";
import { useMemo, useState } from "react";
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { AstrologerCard } from "@/src/components/AstrologerCard";
import { BottomTabBar } from "@/src/components/BottomTabBar";
import { ChipRow } from "@/src/components/ChipRow";
import { ASTROLOGER_CATEGORIES, ASTROLOGERS } from "@/src/data/astrologers";
import { colors, fonts, radii } from "@/src/theme";

type Category = (typeof ASTROLOGER_CATEGORIES)[number];

const SORTS = ["Top Rated", "Price: Low", "Price: High", "Experience"] as const;
type Sort = (typeof SORTS)[number];

export default function AstrologersList() {
  const insets = useSafeAreaInsets();
  const [category, setCategory] = useState<Category>("All");
  const [sort, setSort] = useState<Sort>("Top Rated");
  const [query, setQuery] = useState("");

  const items = useMemo(() => {
    const filtered = ASTROLOGERS.filter(
      (a) =>
        (category === "All" || a.category === category) &&
        (query.trim() === "" || a.name.toLowerCase().includes(query.trim().toLowerCase())),
    );
    const sorted = [...filtered];
    if (sort === "Top Rated") sorted.sort((a, b) => b.rating - a.rating);
    if (sort === "Price: Low") sorted.sort((a, b) => a.pricePerMin - b.pricePerMin);
    if (sort === "Price: High") sorted.sort((a, b) => b.pricePerMin - a.pricePerMin);
    if (sort === "Experience") sorted.sort((a, b) => b.experienceYears - a.experienceYears);
    return sorted;
  }, [category, sort, query]);

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.headerWrap}>
        <Text style={styles.eyebrow}>FIND YOUR GUIDE</Text>
        <Text style={styles.title}>Talk to Astrologers</Text>
        <View style={styles.searchBox}>
          <Ionicons name="search" size={16} color={colors.textSecondary} />
          <TextInput
            testID="astrologer-search-input"
            value={query}
            onChangeText={setQuery}
            placeholder="Search by name or skill…"
            placeholderTextColor={colors.textMuted}
            style={styles.searchInput}
          />
        </View>
      </View>

      <ChipRow
        options={ASTROLOGER_CATEGORIES}
        value={category}
        onChange={setCategory}
        testIDPrefix="filter-chip"
      />

      <View style={styles.sortRow}>
        <Text style={styles.resultsText}>
          {items.length} {items.length === 1 ? "astrologer" : "astrologers"}
        </Text>
        <Pressable
          style={styles.sortBtn}
          onPress={() => {
            const next = SORTS[(SORTS.indexOf(sort) + 1) % SORTS.length];
            setSort(next);
          }}
          testID="astrologer-sort-button"
        >
          <Ionicons name="swap-vertical" size={14} color={colors.gold} />
          <Text style={styles.sortText}>{sort}</Text>
        </Pressable>
      </View>

      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{
          paddingHorizontal: 24,
          paddingBottom: 120 + insets.bottom,
          gap: 12,
        }}
        renderItem={({ item, index }) => (
          <AstrologerCard astrologer={item} testID={`astrologer-card-${index}`} />
        )}
      />
      <BottomTabBar />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  headerWrap: { paddingHorizontal: 24, paddingTop: 8, paddingBottom: 16 },
  eyebrow: { fontFamily: fonts.bodyBold, fontSize: 10, color: colors.gold, letterSpacing: 1.8, marginBottom: 4 },
  title: { fontFamily: fonts.heading, fontSize: 28, color: colors.textPrimary },
  searchBox: {
    marginTop: 14,
    height: 48,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingHorizontal: 14,
    backgroundColor: colors.surface1,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  searchInput: { flex: 1, color: colors.textPrimary, fontFamily: fonts.bodyRegular, fontSize: 14, padding: 0 },
  sortRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 24,
    paddingTop: 6,
    paddingBottom: 12,
  },
  resultsText: { fontFamily: fonts.bodyRegular, fontSize: 12, color: colors.textSecondary },
  sortBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: radii.pill,
    borderWidth: 1,
    borderColor: colors.goldBorder,
  },
  sortText: { fontFamily: fonts.bodyBold, fontSize: 12, color: colors.gold },
});
