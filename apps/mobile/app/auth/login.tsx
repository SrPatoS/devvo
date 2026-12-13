import * as Device from "expo-device";
import { Lock, Mail, Rocket, Star } from "lucide-react-native";
import { Controller, useForm } from "react-hook-form";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useTheme } from "expo-router";

import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useRouter } from "expo-router";
import { z } from "zod";

import { Button } from "@/components/ui/button.component";
import { AuthLandingBackground } from "@/components/ui/auth-landing-background.component";
import { ErrorComponent } from "@/components/ui/error";
import { GoogleButtonComponent } from "@/components/ui/google-button.component";
import { Input } from "@/components/ui/input.component";
import { useLogin } from "@/hooks/use-login";
import { registerForPushNotificationsAsync } from "@/hooks/use-push-notifications";
import { useUpdatePushToken } from "@/hooks/use-user-profile";
import { Analytics } from "@/libs/analytics";

const loginSchema = z.object({
  email: z.string({ message: "E-mail inválido" }).email("E-mail inválido"),
  password: z
    .string({ message: "Senha obrigatória" })
    .min(6, "Senha deve ter no mínimo 6 caracteres"),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export default function LoginScreen() {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });
  const { mutateAsync: login, isPending, error } = useLogin();
  const router = useRouter();
  const { colors } = useTheme();
  const styles = getStyles(colors);

  const onSubmit = async (data: LoginFormValues) => {
    const deviceInfo = {
      model: Device.modelName,
      os: Device.osName,
      osVersion: Device.osVersion,
    };
    await login({ ...data, device: deviceInfo })
      .then(() => {
        onSuccessLogin();
      })
      .catch((err) => {
        Analytics.logEvent("login_error", {
          error_message: err?.response?.data?.message || err?.message,
        });
      });
  };

  const { mutate: updatePushToken } = useUpdatePushToken();

  const onSuccessLogin = async () => {
    try {
      const token = await registerForPushNotificationsAsync();
      if (token) {
        updatePushToken(token);
      }
    } catch (e) {
      console.log(e);
    }
    router.replace("/main/dashboard");
  };

  return (
    <AuthLandingBackground>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.container}>
          <View style={styles.heroSection}>
            <View style={styles.levelPill}>
              <Star color="#FACC15" fill="#FACC15" size={14} />
              <Text style={styles.levelText}>Checkpoint</Text>
            </View>

            <Text style={styles.brandTitle}>Devvo</Text>
            <Text style={styles.heroTitle}>Continue sua jornada.</Text>
            <Text style={styles.heroSubtitle}>
              Entre para manter seu streak, ganhar XP e seguir evoluindo.
            </Text>
          </View>

          <View style={styles.formPanel}>
            <Controller
              control={control}
              name="email"
              render={({ field: { onChange, value } }) => (
                <View style={styles.fieldContainer}>
                  <Text style={styles.label}>E-mail</Text>
                  <Input
                    placeholder="seu@email.com"
                    value={value}
                    onChangeText={onChange}
                    icon={<Mail color={colors.primary} size={20} />}
                    style={{ marginLeft: 8 }}
                  />
                  {errors.email && (
                    <Text style={styles.errorText}>{errors.email.message}</Text>
                  )}
                </View>
              )}
            />

            <Controller
              control={control}
              name="password"
              render={({ field: { onChange, value } }) => (
                <View style={styles.fieldContainer}>
                  <Text style={styles.label}>Senha</Text>
                  <Input
                    placeholder="••••••••"
                    secureTextEntry
                    value={value}
                    onChangeText={onChange}
                    icon={<Lock color={colors.primary} size={20} />}
                    style={{ marginLeft: 8 }}
                  />
                  {errors.password && (
                    <Text style={styles.errorText}>
                      {errors.password.message}
                    </Text>
                  )}
                  <TouchableOpacity 
                    onPress={() => router.push("/auth/forgot-password")} 
                    style={{ alignSelf: "flex-end", marginTop: 6 }}
                  >
                    <Text style={{ color: colors.primary, fontSize: 13, fontFamily: "InterMedium" }}>
                      Esqueci minha senha
                    </Text>
                  </TouchableOpacity>
                </View>
              )}
            />

            {error && <ErrorComponent message={error.response?.data.message} />}
          </View>

          <Button
            onPress={handleSubmit(onSubmit)}
            style={{ width: "100%" }}
            loading={isPending}
          >
            <Rocket color="white" size={20} style={{ marginRight: 6 }} />
            <Text style={styles.loginButtonText}>Entrar</Text>
          </Button>

          <View style={styles.dividerContainer}>
            <View style={styles.divider} />
            <Text style={styles.dividerText}>ou</Text>
            <View style={styles.divider} />
          </View>

          <GoogleButtonComponent variant="dark" onSuccess={onSuccessLogin} />

          <Text style={styles.loginText}>
            Não tem uma conta?{" "}
            <Link href="/auth/signup" asChild>
              <Text style={styles.loginLink}>Criar conta</Text>
            </Link>
          </Text>
        </View>
      </ScrollView>
    </AuthLandingBackground>
  );
}

const getStyles = (colors: any) =>
  StyleSheet.create({
    errorText: {
      color: colors.notification,
      fontSize: 12,
      marginTop: 4,
      marginLeft: 8,
    },
    scroll: { flex: 1, width: "100%" },
    scrollContent: {
      flexGrow: 1,
      justifyContent: "center",
      alignItems: "center",
      paddingHorizontal: 22,
      paddingVertical: 42,
    },
    container: { width: "100%", maxWidth: 420 },
    heroSection: {
      alignItems: "center",
      marginBottom: 26,
    },
    levelPill: {
      flexDirection: "row",
      alignItems: "center",
      gap: 7,
      paddingHorizontal: 14,
      paddingVertical: 8,
      borderRadius: 999,
      backgroundColor: String(colors.primary) + "18",
      borderWidth: 1,
      borderColor: String(colors.primary) + "55",
      marginBottom: 18,
    },
    levelText: {
      color: colors.primary,
      fontSize: 12,
      fontFamily: "SpaceGroteskBold",
      textTransform: "uppercase",
      letterSpacing: 0,
    },
    brandTitle: {
      fontSize: 24,
      color: colors.text,
      fontFamily: "SpaceGroteskBold",
      marginBottom: 8,
    },
    heroTitle: {
      fontSize: 40,
      lineHeight: 46,
      color: colors.text,
      fontFamily: "SpaceGroteskBold",
      textAlign: "center",
    },
    heroSubtitle: {
      fontSize: 16,
      lineHeight: 23,
      color: colors.text,
      opacity: 0.72,
      textAlign: "center",
      marginTop: 12,
      fontFamily: "InterRegular",
    },
    formPanel: {
      width: "100%",
      padding: 16,
      borderRadius: 8,
      backgroundColor: colors.card,
      borderWidth: 1,
      borderColor: colors.border,
      marginBottom: 16,
    },
    fieldContainer: { marginBottom: 12 },
    label: { color: colors.text, marginBottom: 6, fontFamily: "InterMedium" },
    loginButtonText: { color: "white", fontFamily: "SpaceGroteskBold", fontSize: 16 },
    dividerContainer: {
      flexDirection: "row",
      alignItems: "center",
      marginVertical: 16,
      width: "100%",
    },
    divider: { flex: 1, height: 1, backgroundColor: "rgba(128, 128, 128, 0.3)" },
    dividerText: { marginHorizontal: 8, color: colors.text, opacity: 0.7, fontFamily: "InterRegular" },
    loginText: { color: colors.text, textAlign: "center", marginTop: 10, opacity: 0.7, fontFamily: "InterRegular" },
    loginLink: { color: colors.primary, textDecorationLine: "underline", fontFamily: "InterMedium" },
  });
