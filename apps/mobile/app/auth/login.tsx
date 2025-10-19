import { Lock, Mail, Rocket } from "lucide-react-native";
import React from "react";
import { Controller, useForm } from "react-hook-form";
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { zodResolver } from "@hookform/resolvers/zod";
import { isLoading } from "expo-font";
import { LinearGradient } from "expo-linear-gradient";
import { Link, useRouter } from "expo-router";
import { z } from "zod";

import { GoogleIconComponent } from "@/components/icons/google-icon.component";
import { Button } from "@/components/ui/button.component";
import { ErrorComponent } from "@/components/ui/error";
import { FloatingBackgroundComponent } from "@/components/ui/floating-background.component";
import { Input } from "@/components/ui/input.component";
import { LogoComponent } from "@/components/ui/logo.component";
import { TransparentCardComponent } from "@/components/ui/transparent-card.component";

import { useLogin } from "@/hooks/use-login";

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

  const onSubmit = async (data: LoginFormValues) => {
    await login(data)
      .then(() => {
        router.replace("/main/dashboard");
      })
      .catch((err) => {});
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
        <TransparentCardComponent>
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
                    icon={<Mail color="#C084FC" size={20} />}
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
                    icon={<Lock color="#C084FC" size={20} />}
                    style={{ marginLeft: 8 }}
                  />
                  {errors.password && (
                    <Text style={styles.errorText}>
                      {errors.password.message}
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
            a
            loading={isPending}
          >
            <Rocket color="#4c1d95" size={20} style={{ marginRight: 6 }} />
            <Text style={styles.loginButtonText}>Entrar</Text>
          </Button>

          <View style={styles.dividerContainer}>
            <View style={styles.divider} />
            <Text style={styles.dividerText}>ou</Text>
            <View style={styles.divider} />
          </View>

          <TouchableOpacity style={styles.googleButton}>
            <GoogleIconComponent />
            <Text style={styles.googleText}>Entrar com Google</Text>
          </TouchableOpacity>

          <Text style={styles.loginText}>
            Não tem uma conta?{" "}
            <Link href="/auth/signup" asChild>
              <Text style={styles.loginLink}>Criar conta</Text>
            </Link>
          </Text>
        </TransparentCardComponent>
      </ScrollView>
    </FloatingBackgroundComponent>
  );
}

const styles = StyleSheet.create({
  serverErrorContainer: {
    backgroundColor: "rgba(239, 68, 68, 0.2)",
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "rgba(239, 68, 68, 0.4)",
  },
  errorText: {
    color: "#FCD34D",
    fontSize: 12,
    marginTop: 4,
    marginLeft: 8,
  },
  serverErrorText: {
    color: "#fca5a5",
    fontSize: 14,
    textAlign: "center",
  },
  container: { flex: 1 },
  iconFloat: { position: "absolute" },
  card: {
    width: "90%",
    maxWidth: 360,
    padding: 24,
    borderRadius: 24,
    backgroundColor: "rgba(88,28,135,0.5)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.2)",
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 5,
    alignItems: "center",
  },
  logoContainer: { alignItems: "center", marginBottom: 24 },
  logoCircle: { borderRadius: 16, padding: 16, marginBottom: 12 },
  title: {
    fontSize: 28,
    color: "#fff",
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: "#FCD34D",
    textAlign: "center",
    marginBottom: 16,
  },
  label: { color: "#fff", marginBottom: 4 },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.9)",
    borderRadius: 12,
    height: 48,
  },
  forgot: {
    color: "#FCD34D",
    fontSize: 12,
    textDecorationLine: "underline",
    alignSelf: "flex-end",
    marginBottom: 8,
  },
  loginButton: {
    borderRadius: 12,
    height: 48,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
    flexDirection: "row",
    width: "100%",
  },
  loginButtonText: { color: "#4c1d95", fontWeight: "600", fontSize: 16 },
  dividerContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 16,
    width: "100%",
  },
  divider: { flex: 1, height: 1, backgroundColor: "rgba(255,255,255,0.3)" },
  dividerText: { marginHorizontal: 8, color: "rgba(255,255,255,0.7)" },
  googleButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#fff",
    borderRadius: 12,
    height: 48,
    marginBottom: 16,
    width: "100%",
  },
  googleText: { color: "#333", marginLeft: 8 },
  loginText: { color: "rgba(255,255,255,0.8)", textAlign: "center" },
  loginLink: { color: "#FACC15", textDecorationLine: "underline" },
});
