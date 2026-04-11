import { useTheme } from "@react-navigation/native";
import { AlertTriangle, ChevronLeft, Trash2 } from "lucide-react-native";
import React, { useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

import { useRouter } from "expo-router";

import {
  AlertButton,
  CustomAlert,
} from "@/components/ui/custom-alert.component";

import { useAuth } from "@/hooks/use-auth";
import { useRequestAccountDeletion } from "@/hooks/use-request-account-deletion";

export default function DeleteAccountScreen() {
  const { colors } = useTheme();
  const styles = getStyles(colors);
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { signOut } = useAuth();
  const requestDeletion = useRequestAccountDeletion();

  const [confirmed, setConfirmed] = useState(false);
  const [alertConfig, setAlertConfig] = useState<{
    visible: boolean;
    title: string;
    message: string;
    buttons: AlertButton[];
  }>({
    visible: false,
    title: "",
    message: "",
    buttons: [],
  });

  const showAlert = (
    title: string,
    message: string,
    buttons: AlertButton[] = [],
  ) => {
    setAlertConfig({ visible: true, title, message, buttons });
  };

  const hideAlert = () => {
    setAlertConfig((prev) => ({ ...prev, visible: false }));
  };

  const handleDelete = async () => {
    if (!confirmed) {
      showAlert(
        "Confirmação Necessária",
        "Por favor, confirme que você entende as consequências da exclusão.",
        [{ text: "OK", onPress: hideAlert }],
      );
      return;
    }

    showAlert(
      "Excluir Conta",
      "Tem certeza que deseja solicitar a exclusão da sua conta? Esta ação agendará a exclusão para daqui a 20 dias.",
      [
        { text: "Cancelar", style: "cancel", onPress: hideAlert },
        {
          text: "Sim, excluir",
          style: "destructive",
          onPress: async () => {
            hideAlert(); // Close confirmation alert
            try {
              await requestDeletion.mutateAsync();
              // Show success alert
              setTimeout(() => {
                showAlert(
                  "Solicitação Enviada",
                  "Sua conta foi agendada para exclusão em 20 dias. Você receberá um e-mail com seus dados. Você pode cancelar a exclusão fazendo login novamente antes do prazo.",
                  [
                    {
                      text: "OK",
                      onPress: () => {
                        hideAlert();
                        signOut();
                        router.replace("/auth/login");
                      },
                    },
                  ],
                );
              }, 300);
            } catch (error: any) {
              setTimeout(() => {
                showAlert(
                  "Erro",
                  error.response?.data?.message || "Erro ao solicitar exclusão",
                  [{ text: "OK", onPress: hideAlert }],
                );
              }, 300);
            }
          },
        },
      ],
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={["left", "right", "bottom"]}>
      <View style={[styles.headerWrapper, { paddingTop: insets.top }]}>
        <View style={styles.headerContent}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backIconButton}>
            <ChevronLeft color={colors.text} size={28} />
          </TouchableOpacity>
          <View style={styles.titleContainer}>
            <Text style={styles.headerSubtitle}>ZONA DE PERIGO</Text>
            <Text style={styles.headerTitle}>Excluir Conta</Text>
          </View>
          <View style={styles.statsContainer} />
        </View>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.warningCard}>
          <AlertTriangle color="#D32F2F" size={48} style={styles.warningIcon} />
          <Text style={styles.warningTitle}>Atenção!</Text>
          <Text style={styles.warningText}>
            Ao solicitar a exclusão da sua conta:
          </Text>

          <View style={styles.bulletPoints}>
            <Text style={styles.bulletPoint}>
              • Sua conta será desativada imediatamente.
            </Text>
            <Text style={styles.bulletPoint}>
              • A exclusão permanente ocorrerá em{" "}
              <Text style={styles.bold}>20 dias</Text>.
            </Text>
            <Text style={styles.bulletPoint}>
              • Você pode cancelar a exclusão fazendo login durante este
              período.
            </Text>
            <Text style={styles.bulletPoint}>
              • Enviaremos um e-mail com um arquivo contendo seus dados
              pessoais.
            </Text>
            <Text style={styles.bulletPoint}>
              • Após a exclusão, seus dados permanecerão em backups por mais 10
              dias antes de serem totalmente removidos.
            </Text>
          </View>
        </View>

        <TouchableOpacity
          style={styles.checkboxContainer}
          onPress={() => setConfirmed(!confirmed)}
        >
          <View style={[styles.checkbox, confirmed && styles.checkboxChecked]}>
            {confirmed && <View style={styles.checkmark} />}
          </View>
          <Text style={styles.checkboxLabel}>
            Li e entendo as consequências da exclusão da minha conta.
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.deleteButton,
            !confirmed && styles.deleteButtonDisabled,
          ]}
          onPress={handleDelete}
          disabled={!confirmed || requestDeletion.isPending}
        >
          <Trash2 color="white" size={20} />
          <Text style={styles.deleteButtonText}>
            {requestDeletion.isPending
              ? "Solicitando..."
              : "Solicitar Exclusão"}
          </Text>
        </TouchableOpacity>
      </ScrollView>

      <CustomAlert
        visible={alertConfig.visible}
        title={alertConfig.title}
        message={alertConfig.message}
        buttons={alertConfig.buttons}
        onClose={hideAlert}
      />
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
        color: "#D32F2F",
        opacity: 0.8,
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
    warningCard: {
      backgroundColor: "#FFEBEE",
      borderRadius: 16,
      padding: 24,
      alignItems: "center",
      marginBottom: 24,
      borderWidth: 1,
      borderColor: "#FFCDD2",
    },
    warningIcon: {
      marginBottom: 16,
    },
    warningTitle: {
      fontSize: 20,
      fontWeight: "bold",
      color: "#D32F2F",
      marginBottom: 12,
    },
    warningText: {
      fontSize: 16,
      color: "#B71C1C",
      marginBottom: 16,
      textAlign: "center",
    },
    bulletPoints: {
      alignSelf: "stretch",
      gap: 12,
    },
    bulletPoint: {
      fontSize: 14,
      color: "#B71C1C",
      lineHeight: 20,
    },
    bold: {
      fontWeight: "bold",
    },
    checkboxContainer: {
      flexDirection: "row",
      alignItems: "flex-start",
      gap: 12,
      marginBottom: 24,
      paddingHorizontal: 8,
    },
    checkbox: {
      width: 24,
      height: 24,
      borderRadius: 6,
      borderWidth: 2,
      borderColor: colors.text,
      justifyContent: "center",
      alignItems: "center",
      marginTop: 2,
    },
    checkboxChecked: {
      backgroundColor: "#D32F2F",
      borderColor: "#D32F2F",
    },
    checkmark: {
      width: 12,
      height: 12,
      backgroundColor: "white",
      borderRadius: 2,
    },
    checkboxLabel: {
      flex: 1,
      fontSize: 14,
      color: colors.text,
      lineHeight: 20,
    },
    deleteButton: {
      backgroundColor: "#D32F2F",
      borderRadius: 12,
      padding: 16,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: 8,
    },
    deleteButtonDisabled: {
      backgroundColor: "#E57373",
      opacity: 0.7,
    },
    deleteButtonText: {
      color: "white",
      fontSize: 16,
      fontWeight: "bold",
    },
  });
