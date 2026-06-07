import * as Device from "expo-device";
import { Check, Lock, Mail, Rocket, Star, User } from "lucide-react-native";
import { Controller, useForm } from "react-hook-form";
import { ScrollView, StyleSheet, Text, View, TouchableOpacity } from "react-native";
import { useTheme } from "expo-router";

import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useRouter } from "expo-router";
import { z } from "zod";

import { Button } from "@/components/ui/button.component";
import { AuthLandingBackground } from "@/components/ui/auth-landing-background.component";
import { ErrorComponent } from "@/components/ui/error";
import { GoogleButtonComponent } from "@/components/ui/google-button.component";
import { Input } from "@/components/ui/input.component";

import { useSignup } from "@/hooks/use-signup";
import { Analytics } from "@/libs/analytics";

const signupSchema = z.object({
  name: z.string({ message: "Nome inválido" }).min(3, "Nome inválido"),
  email: z.string({ message: "E-mail inválido" }).email("E-mail inválido"),
  password: z
    .string({ message: "Senha obrigatória" })
    .min(6, "Senha deve ter no mínimo 6 caracteres"),
  acceptTerms: z.literal(true, {
    errorMap: () => ({ message: "Você deve aceitar os termos" }),
  }),
});

type SignupFormValues = z.infer<typeof signupSchema>;

export default function SignupScreen() {
  const {
    control,
    handleSubmit,
    getValues,
    setError,
    formState: { errors },
  } = useForm<SignupFormValues>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      acceptTerms: false, // Default to unchecked
    } as any,
  });

  const { isPending, error, mutate } = useSignup();
  const router = useRouter();
  const { colors } = useTheme();
  const styles = getStyles(colors);

  const onSuccessLogin = () => {
    router.replace("/main/dashboard");
  };

  const onSubmit = (data: SignupFormValues) => {
    const { acceptTerms, ...formPayload } = data;
    const deviceInfo = {
      model: Device.modelName,
      os: Device.osName,
      osVersion: Device.osVersion,
    };
    mutate(
      { ...formPayload, device: deviceInfo },
      {
        onSuccess: () => {
          router.push("/auth/difficulty-selection");
        },
        onError: (err: any) => {
          Analytics.logEvent("sign_up_error", {
            error_message: err?.response?.data?.message || err?.message,
          });
        },
      }
    );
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
              <Text style={styles.levelText}>Novo player</Text>
            </View>

            <Text style={styles.brandTitle}>Devvo</Text>
            <Text style={styles.heroTitle}>Comece sua aventura.</Text>
            <Text style={styles.heroSubtitle}>
              Crie sua conta, escolha seu nível e ganhe XP praticando código.
            </Text>
          </View>

          <View style={styles.formPanel}>
            <Controller
              control={control}
              name="name"
              render={({ field: { onChange, value } }) => (
                <View style={styles.fieldContainer}>
                  <Text style={styles.label}>Nome Completo</Text>
                  <Input
                    placeholder="Seu nome"
                    value={value}
                    onChangeText={onChange}
                    icon={<User color={colors.primary} size={20} />}
                  />
                  {errors.name && (
                    <Text style={styles.errorText}>{errors.name.message}</Text>
                  )}
                </View>
              )}
            />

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
                  />
                  {errors.password && (
                    <Text style={styles.errorText}>
                      {errors.password.message}
                    </Text>
                  )}
                </View>
              )}
            />

            <Controller
              control={control}
              name="acceptTerms"
              render={({ field: { onChange, value } }) => (
                <View style={{ marginBottom: 16 }}>
                  <View style={styles.termsContainer}>
                    <TouchableOpacity
                      style={[styles.checkbox, value && styles.checkboxChecked]}
                      onPress={() => onChange(!value)}
                      activeOpacity={0.7}
                    >
                      {value && <Check size={14} color="white" />}
                    </TouchableOpacity>
                    <Text style={styles.termsText}>
                      Li e concordo com os{" "}
                      <Link href="/main/privacy" asChild>
                        <Text style={styles.termsLink}>Termos de Uso e Privacidade</Text>
                      </Link>
                    </Text>
                  </View>
                  {errors.acceptTerms && (
                    <Text style={[styles.errorText, { marginLeft: 0 }]}>
                      {errors.acceptTerms.message}
                    </Text>
                  )}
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
            <Text style={styles.actionText}>Criar Conta</Text>
          </Button>

          <View style={styles.dividerContainer}>
            <View style={styles.divider} />
            <Text style={styles.dividerText}>ou</Text>
            <View style={styles.divider} />
          </View>

          <GoogleButtonComponent
            variant="dark"
            onSuccess={onSuccessLogin}
            onBeforeSignIn={() => {
              const accepted = getValues("acceptTerms");
              if (!accepted) {
                setError("acceptTerms", {
                  type: "manual",
                  message: "Você deve aceitar os termos",
                });
                return false; // Prevent login
              }
              return true; // Allow login
            }}
          />

          <Text style={styles.loginText}>
            Já tem uma conta?{" "}
            <Link href="/auth/login" asChild>
              <Text style={styles.loginLink}>Fazer login</Text>
            </Link>
          </Text>
        </View>
      </ScrollView>
    </AuthLandingBackground>
  );
}

const getStyles = (colors: any) =>
  StyleSheet.create({
    scroll: { flex: 1, width: "100%" },
    scrollContent: {
      flexGrow: 1,
      justifyContent: "center",
      alignItems: "center",
      paddingHorizontal: 22,
      paddingVertical: 34,
    },
    container: { width: "100%", maxWidth: 420 },
    heroSection: {
      alignItems: "center",
      marginBottom: 22,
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
      marginBottom: 16,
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
      fontSize: 38,
      lineHeight: 44,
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
      marginTop: 10,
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
    fieldContainer: { width: "100%", marginBottom: 12 },
    label: { color: colors.text, marginBottom: 6, fontFamily: "InterMedium" },
    errorText: {
      color: colors.notification,
      fontSize: 12,
      marginTop: 4,
      marginLeft: 8,
    },
    actionText: { color: "white", fontFamily: "SpaceGroteskBold", fontSize: 16 },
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
    termsContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        width: '100%',
    },
    checkbox: {
        width: 20,
        height: 20,
        borderRadius: 4,
        borderWidth: 2,
        borderColor: colors.text,
        marginRight: 10,
        alignItems: 'center',
        justifyContent: 'center',
    },
    checkboxChecked: {
        backgroundColor: colors.primary,
        borderColor: colors.primary,
    },
    termsText: {
        fontSize: 14,
        color: colors.text,
        fontFamily: 'InterRegular',
        flex: 1,
    },
    termsLink: {
        color: colors.primary,
        fontFamily: 'InterMedium',
        textDecorationLine: 'underline',
    },
  });
