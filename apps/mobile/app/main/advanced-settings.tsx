import { useTheme } from "@react-navigation/native";
import { useQueryClient } from "@tanstack/react-query";
import { ChevronLeft, Database } from "lucide-react-native";
import React from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Linking,
} from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";


import { useRouter } from "expo-router";

import { useCustomAlert } from "@/hooks/use-custom-alert";

export default function AdvancedSettingsScreen() {
  const { colors } = useTheme();
  const styles = getStyles(colors);
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const queryClient = useQueryClient();
  const { showAlert, AlertComponent } = useCustomAlert();

  const handleClearCache = async () => {
    queryClient.clear();
    showAlert({
      title: "Cache Limpo",
      message:
        "O cache da aplicação foi limpo com sucesso. Os dados serão recarregados.",
    });
  };

  return (
    <SafeAreaView style={styles.container} edges={["left", "right", "bottom"]}>
      <View style={[styles.headerWrapper, { paddingTop: insets.top }]}>
        <View style={styles.headerContent}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backIconButton}>
            <ChevronLeft color={colors.text} size={28} />
          </TouchableOpacity>
          <View style={styles.titleContainer}>
            <Text style={styles.headerSubtitle}>PREFERÊNCIAS DO APP</Text>
            <Text style={styles.headerTitle}>Avançado</Text>
          </View>
          <View style={styles.statsContainer} />
        </View>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Armazenamento e Dados</Text>
          <Text style={styles.sectionDescription}>
            Gerencie o armazenamento local e cache do aplicativo. Isso pode
            resolver problemas de sincronização.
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
                Remove dados temporários. Nenhuma informação da conta será
                perdida.
              </Text>
            </View>
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Créditos e Licenças</Text>
          <Text style={styles.sectionDescription}>
            Este aplicativo utiliza conteúdos licenciados sob Creative Commons.
          </Text>

          <View style={styles.creditItem}>
            <Text style={styles.settingSubtext}>
              Efeitos Sonoros (Vários) criados por{" "}
              <Text 
                style={styles.linkText} 
                onPress={() => Linking.openURL("https://pixabay.com/pt/users/freesound_community-46691455")}
              >
                freesound_community
              </Text>{" "}
              no{" "}
              <Text 
                style={styles.linkText} 
                onPress={() => Linking.openURL("https://pixabay.com/")}
              >
                Pixabay
              </Text>.
            </Text>
            <Text style={[styles.settingSubtext, { marginTop: 4, fontSize: 10 }]}>IDs: 46134, 43894, 6081, 39660</Text>
          </View>
        </View>
      </ScrollView>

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
    headerWrapper: {
        backgroundColor: colors.background,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
        elevation: 2,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        zIndex: 100,
    },
    headerContent: {
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: 16,
        paddingVertical: 12,
        justifyContent: "space-between",
    },
    backIconButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: "center",
        alignItems: "center",
        marginLeft: -8,
    },
    titleContainer: {
        flex: 1,
        alignItems: "center",
        paddingRight: 8,
    },
    headerTitle: {
        fontSize: 20,
        fontFamily: "SpaceGroteskBold",
        color: colors.text,
        marginTop: -2,
    },
    headerSubtitle: {
        fontSize: 12,
        fontFamily: "InterMedium",
        color: colors.text,
        opacity: 0.5,
        textTransform: "uppercase",
        letterSpacing: 1,
    },
    statsContainer: {
        width: 40,
        alignItems: "flex-end",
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
    creditItem: {
      marginTop: 8,
      paddingTop: 12,
      borderTopWidth: 1,
      borderTopColor: colors.border,
    },
    linkText: {
      color: colors.primary,
      fontWeight: "500",
    },
  });
