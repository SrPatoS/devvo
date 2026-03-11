import { useTheme } from "@react-navigation/native";
import { CheckCircle2, ChevronLeft, Zap } from "lucide-react-native";
import React from "react";
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useLocalSearchParams, useRouter } from "expo-router";

import { useReferences } from "@/hooks/use-references";
import { useSandboxChallenges } from "@/hooks/use-sandbox-challenges";

export default function ChallengeListScreen() {
  const { colors } = useTheme();
  const styles = getStyles(colors);
  const router = useRouter();
  const { languageId, languageName } = useLocalSearchParams();

  const { data: challenges, isLoading } = useSandboxChallenges(
    (languageName as string)?.toLowerCase(),
  );
  const { data: references } = useReferences();

  const getDifficultyName = (id: string) => {
    return (
      references?.difficulties.find((d) => d.id === id)?.title || "Desconhecido"
    );
  };

  const handleChallengePress = (challenge: any) => {
    router.push({
      pathname: "/main/sandbox/session",
      params: {
        challengeId: challenge._id,
        challengeTitle: challenge.title,
        languageId,
        languageName,
        points: challenge.points,
        initialCode: challenge.initialCode,
      },
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backButton}
        >
          <ChevronLeft color={colors.text} size={24} />
        </TouchableOpacity>
        <Text style={styles.title}>{languageName || "Desafios"}</Text>
        <View style={{ width: 24 }} />
      </View>

      {isLoading ? (
        <View
          style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
        >
          <ActivityIndicator size="large" color={colors.primary} />
        </View>
      ) : (
        <FlatList
          data={challenges}
          keyExtractor={(item) => item._id}
          contentContainerStyle={styles.listContent}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.card}
              activeOpacity={0.7}
              onPress={() => handleChallengePress(item)}
            >
              <View
                style={[
                  styles.iconContainer,
                  { backgroundColor: colors.primary + "20" },
                ]}
              >
                <Zap color={colors.primary} size={24} />
              </View>
              <View style={styles.cardInfo}>
                <View
                  style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <Text style={styles.cardTitle}>{item.title}</Text>
                  {item.isCompleted && (
                    <CheckCircle2 size={20} color="#4ade80" />
                  )}
                </View>
                <Text style={styles.cardDesc}>{item.description}</Text>
                <View style={styles.badges}>
                  <View style={styles.badge}>
                    <Text style={styles.badgeText}>{item.points} Bits</Text>
                  </View>
                  <View style={[styles.badge, styles.difficultyBadge]}>
                    <Text style={styles.badgeText}>
                      {(item as any).difficulty?.title || "Desconhecido"}
                    </Text>
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          )}
          ListEmptyComponent={
            <View style={{ alignItems: "center", marginTop: 40 }}>
              <Text style={{ color: colors.text, opacity: 0.5 }}>
                Nenhum desafio encontrado.
              </Text>
            </View>
          }
        />
      )}
    </SafeAreaView>
  );
}

const getStyles = (colors: any) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    header: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      padding: 20,
      paddingBottom: 10,
    },
    backButton: {
      padding: 4,
    },
    title: {
      fontSize: 22,
      color: colors.text,
      fontFamily: "SpaceGroteskBold",
    },
    listContent: {
      padding: 20,
    },
    card: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: colors.card,
      borderRadius: 16,
      padding: 16,
      marginBottom: 16,
      borderWidth: 1,
      borderColor: colors.border,
    },
    iconContainer: {
      width: 48,
      height: 48,
      borderRadius: 24,
      justifyContent: "center",
      alignItems: "center",
      marginRight: 16,
    },
    cardInfo: {
      flex: 1,
    },
    cardTitle: {
      fontSize: 16,
      color: colors.text,
      fontFamily: "SpaceGroteskBold",
      marginBottom: 4,
    },
    cardDesc: {
      fontSize: 12,
      color: colors.text,
      opacity: 0.6,
      fontFamily: "InterRegular",
      marginBottom: 8,
    },
    badges: {
      flexDirection: "row",
      gap: 8,
    },
    badge: {
      backgroundColor: colors.border,
      paddingHorizontal: 8,
      paddingVertical: 2,
      borderRadius: 8,
    },
    difficultyBadge: {
      backgroundColor: colors.card,
      borderWidth: 1,
      borderColor: colors.border,
    },
    badgeText: {
      fontSize: 10,
      color: colors.text,
      fontFamily: "InterMedium",
    },
  });
