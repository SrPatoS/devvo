import { useTheme } from "expo-router";
import { ChevronLeft, Lock } from "lucide-react-native";
import { useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";


import { useRouter } from "expo-router";

import { useChangePassword } from "@/hooks/use-change-password";
import { useCustomAlert } from "@/hooks/use-custom-alert";
import { useUserProfile } from "@/hooks/use-user-profile";

export default function ChangePasswordScreen() {
  const { colors } = useTheme();
  const styles = getStyles(colors);
  const router = useRouter();
  const insets = useSafeAreaInsets();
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
    <SafeAreaView style={styles.container} edges={["left", "right", "bottom"]}>
      <View style={[styles.headerWrapper, { paddingTop: insets.top }]}>
        <View style={styles.headerContent}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backIconButton}>
            <ChevronLeft color={colors.text} size={28} />
          </TouchableOpacity>
          <View style={styles.titleContainer}>
            <Text style={styles.headerSubtitle}>SEGURANÇA DA CONTA</Text>
            <Text style={styles.headerTitle}>Alterar Senha</Text>
          </View>
          <View style={styles.statsContainer} />
        </View>
      </View>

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
                  placeholderTextColor={String(colors.text) + "80"}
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
                  placeholderTextColor={String(colors.text) + "80"}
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
                  placeholderTextColor={String(colors.text) + "80"}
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
      backgroundColor: String(colors.primary) + "20",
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
      backgroundColor: String(colors.primary) + "20",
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
