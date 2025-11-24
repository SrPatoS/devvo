import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  ScrollView,
  Alert,
} from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { useTheme } from "@react-navigation/native";
import { useReferences } from "@/hooks/use-references";
import { useSignup } from "@/hooks/use-signup";
import { useUpdateOnboardingPreferences } from "@/hooks/use-update-onboarding-preferences";
import { Check, ChevronRight } from "lucide-react-native";

import { SafeAreaView } from "react-native-safe-area-context";

export default function LanguageSelection() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const { colors } = useTheme();
  const styles = getStyles(colors);
  const { data, isLoading } = useReferences();
  const { mutate: signup, isPending: isSignupPending } = useSignup();
  const { mutate: updatePreferences, isPending: isUpdatePending } = useUpdateOnboardingPreferences();
  const [selected, setSelected] = useState<string[]>([]);


  const isGoogleUser = !params.password; // Google users don't have password
  const isPending = isGoogleUser ? isUpdatePending : isSignupPending;

  const toggleSelection = (id: string) => {
    if (selected.includes(id)) {
      setSelected(selected.filter((item) => item !== id));
    } else {
      setSelected([...selected, id]);
    }
  };

  const handleFinish = () => {
    if (selected.length === 0) return;

    if (isGoogleUser) {
      // Google user - just update preferences
      updatePreferences({
        difficultyLevel: params.difficultyLevel as string,
        interestedLanguages: selected,
      }, {
        onSuccess: () => {
          router.replace("/main/(tabs)/dashboard");
        },
        onError: (error) => {
          Alert.alert("Erro", error.response?.data?.message || "Erro ao salvar preferências");
        },
      });
    } else {
      // Regular signup
      const payload = {
        name: params.name as string,
        email: params.email as string,
        password: params.password as string,
        difficultyLevel: params.difficultyLevel as string,
        interestedLanguages: selected,
      };

      signup(payload, {
        onSuccess: () => {
          router.replace("/main/(tabs)/dashboard");
        },
        onError: (error) => {
          Alert.alert("Erro", error.response?.data?.message || "Erro ao criar conta");
        },
      });
    }
  };

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>O que você quer aprender?</Text>
        <Text style={styles.subtitle}>
          Selecione as tecnologias que te interessam.
        </Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.gridContainer}>
          {data?.languages
            .filter((lang: any) => {
              const difficultyLevel = params.difficultyLevel as string;
              return (
                !lang.difficultyLevels ||
                lang.difficultyLevels.includes(difficultyLevel)
              );
            })
            .map((lang) => {
              const isSelected = selected.includes(lang.id);
              return (
                <TouchableOpacity
                  key={lang.id}
                  style={[
                    styles.card,
                    isSelected && {
                      borderColor: lang.color,
                      backgroundColor: lang.color + "20",
                    },
                  ]}
                  onPress={() => toggleSelection(lang.id)}
                  activeOpacity={0.8}
                >
                  <View
                    style={[styles.colorDot, { backgroundColor: lang.color }]}
                  />
                  <Text
                    style={[
                      styles.langName,
                      isSelected && { color: lang.color, fontWeight: "bold" },
                    ]}
                  >
                    {lang.name}
                  </Text>
                  {isSelected && (
                    <View style={styles.checkIcon}>
                      <Check size={16} color={lang.color} />
                    </View>
                  )}
                </TouchableOpacity>
              );
            })}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity
          style={[styles.button, selected.length === 0 && styles.buttonDisabled]}
          onPress={handleFinish}
          disabled={selected.length === 0 || isPending}
        >
          {isPending ? (
            <ActivityIndicator color="#FFF" />
          ) : (
            <>
              <Text style={styles.buttonText}>Finalizar Cadastro</Text>
              <ChevronRight size={20} color="#FFF" />
            </>
          )}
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
      marginTop: 40,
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
    gridContainer: {
      flexDirection: "row",
      flexWrap: "wrap",
      justifyContent: "space-between",
    },
    card: {
      width: "48%",
      backgroundColor: colors.card,
      padding: 16,
      borderRadius: 12,
      marginBottom: 16,
      borderWidth: 2,
      borderColor: "transparent",
      alignItems: "center",
      justifyContent: "center",
      height: 120,
    },
    colorDot: {
      width: 12,
      height: 12,
      borderRadius: 6,
      marginBottom: 12,
    },
    langName: {
      fontSize: 16,
      color: colors.text,
      marginBottom: 4,
    },
    checkIcon: {
      position: "absolute",
      top: 8,
      right: 8,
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
      backgroundColor: "#04D361",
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

