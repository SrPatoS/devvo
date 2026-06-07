import React from "react";
import { useTheme } from "expo-router";
import { StyleSheet, Text, View, TouchableOpacity } from "react-native";
import { Flame, Star, Coins, Heart, Plus } from "lucide-react-native";
import { useRouter } from "expo-router";

import { useUserLevel } from "@/hooks/use-user-level";
import { useImpulse } from "@/hooks/use-impulse";
import { useUserProfile } from "@/hooks/use-user-profile";

export const HeaderComponent = ({ leftComponent, hideSubtitle }: { leftComponent?: React.ReactNode, hideSubtitle?: boolean } = {}) => {
  const router = useRouter();
  const { data: userLevel } = useUserLevel();
  const { data: userProfile } = useUserProfile();
  const { data: impulse } = useImpulse();
  const { colors } = useTheme();
  const styles = getStyles(colors);

  const isImpulseActive = impulse?.isStreakActiveToday;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        {leftComponent ? leftComponent : (
          <View style={styles.titleContainer}>
            <Text style={styles.title}>Devvo</Text>
          </View>
        )}

        <View style={styles.statsRow}>
          {/* Impulse (Streak) */}
          <View style={styles.statItem}>
            <Flame 
              size={18} 
              color={isImpulseActive ? "#FF9500" : colors.text} 
              fill={isImpulseActive ? "#FF9500" : "transparent"}
              style={{ opacity: isImpulseActive ? 1 : 0.3 }}
            />
            <Text style={[
              styles.statText, 
              { color: isImpulseActive ? "#FF9500" : colors.text, opacity: isImpulseActive ? 1 : 0.5 }
            ]}>
              {impulse?.currentStreak || 0}
            </Text>
          </View>

          {/* Stars */}
          <View style={styles.statItem}>
            <Star size={18} color="#FFD700" fill="#FFD700" />
            <Text style={[styles.statText, { color: "#FFD700" }]}>
              {userLevel?.stars || 0}
            </Text>
          </View>

          {/* Hearts (Clickable to Store) */}
          <TouchableOpacity 
            style={styles.interactiveItem} 
            onPress={() => router.push("/main/store")}
            activeOpacity={0.7}
          >
            <View style={styles.iconBadgeContainer}>
              <Heart size={18} color="#FF6B6B" fill="#FF6B6B" />
              <View style={[styles.plusBadge, { backgroundColor: "#FF6B6B", borderColor: colors.background }]}>
                <Plus size={8} color="white" strokeWidth={5} />
              </View>
            </View>
            <Text style={[styles.statText, { color: "#FF6B6B" }]}>
              {userProfile?.hearts || 0}
            </Text>
          </TouchableOpacity>

          {/* Bits (Clickable to Store) */}
          <TouchableOpacity 
            style={styles.interactiveItem} 
            onPress={() => router.push("/main/store")}
            activeOpacity={0.7}
          >
            <View style={styles.iconBadgeContainer}>
              <Coins size={18} color="#FFA500" />
              <View style={[styles.plusBadge, { backgroundColor: "#FFA500", borderColor: colors.background }]}>
                <Plus size={8} color="white" strokeWidth={5} />
              </View>
            </View>
            <Text style={[styles.statText, { color: "#FFA500" }]}>
              {userProfile?.points || 0}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
      {!hideSubtitle && (
        <Text style={styles.subtitle}>
          Nível {userLevel?.level} - {userLevel?.levelTitle}
        </Text>
      )}
    </View>
  );
};

const getStyles = (colors: Record<string, any>) =>
  StyleSheet.create({
    container: {
      backgroundColor: colors.background,
      paddingTop: 20,
      paddingBottom: 10,
    },
    header: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 4,
    },
    titleContainer: {
      flexDirection: "row",
      alignItems: "center",
      gap: 8,
    },
    title: {
      color: colors.text,
      fontSize: 24,
      fontFamily: "SpaceGroteskBold",
    },
    subtitle: {
      color: colors.text,
      opacity: 0.7,
      fontSize: 16,
      fontFamily: "InterMedium",
    },
    statsRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: 10,
    },
    statItem: {
      flexDirection: "row",
      alignItems: "center",
      gap: 4,
    },
    interactiveItem: {
      flexDirection: "row",
      alignItems: "center",
      gap: 4,
      paddingVertical: 4,
    },
    iconBadgeContainer: {
      position: 'relative',
      marginRight: 2,
    },
    plusBadge: {
      position: 'absolute',
      top: -4,
      right: -6,
      borderRadius: 6,
      width: 12,
      height: 12,
      justifyContent: "center",
      alignItems: "center",
      borderWidth: 1.5,
    },
    statText: {
      fontSize: 16,
      fontFamily: "SpaceGroteskBold",
    },
  });
