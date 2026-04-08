import * as Device from "expo-device";
import { Lock, Mail, Rocket } from "lucide-react-native";
import React from "react";
import { Controller, useForm } from "react-hook-form";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useTheme } from "@react-navigation/native";

import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useRouter } from "expo-router";
import { z } from "zod";

import { Button } from "@/components/ui/button.component";
import { ErrorComponent } from "@/components/ui/error";
import { FloatingBackgroundComponent } from "@/components/ui/floating-background.component";
import { GoogleButtonComponent } from "@/components/ui/google-button.component";
import { Input } from "@/components/ui/input.component";
import { LogoComponent } from "@/components/ui/logo.component";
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
    <FloatingBackgroundComponent>
      <ScrollView
        contentContainerStyle={{
          flexGrow: 1,
          justifyContent: "center",
          alignItems: "center",
          padding: 16,
        }}
        showsVerticalScrollIndicator={false}
      >
        <View style={{ width: "95%" }}>
          <View style={styles.logoContainer}>
            <LogoComponent />
            <Text style={styles.title}>Bem-vindo de volta!</Text>
            <Text style={styles.subtitle}>
              Continue sua jornada de aprendizado
            </Text>
          </View>

          <View style={{ width: "100%", marginBottom: 16 }}>
            <Controller
              control={control}
              name="email"
              render={({ field: { onChange, value } }) => (
                <View style={{ marginBottom: 12 }}>
                  <Text style={styles.label}>E-mail</Text>
                  <Input
                    placeholder="seu@email.com"
                    value={value}
                    onChangeText={onChange}
                    icon={<Mail color={colors.text} size={20} />}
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
                <View style={{ marginBottom: 12 }}>
                  <Text style={styles.label}>Senha</Text>
                  <Input
                    placeholder="••••••••"
                    secureTextEntry
                    value={value}
                    onChangeText={onChange}
                    icon={<Lock color={colors.text} size={20} />}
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

          <GoogleButtonComponent onSuccess={onSuccessLogin} />

          <Text style={styles.loginText}>
            Não tem uma conta?{" "}
            <Link href="/auth/signup" asChild>
              <Text style={styles.loginLink}>Criar conta</Text>
            </Link>
          </Text>
        </View>
      </ScrollView>
    </FloatingBackgroundComponent>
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
    logoContainer: { alignItems: "center", marginBottom: 24 },
    title: {
      fontSize: 28,
      color: colors.text,
      fontFamily: "SpaceGroteskBold",
      textAlign: "center",
      marginBottom: 4,
    },
    subtitle: {
      fontSize: 14,
      color: colors.text,
      opacity: 0.7,
      textAlign: "center",
      marginBottom: 16,
      fontFamily: "InterRegular",
    },
    label: { color: colors.text, marginBottom: 4, fontFamily: "InterMedium" },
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