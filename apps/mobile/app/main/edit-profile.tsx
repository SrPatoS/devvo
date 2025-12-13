import { useTheme } from "@react-navigation/native";
import { Image } from "expo-image";
import {
    AlertTriangle,
    ChevronLeft,
    Mail,
    Trash2,
    User
} from "lucide-react-native";
import React, { useEffect, useState } from "react";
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
import { ProfileSkeleton } from "@/components/ui/profile-skeleton.component";

import { useCustomAlert } from "@/hooks/use-custom-alert";
import { useUpdateUserProfile, useUserProfile, useUpdatePushToken } from "@/hooks/use-user-profile";
import { registerForPushNotificationsAsync } from "@/hooks/use-push-notifications";
import { useReferences } from "@/hooks/use-references";
import { Check, Code } from "lucide-react-native";

export default function EditProfileScreen() {
  const { colors } = useTheme();
  const styles = getStyles(colors);
  const router = useRouter();
  const { data: profile, isLoading } = useUserProfile();
  const { mutateAsync: updateProfile, isPending } = useUpdateUserProfile();
  const { mutate: updatePushToken } = useUpdatePushToken();
  const { showAlert, AlertComponent } = useCustomAlert();

  const { data: references } = useReferences();
  const [name, setName] = useState(profile?.name || "");
  const [username, setUsername] = useState("");
  const [bio, setBio] = useState("");
  const [interestedLanguages, setInterestedLanguages] = useState<string[]>([]);
  const [dailyGoal, setDailyGoal] = useState("100");

  useEffect(() => {
    if (profile) {
      setName(profile.name || "");
      setUsername(profile.username || "");
      setBio(profile.bio || "");
      setInterestedLanguages(profile.interestedLanguages || []);
      setDailyGoal(String(profile.dailyGoal || 100));
    }
  }, [profile]);

  const toggleLanguage = (langId: string) => {
    if (interestedLanguages.includes(langId)) {
      setInterestedLanguages(prev => prev.filter(id => id !== langId));
    } else {
      setInterestedLanguages(prev => [...prev, langId]);
    }
  };

  const handleDailyGoalChange = (value: string) => {
    // Only allow numbers
    const numericValue = value.replace(/[^0-9]/g, '');
    
    if (numericValue === '') {
      setDailyGoal('');
      return;
    }
    
    const num = parseInt(numericValue);
    // Limit to maximum 1000
    if (num > 1000) {
      setDailyGoal('1000');
    } else {
      setDailyGoal(numericValue);
    }
  };

  const handleSave = async () => {
    const goalValue = parseInt(dailyGoal) || 100;
    
    // Validate daily goal
    if (goalValue < 10 || goalValue > 1000) {
      showAlert({
        title: "Erro de Validação",
        message: "A meta diária deve estar entre 10 e 1000 XP.",
      });
      return;
    }

    await updateProfile({
      name,
      username: username || undefined,
      bio: bio || undefined,
      interestedLanguages,
      dailyGoal: goalValue,
    })
      .then(async () => {
        try {
          const token = await registerForPushNotificationsAsync();
          if (token) {
            updatePushToken(token);
          }
        } catch (e) {
          console.log(e);
        }

        showAlert({
          title: "Sucesso",
          message: "Perfil atualizado com sucesso!",
        });
        router.back();
      })
      .catch((error) => {
        showAlert({
          title: "Erro",
          message: error.response?.data.message || "Erro ao atualizar perfil",
        });
      });
  };

  const handleCancel = () => {
    router.back();
  };

  if (isLoading || !profile) {
    return (
      <SafeAreaView style={styles.container} edges={["bottom"]}>
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <ProfileSkeleton />
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={["bottom"]}>
      {/* Header */}
      <LinearGradient colors={["#00A8E8", "#0077B6"]} style={styles.header}>
        <TouchableOpacity onPress={handleCancel} style={styles.backButton}>
          <ChevronLeft color="white" size={24} />
          <Text style={styles.backText}>Voltar ao Perfil</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Editar Perfil</Text>
        <Text style={styles.headerSubtitle}>Personalize suas informações</Text>
      </LinearGradient>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Profile Picture Section */}
        <View style={styles.section}>
          <View style={styles.avatarSection}>
            <View style={styles.avatarContainer}>
              <Image
                source={{ uri: profile.profilePicture }}
                style={styles.avatar}
              />
              {/*<View style={styles.cameraIconContainer}>
                <Camera color="white" size={16} />
              </View>*/}
            </View>
            <View style={styles.avatarTextContainer}>
              <Text style={styles.avatarTitle}>Foto do Perfil</Text>
              {/*<Text style={styles.avatarSubtitle}>
                Clique no ícone para alterar sua foto
              </Text>*/}
            </View>
          </View>
        </View>

        {/* Personal Information */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <User color={colors.primary} size={20} />
            <Text style={styles.sectionTitle}>Informações Pessoais</Text>
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>Nome Completo</Text>
            <TextInput
              style={styles.input}
              value={name}
              onChangeText={setName}
              placeholder="Seu nome completo"
              placeholderTextColor={colors.text + "80"}
            />
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>Nome de Usuário</Text>
            <TextInput
              style={styles.input}
              value={username}
              onChangeText={setUsername}
              placeholder="seu_usuario"
              placeholderTextColor={colors.text + "80"}
              autoCapitalize="none"
            />
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>E-mail</Text>
            <View style={styles.emailContainer}>
              <Mail color={colors.text} size={16} style={{ opacity: 0.5 }} />
              <Text style={styles.emailText}>{profile.email}</Text>
            </View>
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>Bio</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              value={bio}
              onChangeText={setBio}
              placeholder="Conte um pouco sobre você..."
              placeholderTextColor={colors.text + "80"}
              multiline
              numberOfLines={3}
            />
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>Meta Diária de XP</Text>
            <TextInput
              style={styles.input}
              value={dailyGoal}
              onChangeText={handleDailyGoalChange}
              placeholder="100"
              placeholderTextColor={colors.text + "80"}
              keyboardType="number-pad"
              maxLength={4}
            />
            <Text style={styles.hint}>Entre 10 e 1000 XP por dia</Text>
          </View>
        </View>



        {/* Language Selection */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Code color={colors.primary} size={20} />
            <Text style={styles.sectionTitle}>Linguagens de Interesse</Text>
          </View>
          <Text style={styles.label}>Selecione as linguagens</Text>
          <View style={styles.languagesGrid}>
            {references?.languages.map((lang) => {
              const isSelected = interestedLanguages.includes(lang.id);
              return (
                <TouchableOpacity
                  key={lang.id}
                  style={[
                    styles.languageOption,
                    isSelected && {
                      backgroundColor: lang.color + "20",
                      borderColor: lang.color,
                    },
                  ]}
                  onPress={() => toggleLanguage(lang.id)}
                >
                  <View
                    style={[styles.colorDot, { backgroundColor: lang.color }]}
                  />
                  <Text
                    style={[
                      styles.languageOptionText,
                      isSelected && { color: lang.color, fontWeight: "bold" },
                    ]}
                  >
                    {lang.name}
                  </Text>
                  {isSelected && (
                    <Check size={16} color={lang.color} style={{ marginLeft: "auto" }} />
                  )}
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Account Settings */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Configurações da Conta</Text>

          <TouchableOpacity
            style={styles.settingItem}
            onPress={() => router.push("/main/change-password")}
          >
            <Text style={styles.settingText}>Alterar Senha</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.settingItem}
            onPress={() => router.push("/main/privacy")}
          >
            <Text style={styles.settingText}>Privacidade</Text>
          </TouchableOpacity>
        </View>

        {/* Danger Zone */}
        <View style={styles.dangerZone}>
          <View style={styles.dangerHeader}>
            <AlertTriangle color="#ff5e3a" size={20} />
            <Text style={styles.dangerTitle}>Zona de Perigo</Text>
          </View>
          <Text style={styles.dangerText}>
            Ao excluir sua conta, todos os seus dados serão permanentemente
            removidos. Esta ação não pode ser desfeita.
          </Text>
          <TouchableOpacity
            style={styles.dangerButton}
            onPress={() => router.push("/main/delete-account")}
          >
            <Trash2 color="#FF5252" size={20} />
            <Text style={styles.dangerButtonText}>Excluir Conta</Text>
          </TouchableOpacity>
        </View>

        {/* Action Buttons */}
        <View style={styles.actionButtons}>
          <TouchableOpacity
            style={styles.saveButton}
            onPress={handleSave}
            disabled={isPending}
          >
            <Text style={styles.saveButtonText}>
              {isPending ? "Salvando..." : "Salvar Alterações"}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.cancelButton} onPress={handleCancel}>
            <Text style={styles.cancelButtonText}>Cancelar</Text>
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
    loadingContainer: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
    },
    loadingText: {
      color: colors.text,
      fontSize: 16,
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
    avatarSection: {
      flexDirection: "row",
      alignItems: "center",
      gap: 16,
    },
    avatarContainer: {
      position: "relative",
    },
    avatar: {
      width: 80,
      height: 80,
      borderRadius: 40,
      backgroundColor: colors.border,
    },
    cameraIconContainer: {
      position: "absolute",
      bottom: 0,
      right: 0,
      width: 28,
      height: 28,
      borderRadius: 14,
      backgroundColor: colors.primary,
      justifyContent: "center",
      alignItems: "center",
      borderWidth: 2,
      borderColor: colors.card,
    },
    avatarTextContainer: {
      flex: 1,
    },
    avatarTitle: {
      fontSize: 14,
      fontWeight: "600",
      color: colors.text,
      marginBottom: 4,
    },
    avatarSubtitle: {
      fontSize: 12,
      color: colors.text,
      opacity: 0.6,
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
    hint: {
      fontSize: 12,
      color: colors.text,
      opacity: 0.6,
      marginTop: 4,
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
    textArea: {
      height: 80,
      textAlignVertical: "top",
    },
    emailContainer: {
      flexDirection: "row",
      alignItems: "center",
      gap: 8,
      backgroundColor: colors.background,
      borderRadius: 12,
      padding: 12,
      borderWidth: 1,
      borderColor: colors.border,
    },
    emailText: {
      fontSize: 14,
      color: colors.text,
      opacity: 0.7,
    },
    settingItem: {
      paddingVertical: 12,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
    },
    settingText: {
      fontSize: 14,
      color: colors.text,
    },
    dangerZone: {
      backgroundColor: "#ff5e3a20",
      borderRadius: 16,
      padding: 16,
      marginBottom: 16,
      borderWidth: 1,
      borderColor: "#ff5e3a40",
    },
    dangerHeader: {
      flexDirection: "row",
      alignItems: "center",
      gap: 8,
      marginBottom: 8,
    },
    dangerTitle: {
      fontSize: 16,
      fontWeight: "bold",
      color: "#ff5e3a",
    },
    dangerText: {
      fontSize: 12,
      color: colors.text,
      opacity: 0.7,
      marginBottom: 12,
    },
    dangerButton: {
      backgroundColor: "transparent",
      borderWidth: 1,
      borderColor: "#ff5e3a",
      borderRadius: 12,
      padding: 12,
      alignItems: "center",
    },
    dangerButtonText: {
      color: "#ff5e3a",
      fontSize: 14,
      fontWeight: "600",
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
    languagesGrid: {
      flexDirection: "row",
      flexWrap: "wrap",
      gap: 8,
    },
    languageOption: {
      width: "48%",
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: colors.background,
      padding: 12,
      borderRadius: 12,
      borderWidth: 1,
      borderColor: colors.border,
      marginBottom: 8,
    },
    colorDot: {
      width: 10,
      height: 10,
      borderRadius: 5,
      marginRight: 8,
    },
    languageOptionText: {
      fontSize: 14,
      color: colors.text,
    },
  });
