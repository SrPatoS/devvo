import React from "react";
import { View, StyleSheet } from "react-native";
import { Skeleton } from "./skeleton.component";
import { useTheme } from "@react-navigation/native";

export function ProfileSkeleton() {
  const { colors } = useTheme();
  
  return (
    <View style={styles.container}>
      {/* Avatar */}
      <View style={styles.header}>
        <Skeleton width={100} height={100} borderRadius={50} style={styles.avatar} />
        <Skeleton width={150} height={24} style={styles.name} />
        <Skeleton width={100} height={16} style={styles.username} />
        <Skeleton width={200} height={14} style={styles.bio} />
        <Skeleton width={120} height={40} borderRadius={20} style={styles.button} />
      </View>

      {/* Stats Cards */}
      <View style={styles.statsContainer}>
        <View style={[styles.statCard, { backgroundColor: colors.card }]}>
          <Skeleton width={40} height={40} borderRadius={20} />
          <Skeleton width={60} height={12} style={styles.mt8} />
          <Skeleton width={40} height={28} style={styles.mt4} />
        </View>
        <View style={[styles.statCard, { backgroundColor: colors.card }]}>
          <Skeleton width={40} height={40} borderRadius={20} />
          <Skeleton width={60} height={12} style={styles.mt8} />
          <Skeleton width={40} height={28} style={styles.mt4} />
        </View>
      </View>

      {/* Daily Goal Section */}
      <View style={[styles.section, { backgroundColor: colors.card }]}>
        <View style={styles.sectionHeader}>
          <Skeleton width={20} height={20} borderRadius={10} />
          <Skeleton width={100} height={16} style={styles.ml8} />
        </View>
        <Skeleton width="100%" height={12} style={styles.mt12} />
        <Skeleton width="100%" height={8} borderRadius={4} style={styles.mt8} />
      </View>

      {/* Weekly Activity Section */}
      <View style={[styles.section, { backgroundColor: colors.card }]}>
        <View style={styles.sectionHeader}>
          <Skeleton width={20} height={20} borderRadius={10} />
          <Skeleton width={140} height={16} style={styles.ml8} />
        </View>
        <View style={styles.chartContainer}>
          {[...Array(7)].map((_, i) => (
            <Skeleton key={i} width={30} height={80} borderRadius={4} />
          ))}
        </View>
      </View>

      {/* Achievements Section */}
      <View style={[styles.section, { backgroundColor: colors.card }]}>
        <View style={styles.sectionHeader}>
          <Skeleton width={20} height={20} borderRadius={10} />
          <Skeleton width={100} height={16} style={styles.ml8} />
        </View>
        <View style={styles.achievementsGrid}>
          {[...Array(6)].map((_, i) => (
            <Skeleton key={i} width={90} height={90} borderRadius={12} />
          ))}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  header: {
    alignItems: "center",
    paddingVertical: 20,
    gap: 8,
  },
  avatar: {
    marginBottom: 8,
  },
  name: {
    marginTop: 4,
  },
  username: {
    marginTop: 4,
  },
  bio: {
    marginTop: 8,
  },
  button: {
    marginTop: 12,
  },
  statsContainer: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 20,
  },
  statCard: {
    flex: 1,
    borderRadius: 16,
    padding: 16,
    alignItems: "center",
    gap: 8,
  },
  section: {
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  chartContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
    height: 120,
    marginTop: 8,
  },
  achievementsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  mt4: {
    marginTop: 4,
  },
  mt8: {
    marginTop: 8,
  },
  mt12: {
    marginTop: 12,
  },
  ml8: {
    marginLeft: 8,
  },
});
