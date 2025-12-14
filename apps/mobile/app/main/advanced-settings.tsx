import { useTheme } from "@react-navigation/native";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { ChevronLeft, Database } from "lucide-react-native";
import React from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useQueryClient } from "@tanstack/react-query";

import { ConnectionStatusBannerComponent } from "@/components/ui/connection-status-banner.component";
import { useCustomAlert } from "@/hooks/use-custom-alert";

export default function AdvancedSettingsScreen() {
  const { colors } = useTheme();
  const styles = getStyles(colors);
  const router = useRouter();
  const queryClient = useQueryClient();
  const { showAlert, AlertComponent } = useCustomAlert();

  const handleClearCache = async () => {
    queryClient.clear();
    showAlert({
      title: "Cache Limpo",
      message: "O cache da aplicação foi limpo com sucesso. Os dados serão recarregados.",
    });
  };

  return (
    <SafeAreaView style={styles.container} edges={["bottom"]}>
      {/* Header */}
      <LinearGradient colors={["#00A8E8", "#0077B6"]} style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <ChevronLeft color="white" size={24} />
          <Text style={styles.backText}>Voltar</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Configurações Avançadas</Text>
        <Text style={styles.headerSubtitle}>Gerencie dados e preferências do app</Text>
      </LinearGradient>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Armazenamento e Dados</Text>
          <Text style={styles.sectionDescription}>
            Gerencie o armazenamento local e cache do aplicativo. Isso pode resolver problemas de sincronização.
          </Text>

          <TouchableOpacity
            style={styles.settingItem}
            onPress={handleClearCache}
          >
            <View style={styles.iconContainer}>
              <Database color={colors.text} size={20} />
            </View>
            <View style={styles.settingContent}>
              <Text style={styles.settingText}>Limpar Cache Local</Text>
              <Text style={styles.settingSubtext}>
                Remove dados temporários. Nenhuma informação da conta será perdida.
              </Text>
            </View>
          </TouchableOpacity>
        </View>
      </ScrollView>

      <ConnectionStatusBannerComponent />
      <AlertComponent />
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
      paddingHorizontal: 20,
      paddingTop: 20,
      paddingBottom: 24,
    },
    backButton: {
      flexDirection: "row",
      alignItems: "center",
      gap: 4,
      marginBottom: 16,
      marginTop: 15,
    },
    backText: {
      color: "white",
      fontSize: 14,
    },
    headerTitle: {
      fontSize: 24,
      fontWeight: "bold",
      color: "white",
      marginBottom: 4,
    },
    headerSubtitle: {
      fontSize: 14,
      color: "rgba(255, 255, 255, 0.8)",
    },
    scrollView: {
      flex: 1,
    },
    scrollContent: {
      paddingHorizontal: 20,
      paddingTop: 20,
      paddingBottom: 40,
    },
    section: {
      backgroundColor: colors.card,
      borderRadius: 16,
      padding: 16,
      marginBottom: 16,
    },
    sectionTitle: {
      fontSize: 16,
      fontWeight: "bold",
      color: colors.text,
      marginBottom: 8,
    },
    sectionDescription: {
      fontSize: 14,
      color: colors.text,
      opacity: 0.6,
      marginBottom: 16,
      lineHeight: 20,
    },
    settingItem: {
      flexDirection: "row",
      alignItems: "center",
      paddingVertical: 12,
      gap: 12,
    },
    iconContainer: {
      width: 40,
      height: 40,
      borderRadius: 20,
      backgroundColor: colors.background,
      justifyContent: "center",
      alignItems: "center",
      borderWidth: 1,
      borderColor: colors.border,
    },
    settingContent: {
      flex: 1,
    },
    settingText: {
      fontSize: 16,
      fontWeight: "500",
      color: colors.text,
      marginBottom: 2,
    },
    settingSubtext: {
      fontSize: 12,
      color: colors.text,
      opacity: 0.6,
    },
  });
