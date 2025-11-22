import { useTheme } from "@react-navigation/native";
import { ChevronLeft, Lock } from "lucide-react-native";
import React, { useState } from "react";
import {
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";

import { ConnectionStatusBannerComponent } from "@/components/ui/connection-status-banner.component";

import { useChangePassword } from "@/hooks/use-change-password";
import { useCustomAlert } from "@/hooks/use-custom-alert";
import { useUserProfile } from "@/hooks/use-user-profile";

export default function ChangePasswordScreen() {
  const { colors } = useTheme();
  const styles = getStyles(colors);
  const router = useRouter();
  const changePassword = useChangePassword();
  const { data: profile } = useUserProfile();
  const { showAlert, AlertComponent } = useCustomAlert();

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const isGoogleAccount = profile?.auth === "google";

  const handleSave = async () => {
    if (!currentPassword || !newPassword || !confirmPassword) {
      showAlert({
        title: "Erro",
        message: "Preencha todos os campos",
      });
      return;
    }

    if (newPassword !== confirmPassword) {
      showAlert({
        title: "Erro",
        message: "As senhas não coincidem",
      });
      return;
    }

    if (newPassword.length < 6) {
      showAlert({
        title: "Erro",
        message: "A nova senha deve ter pelo menos 6 caracteres",
      });
      return;
    }

    try {
      await changePassword.mutateAsync({
        currentPassword,
        newPassword,
      });
      showAlert({
        title: "Sucesso",
        message: "Senha alterada com sucesso!",
      });
      router.back();
    } catch (error: any) {
      showAlert({
        title: "Erro",
        message: error.response?.data?.message || "Erro ao alterar senha",
      });
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={["bottom"]}>
      <LinearGradient colors={["#00A8E8", "#0077B6"]} style={styles.header}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backButton}
        >
          <ChevronLeft color="white" size={24} />
          <Text style={styles.backText}>Voltar</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Alterar Senha</Text>
        <Text style={styles.headerSubtitle}>Mantenha sua conta segura</Text>
      </LinearGradient>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {isGoogleAccount ? (
          <View style={styles.blockedContainer}>
            <View style={styles.blockedIcon}>
              <Lock color={colors.primary} size={48} />
            </View>
            <Text style={styles.blockedTitle}>
              Alteração de Senha Indisponível
            </Text>
            <Text style={styles.blockedText}>
              Você está usando uma conta Google para fazer login. A senha é
              gerenciada pelo Google e não pode ser alterada aqui.
            </Text>
            <Text style={styles.blockedText}>
              Para alterar sua senha, acesse as configurações de segurança da
              sua conta Google.
            </Text>
          </View>
        ) : (
          <>
            <View style={styles.section}>
              <View style={styles.sectionHeader}>
                <Lock color={colors.primary} size={20} />
                <Text style={styles.sectionTitle}>Alterar Senha</Text>
              </View>

              <View style={styles.formGroup}>
                <Text style={styles.label}>Senha Atual</Text>
                <TextInput
                  style={styles.input}
                  value={currentPassword}
                  onChangeText={setCurrentPassword}
                  placeholder="Digite sua senha atual"
                  placeholderTextColor={colors.text + "80"}
                  secureTextEntry
                  autoCapitalize="none"
                />
              </View>

              <View style={styles.formGroup}>
                <Text style={styles.label}>Nova Senha</Text>
                <TextInput
                  style={styles.input}
                  value={newPassword}
                  onChangeText={setNewPassword}
                  placeholder="Digite sua nova senha"
                  placeholderTextColor={colors.text + "80"}
                  secureTextEntry
                  autoCapitalize="none"
                />
              </View>

              <View style={styles.formGroup}>
                <Text style={styles.label}>Confirmar Nova Senha</Text>
                <TextInput
                  style={styles.input}
                  value={confirmPassword}
                  onChangeText={setConfirmPassword}
                  placeholder="Confirme sua nova senha"
                  placeholderTextColor={colors.text + "80"}
                  secureTextEntry
                  autoCapitalize="none"
                />
              </View>

              <View style={styles.infoBox}>
                <Text style={styles.infoText}>
                  • A senha deve ter pelo menos 6 caracteres{"\n"}• Use uma
                  combinação de letras e números{"\n"}• Evite senhas muito
                  simples
                </Text>
              </View>
            </View>

            <View style={styles.actionButtons}>
              <TouchableOpacity
                style={styles.saveButton}
                onPress={handleSave}
                disabled={changePassword.isPending}
              >
                <Text style={styles.saveButtonText}>
                  {changePassword.isPending ? "Salvando..." : "Alterar Senha"}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.cancelButton}
                onPress={() => router.back()}
              >
                <Text style={styles.cancelButtonText}>Cancelar</Text>
              </TouchableOpacity>
            </View>
          </>
        )}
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
      fontSize: 28,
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
    blockedContainer: {
      backgroundColor: colors.card,
      borderRadius: 16,
      padding: 24,
      alignItems: "center",
      marginBottom: 16,
    },
    blockedIcon: {
      width: 80,
      height: 80,
      borderRadius: 40,
      backgroundColor: colors.primary + "20",
      justifyContent: "center",
      alignItems: "center",
      marginBottom: 16,
    },
    blockedTitle: {
      fontSize: 18,
      fontWeight: "bold",
      color: colors.text,
      marginBottom: 12,
      textAlign: "center",
    },
    blockedText: {
      fontSize: 14,
      color: colors.text,
      opacity: 0.7,
      textAlign: "center",
      lineHeight: 22,
      marginBottom: 12,
    },
    section: {
      backgroundColor: colors.card,
      borderRadius: 16,
      padding: 16,
      marginBottom: 16,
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
    formGroup: {
      marginBottom: 16,
    },
    label: {
      fontSize: 14,
      fontWeight: "600",
      color: colors.text,
      marginBottom: 8,
    },
    input: {
      backgroundColor: colors.background,
      borderRadius: 12,
      padding: 12,
      fontSize: 14,
      color: colors.text,
      borderWidth: 1,
      borderColor: colors.border,
    },
    infoBox: {
      backgroundColor: colors.primary + "20",
      borderRadius: 12,
      padding: 12,
      marginTop: 8,
    },
    infoText: {
      fontSize: 12,
      color: colors.text,
      lineHeight: 18,
    },
    actionButtons: {
      gap: 12,
      marginBottom: 20,
    },
    saveButton: {
      backgroundColor: "#00C853",
      borderRadius: 12,
      padding: 16,
      alignItems: "center",
    },
    saveButtonText: {
      color: "white",
      fontSize: 16,
      fontWeight: "bold",
    },
    cancelButton: {
      backgroundColor: "transparent",
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: 12,
      padding: 16,
      alignItems: "center",
    },
    cancelButtonText: {
      color: colors.text,
      fontSize: 16,
      fontWeight: "600",
    },
  });
