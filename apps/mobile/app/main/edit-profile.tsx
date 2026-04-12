import { useTheme } from "@react-navigation/native";
import { StatusBar } from "expo-status-bar";
import {
  AlertTriangle,
  BarChart,
  Check,
  ChevronLeft,
  Code,
  Mail,
  Palette,
  Trash2,
  User,
} from "lucide-react-native";
import React, { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

import { zodResolver } from "@hookform/resolvers/zod";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { z } from "zod";

import { IconComponent } from "@/components/icons/icon.component";
import { ProfileSkeleton } from "@/components/ui/profile-skeleton.component";
import { Skeleton } from "@/components/ui/skeleton.component";
import { GamifiedAvatar } from "@/components/ui/gamified-avatar.component";
import { CustomSlider } from "@/components/ui/slider.component";

import { useCustomAlert } from "@/hooks/use-custom-alert";
import { registerForPushNotificationsAsync } from "@/hooks/use-push-notifications";
import { useReferences } from "@/hooks/use-references";
import {
  useUpdatePushToken,
  useUpdateUserProfile,
  useUserProfile,
} from "@/hooks/use-user-profile";

const profileSchema = z.object({
  name: z
    .string({ required_error: "Nome é obrigatório" })
    .min(3, "Nome deve ter pelo menos 3 caracteres"),
  username: z.string().optional(),
  bio: z.string().optional(),
  dailyGoal: z
    .string()
    .refine(
      (val) => !isNaN(Number(val)) && Number(val) >= 10 && Number(val) <= 1000,
      {
        message: "A meta diária deve estar entre 10 e 1000 XP",
      },
    ),
  interestedLanguages: z.array(z.string()),
  difficultyLevel: z.string({
    required_error: "Selecione um nível de dificuldade",
  }),
});

type ProfileFormValues = z.infer<typeof profileSchema>;

export default function EditProfileScreen() {
  const { colors } = useTheme();
  const styles = getStyles(colors);
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { data: profile, isLoading } = useUserProfile();
  const { mutateAsync: updateProfile, isPending } = useUpdateUserProfile();
  const { mutate: updatePushToken } = useUpdatePushToken();
  const { showAlert, AlertComponent } = useCustomAlert();

  const { data: references } = useReferences();

  const {
    control,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors },
  } = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: "",
      username: "",
      bio: "",
      dailyGoal: "100",
      interestedLanguages: [],
      difficultyLevel: "",
    },
  });

  const interestedLanguages = watch("interestedLanguages");
  const difficultyLevel = watch("difficultyLevel");

  useEffect(() => {
    if (profile) {
      reset({
        name: profile.name,
        username: profile.username || "",
        bio: profile.bio || "",
        dailyGoal: String(profile.dailyGoal || 100),
        interestedLanguages: profile.interestedLanguages || [],
        difficultyLevel: profile.difficultyLevel || "",
      });
    }
  }, [profile, reset]);

  const toggleLanguage = (langId: string) => {
    const current = interestedLanguages || [];
    if (current.includes(langId)) {
      setValue(
        "interestedLanguages",
        current.filter((id) => id !== langId),
      );
    } else {
      setValue("interestedLanguages", [...current, langId]);
    }
  };

  const onSubmit = async (data: ProfileFormValues) => {
    await updateProfile({
      name: data.name,
      username: data.username || undefined,
      bio: data.bio || undefined,
      interestedLanguages: data.interestedLanguages,
      difficultyLevel: data.difficultyLevel,
      dailyGoal: parseInt(data.dailyGoal),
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
      <StatusBar style="auto" />
      
      {/* Premium Sticky Header */}
      <View style={[styles.headerWrapper, { paddingTop: insets.top }]}>
        <View style={styles.headerContent}>
          <TouchableOpacity onPress={handleCancel} style={styles.backIconButton}>
            <ChevronLeft color={colors.text} size={28} />
          </TouchableOpacity>
          <View style={styles.titleContainer}>
            <Text style={styles.headerSubtitle}>Personalize suas informações</Text>
            <Text style={styles.headerTitle}>Editar Perfil</Text>
          </View>
          <View style={styles.statsContainer} />
        </View>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Profile Picture Section */}
        <View style={styles.section}>
          <View style={styles.avatarSection}>
            <TouchableOpacity 
              style={styles.avatarContainer}
              onPress={() => router.push("/main/avatar-editor")}
            >
              <GamifiedAvatar
                uri={profile.profilePicture}
                size={80}
              />
              <View style={styles.cameraIconContainer}>
                <Palette size={14} color="white" />
              </View>
            </TouchableOpacity>
            <View style={styles.avatarTextContainer}>
              <Text style={styles.avatarTitle}>Foto ou Avatar</Text>
              <TouchableOpacity onPress={() => router.push("/main/avatar-editor")}>
                 <Text style={{ color: colors.primary, fontFamily: "SpaceGroteskBold", fontSize: 13 }}>Personalizar Avatar Gamificado</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Personal Information */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <User color={colors.primary} size={20} />
            <Text style={styles.sectionTitle}>Informações Pessoais</Text>
          </View>

          <Controller
            control={control}
            name="name"
            render={({ field: { onChange, value } }) => (
              <View style={styles.formGroup}>
                <Text style={styles.label}>Nome Completo</Text>
                <TextInput
                  style={styles.input}
                  value={value}
                  onChangeText={onChange}
                  placeholder="Seu nome completo"
                  placeholderTextColor={colors.text + "80"}
                />
                {errors.name && (
                  <Text style={styles.errorText}>{errors.name.message}</Text>
                )}
              </View>
            )}
          />

          <Controller
            control={control}
            name="username"
            render={({ field: { onChange, value } }) => (
              <View style={styles.formGroup}>
                <Text style={styles.label}>Nome de Usuário</Text>
                <TextInput
                  style={styles.input}
                  value={value}
                  onChangeText={onChange}
                  placeholder="seu_usuario"
                  placeholderTextColor={colors.text + "80"}
                  autoCapitalize="none"
                />
              </View>
            )}
          />

          <View style={styles.formGroup}>
            <Text style={styles.label}>E-mail</Text>
            <View style={styles.emailContainer}>
              <Mail color={colors.text} size={16} style={{ opacity: 0.5 }} />
              <Text style={styles.emailText}>{profile.email}</Text>
            </View>
          </View>

          <Controller
            control={control}
            name="bio"
            render={({ field: { onChange, value } }) => (
              <View style={styles.formGroup}>
                <Text style={styles.label}>Bio</Text>
                <TextInput
                  style={[styles.input, styles.textArea]}
                  value={value}
                  onChangeText={onChange}
                  placeholder="Conte um pouco sobre você..."
                  placeholderTextColor={colors.text + "80"}
                  multiline
                  numberOfLines={3}
                />
              </View>
            )}
          />

          <Controller
            control={control}
            name="dailyGoal"
            render={({ field: { onChange, value } }) => (
              <View style={styles.formGroup}>
                <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                  <Text style={styles.label}>Meta Diária de XP</Text>
                  <Text style={{ fontSize: 18, fontFamily: "SpaceGroteskBold", color: colors.primary }}>{value} XP</Text>
                </View>
                
                <CustomSlider
                  min={10}
                  max={1000}
                  step={10}
                  value={Number(value)}
                  onChange={(val) => onChange(String(val))}
                />

                {errors.dailyGoal && (
                  <Text style={styles.errorText}>
                    {errors.dailyGoal.message}
                  </Text>
                )}
                <Text style={styles.hint}>Arraste a barra para ajustar sua meta diária</Text>
              </View>
            )}
          />
        </View>

        {/* Difficulty Selection */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <BarChart color={colors.primary} size={20} />
            <Text style={styles.sectionTitle}>Nível de Dificuldade</Text>
          </View>
          <Text style={styles.label}>Selecione seu nível de experiência</Text>
          <View>
            {references?.difficulties.map((diff) => {
              const isSelected = difficultyLevel === diff.id;
              return (
                <TouchableOpacity
                  key={diff.id}
                  style={[
                    styles.languageOption,
                    { width: "100%", marginBottom: 8 },
                    isSelected && {
                      backgroundColor: diff.color + "20",
                      borderColor: diff.color,
                    },
                  ]}
                  onPress={() => setValue("difficultyLevel", diff.id)}
                >
                  <View
                    style={[
                      styles.colorDot,
                      { backgroundColor: diff.color + "20" },
                    ]}
                  >
                    <IconComponent
                      icon={diff.icon}
                      size={16}
                      color={diff.color}
                    />
                  </View>
                  <View style={{ flex: 1, marginLeft: 12 }}>
                    <Text
                      style={[
                        styles.languageOptionText,
                        isSelected && { color: diff.color, fontWeight: "bold" },
                      ]}
                    >
                      {diff.title}
                    </Text>
                    <Text
                      style={{ fontSize: 12, color: colors.text, opacity: 0.7 }}
                    >
                      {diff.description}
                    </Text>
                  </View>
                  {isSelected && <Check size={16} color={diff.color} />}
                </TouchableOpacity>
              );
            })}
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
              const isSelected = interestedLanguages?.includes(lang.id);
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
                    style={[
                      styles.colorDot,
                      { backgroundColor: lang.color + "20" },
                    ]}
                  >
                    <IconComponent
                      icon={lang.icon || "Code"}
                      size={16}
                      color={lang.color}
                    />
                  </View>
                  <Text
                    style={[
                      styles.languageOptionText,
                      isSelected && { color: lang.color, fontWeight: "bold" },
                    ]}
                  >
                    {lang.name}
                  </Text>
                  {isSelected && (
                    <Check
                      size={16}
                      color={lang.color}
                      style={{ marginLeft: "auto" }}
                    />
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

          <TouchableOpacity
            style={[styles.settingItem, { borderBottomWidth: 0 }]}
            onPress={() => router.push("/main/advanced-settings")}
          >
            <Text style={styles.settingText}>Configurações Avançadas</Text>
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
            onPress={handleSubmit(onSubmit)}
            disabled={isPending}
          >
          <View style={{ width: "100%", height: 20, alignItems: 'center', justifyContent: 'center' }}>
            {isPending ? (
              <Skeleton 
                width="60%" 
                height={20} 
                borderRadius={10} 
                style={{ backgroundColor: "transparent", opacity: 0.5 }} 
              />
            ) : (
              <Text style={styles.saveButtonText}>Salvar Alterações</Text>
            )}
          </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.cancelButton} onPress={handleCancel}>
            <Text style={styles.cancelButtonText}>Cancelar</Text>
          </TouchableOpacity>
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
    errorText: {
      color: "#ff6b6b",
      fontSize: 12,
      marginTop: 4,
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
      width: 28,
      height: 28,
      borderRadius: 14,
      justifyContent: "center",
      alignItems: "center",
    },
    languageOptionText: {
      fontSize: 14,
      color: colors.text,
    },
  });
