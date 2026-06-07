import React from "react";
import { useTheme } from "expo-router";
import { Animated, StyleSheet, Text, View, TouchableOpacity } from "react-native";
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
  const { colors: themeColors } = useTheme();
  const colors = themeColors as any;
  const styles = getStyles(colors);
  const storePulse = React.useRef(new Animated.Value(0)).current;

  const isImpulseActive = impulse?.isStreakActiveToday;

  React.useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(storePulse, {
          toValue: 1,
          duration: 780,
          useNativeDriver: true,
        }),
        Animated.timing(storePulse, {
          toValue: 0,
          duration: 780,
          useNativeDriver: true,
        }),
      ]),
    );

    animation.start();
    return () => animation.stop();
  }, [storePulse]);

  const storePulseStyle = {
    opacity: storePulse.interpolate({
      inputRange: [0, 1],
      outputRange: [0.72, 1],
    }),
    transform: [
      {
        scale: storePulse.interpolate({
          inputRange: [0, 1],
          outputRange: [1, 1.12],
        }),
      },
    ],
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        {leftComponent ? leftComponent : (
          <View style={styles.titleContainer}>
            <Text style={styles.title}>Dev<Text style={styles.titleAccent}>vo</Text></Text>
          </View>
        )}

        <View style={styles.statsRow}>
          {/* Impulse (Streak) */}
          <View style={styles.statItem}>
            <Flame 
              size={18} 
              color={isImpulseActive ? colors.warning : colors.mutedText || colors.text} 
              fill={isImpulseActive ? colors.warning : "transparent"}
              style={{ opacity: isImpulseActive ? 1 : 0.3 }}
            />
            <Text style={[
              styles.statText, 
              { color: isImpulseActive ? colors.warning : colors.mutedText || colors.text, opacity: isImpulseActive ? 1 : 0.75 }
            ]}>
              {impulse?.currentStreak || 0}
            </Text>
          </View>

          {/* Stars */}
          <View style={styles.statItem}>
            <Star size={18} color={colors.accent} fill={colors.accent} />
            <Text style={[styles.statText, { color: colors.accent }]}>
              {userLevel?.stars || 0}
            </Text>
          </View>

          {/* Hearts (Clickable to Store) */}
          <TouchableOpacity 
            style={styles.interactiveItem} 
            onPress={() => router.push("/main/store")}
            activeOpacity={0.7}
          >
            <Animated.View style={[styles.iconBadgeContainer, storePulseStyle]}>
              <Heart size={18} color={colors.danger || colors.notification} fill={colors.danger || colors.notification} />
              <View style={[styles.plusBadge, { backgroundColor: colors.danger || colors.notification, borderColor: colors.background }]}>
                <Plus size={8} color="white" strokeWidth={5} />
              </View>
            </Animated.View>
            <Text style={[styles.statText, { color: colors.danger || colors.notification }]}>
              {userProfile?.hearts || 0}
            </Text>
          </TouchableOpacity>

          {/* Bits (Clickable to Store) */}
          <TouchableOpacity 
            style={styles.interactiveItem} 
            onPress={() => router.push("/main/store")}
            activeOpacity={0.7}
          >
            <Animated.View style={[styles.iconBadgeContainer, storePulseStyle]}>
              <Coins size={18} color={colors.warning || colors.accent} />
              <View style={[styles.plusBadge, { backgroundColor: colors.warning || colors.accent, borderColor: colors.background }]}>
                <Plus size={8} color="white" strokeWidth={5} />
              </View>
            </Animated.View>
            <Text style={[styles.statText, { color: colors.warning || colors.accent }]}>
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
      backgroundColor: "transparent",
      paddingTop: 18,
      paddingBottom: 8,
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
    titleAccent: {
      color: colors.accent || colors.primary,
    },
    subtitle: {
      color: colors.text,
      opacity: 0.72,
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
