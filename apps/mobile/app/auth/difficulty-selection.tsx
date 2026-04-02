import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";
import { Skeleton } from "@/components/ui/skeleton.component";
import { useRouter, useLocalSearchParams } from "expo-router";
import { useTheme } from "@react-navigation/native";
import { useReferences } from "@/hooks/use-references";
import { Code2, Brain, Trophy, ChevronRight } from "lucide-react-native";

import { SafeAreaView } from "react-native-safe-area-context";

export default function DifficultySelection() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const { colors } = useTheme();
  const { data, isLoading } = useReferences();
  const [selected, setSelected] = useState<string | null>(null);
  const styles = getStyles(colors);

  const handleNext = () => {
    if (selected) {
      router.push({
        pathname: "/auth/language-selection",
        params: { ...params, difficultyLevel: selected },
      });
    }
  };

  const getIcon = (iconName: string, color: string) => {
    switch (iconName) {
      case "Code2":
        return <Code2 size={32} color={color} />;
      case "Brain":
        return <Brain size={32} color={color} />;
      case "Trophy":
        return <Trophy size={32} color={color} />;
      default:
        return <Code2 size={32} color={color} />;
    }
  };

  if (isLoading) {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <Skeleton width="70%" height={32} borderRadius={10} style={{ marginBottom: 12 }} />
          <Skeleton width="90%" height={20} borderRadius={8} />
        </View>
        <ScrollView contentContainerStyle={styles.content}>
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton 
              key={i} 
              width="100%" 
              height={100} 
              borderRadius={12} 
              style={{ marginBottom: 16 }} 
            />
          ))}
        </ScrollView>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Escolha seu nível</Text>
        <Text style={styles.subtitle}>
          Isso nos ajuda a personalizar sua experiência.
        </Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {data?.difficulties.map((level) => {
          const isSelected = selected === level.id;
          return (
            <TouchableOpacity
              key={level.id}
              style={[
                styles.card,
                isSelected && {
                  borderColor: level.color,
                  backgroundColor: level.color + "10",
                },
              ]}
              onPress={() => setSelected(level.id)}
              activeOpacity={0.8}
            >
              <View
                style={[styles.iconContainer, { backgroundColor: level.color + "20" }]}
              >
                {getIcon(level.icon, level.color)}
              </View>
              <View style={styles.textContainer}>
                <Text style={styles.cardTitle}>{level.title}</Text>
                <Text style={styles.cardDescription}>{level.description}</Text>
              </View>
              {isSelected && (
                <View style={styles.checkIcon}>
                  <View
                    style={[styles.radioOuter, { borderColor: level.color }]}
                  >
                    <View
                      style={[styles.radioInner, { backgroundColor: level.color }]}
                    />
                  </View>
                </View>
              )}
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity
          style={[styles.button, !selected && styles.buttonDisabled]}
          onPress={handleNext}
          disabled={!selected}
        >
          <Text style={styles.buttonText}>Continuar</Text>
          <ChevronRight size={20} color="#FFF" />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const getStyles = (colors: Record<string, any>) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
      padding: 24,
    },
    loadingContainer: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: colors.background,
    },
    header: {
      //marginTop: 40,
      marginBottom: 32,
    },
    title: {
      fontSize: 28,
      fontWeight: "bold",
      color: colors.text,
      marginBottom: 8,
    },
    subtitle: {
      fontSize: 16,
      color: colors.text,
      opacity: 0.7,
      lineHeight: 24,
    },
    content: {
      paddingBottom: 100,
    },
    card: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: colors.card,
      padding: 16,
      borderRadius: 12,
      marginBottom: 16,
      borderWidth: 2,
      borderColor: "transparent",
    },
    iconContainer: {
      width: 56,
      height: 56,
      borderRadius: 28,
      justifyContent: "center",
      alignItems: "center",
      marginRight: 16,
    },
    textContainer: {
      flex: 1,
    },
    cardTitle: {
      fontSize: 18,
      fontWeight: "bold",
      color: colors.text,
      marginBottom: 4,
    },
    cardDescription: {
      fontSize: 14,
      color: colors.text,
      opacity: 0.7,
      lineHeight: 20,
    },
    checkIcon: {
      marginLeft: 12,
    },
    radioOuter: {
      width: 24,
      height: 24,
      borderRadius: 12,
      borderWidth: 2,
      justifyContent: "center",
      alignItems: "center",
    },
    radioInner: {
      width: 12,
      height: 12,
      borderRadius: 6,
    },
    footer: {
      position: "absolute",
      bottom: 50,
      left: 0,
      right: 0,
      padding: 24,
      backgroundColor: colors.background,
      borderTopWidth: 1,
      borderTopColor: colors.border,
    },
    button: {
      backgroundColor: "#8257E5",
      height: 56,
      borderRadius: 8,
      flexDirection: "row",
      justifyContent: "center",
      alignItems: "center",
    },
    buttonDisabled: {
      backgroundColor: colors.card,
      opacity: 0.7,
    },
    buttonText: {
      color: "#FFF",
      fontSize: 16,
      fontWeight: "bold",
      marginRight: 8,
    },
  });

