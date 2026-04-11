import { useTheme } from "@react-navigation/native";
import { ChevronLeft, Shield } from "lucide-react-native";
import React from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

import { useRouter } from "expo-router";

import { Skeleton } from "@/components/ui/skeleton.component";

import { usePrivacyTerms } from "@/hooks/use-privacy-terms";

export default function PrivacyScreen() {
  const { colors } = useTheme();
  const styles = getStyles(colors);
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { data: privacyTerms, isLoading } = usePrivacyTerms();

  const renderContent = () => {
    if (!privacyTerms?.content) return null;

    // Split content by sections (using ## as delimiter)
    const sections = privacyTerms.content
      .split("\n## ")
      .filter((s) => s.trim());

    return sections.map((section, index) => {
      const lines = section.split("\n");
      const title = lines[0].replace("# ", "").replace("## ", "");
      const content = lines.slice(1).join("\n");

      return (
        <View key={index}>
          <Text style={styles.subtitle}>{title}</Text>
          <Text style={styles.paragraph}>{content}</Text>
        </View>
      );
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
            <Text style={styles.headerSubtitle}>TERMOS DO SISTEMA</Text>
            <Text style={styles.headerTitle}>Privacidade</Text>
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
          <View style={styles.sectionHeader}>
            <Shield color={colors.primary} size={20} />
            <Text style={styles.sectionTitle}>Política de Privacidade</Text>
          </View>

          {isLoading ? (
            <View>
              <Skeleton width="100%" height={20} style={{ marginBottom: 12 }} />
              <Skeleton width="100%" height={16} style={{ marginBottom: 8 }} />
              <Skeleton width="100%" height={16} style={{ marginBottom: 8 }} />
              <Skeleton width="80%" height={16} style={{ marginBottom: 8 }} />
              <Skeleton
                width="100%"
                height={20}
                style={{ marginTop: 16, marginBottom: 12 }}
              />
              <Skeleton width="100%" height={16} style={{ marginBottom: 8 }} />
              <Skeleton width="90%" height={16} style={{ marginBottom: 8 }} />
            </View>
          ) : (
            <>
              {privacyTerms && (
                <Text style={styles.paragraph}>
                  <Text style={styles.bold}>Versão:</Text>{" "}
                  {privacyTerms.version}
                  {"\n"}
                  <Text style={styles.bold}>Última atualização:</Text>{" "}
                  {new Date(privacyTerms.effectiveDate).toLocaleDateString(
                    "pt-BR",
                  )}
                </Text>
              )}
              {renderContent()}
            </>
          )}
        </View>
      </ScrollView>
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
    },
    sectionHeader: {
      flexDirection: "row",
      alignItems: "center",
      gap: 8,
      marginBottom: 16,
    },
    sectionTitle: {
      fontSize: 16,
      fontWeight: "bold",
      color: colors.text,
    },
    subtitle: {
      fontSize: 15,
      fontWeight: "600",
      color: colors.text,
      marginTop: 16,
      marginBottom: 8,
    },
    paragraph: {
      fontSize: 14,
      color: colors.text,
      lineHeight: 22,
      marginBottom: 12,
      opacity: 0.9,
    },
    bold: {
      fontWeight: "600",
    },
  });
