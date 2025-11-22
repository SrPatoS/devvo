import React from "react";
import { View, StyleSheet } from "react-native";
import { Skeleton } from "./skeleton.component";
import { useTheme } from "@react-navigation/native";

export function RankingSkeleton() {
  const { colors } = useTheme();
  
  return (
    <View style={styles.container}>
      {/* League Header */}
      <View style={[styles.leagueCard, { backgroundColor: colors.card }]}>
        <Skeleton width={80} height={80} borderRadius={40} style={styles.badge} />
        <Skeleton width={150} height={24} style={styles.mt12} />
        <Skeleton width={200} height={14} style={styles.mt4} />
        <Skeleton width="100%" height={8} borderRadius={4} style={styles.mt16} />
        <Skeleton width={120} height={14} style={styles.mt8} />
      </View>

      {/* Rankings List */}
      <View style={[styles.section, { backgroundColor: colors.card }]}>
        <Skeleton width={100} height={20} style={styles.mb16} />
        {[...Array(10)].map((_, i) => (
          <View key={i} style={styles.rankItem}>
            <Skeleton width={30} height={30} borderRadius={15} />
            <Skeleton width={40} height={40} borderRadius={20} style={styles.ml12} />
            <View style={styles.rankInfo}>
              <Skeleton width={120} height={16} />
              <Skeleton width={60} height={12} style={styles.mt4} />
            </View>
            <Skeleton width={50} height={16} />
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
  },
  leagueCard: {
    borderRadius: 20,
    padding: 24,
    alignItems: "center",
    marginBottom: 16,
  },
  badge: {
    marginBottom: 8,
  },
  section: {
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
  },
  rankItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  rankInfo: {
    flex: 1,
    marginLeft: 12,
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
  mt16: {
    marginTop: 16,
  },
  ml12: {
    marginLeft: 12,
  },
  mb16: {
    marginBottom: 16,
  },
});
