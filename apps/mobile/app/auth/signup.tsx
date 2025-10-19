import { useRoute } from "@react-navigation/core";
import { Lock, Mail, Rocket, User } from "lucide-react-native";
import React from "react";
import { Controller, useForm } from "react-hook-form";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { theme } from "@/constants/theme";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useRouter } from "expo-router";
import { z } from "zod";

import { GoogleIconComponent } from "@/components/icons/google-icon.component";
import { Button } from "@/components/ui/button.component";
import { ErrorComponent } from "@/components/ui/error";
import { FloatingBackgroundComponent } from "@/components/ui/floating-background.component";
import { Input } from "@/components/ui/input.component";
import { LogoComponent } from "@/components/ui/logo.component";
import { TransparentCardComponent } from "@/components/ui/transparent-card.component";

import { useSignup } from "@/hooks/use-signup";

const signupSchema = z.object({
  name: z.string({ message: "Nome inválido" }).min(3, "Nome inválido"),
  email: z.string({ message: "E-mail inválido" }).email("E-mail inválido"),
  password: z
    .string({ message: "Senha obrigatória" })
    .min(6, "Senha deve ter no mínimo 6 caracteres"),
});

type SignupFormValues = z.infer<typeof signupSchema>;

export default function SignupScreen() {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<SignupFormValues>({
    resolver: zodResolver(signupSchema),
  });
  const { mutateAsync: signup, isPending, error, isSuccess } = useSignup();
  const router = useRouter();

  const onSubmit = async (data: SignupFormValues) => {
    await signup(data).catch(() => {});
  };

  if (isSuccess) {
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
              <Text style={styles.title}>Conta criada com sucesso!</Text>
              <Text style={styles.subtitle}>
                Agora você pode fazer login e começar sua jornada
              </Text>
              <Button
                style={{ width: "100%" }}
                onPress={() => router.push("/auth/login")}
              >
                <Rocket color="#4c1d95" size={20} style={{ marginRight: 6 }} />
                <Text style={styles.actionText}>Vamos fazer Login</Text>
              </Button>
            </View>
          </TransparentCardComponent>
        </ScrollView>
      </FloatingBackgroundComponent>
    );
  }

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
            <Text style={styles.title}>Junte-se ao CodeRocket!</Text>
            <Text style={styles.subtitle}>
              Inicie sua aventura de programação
            </Text>
          </View>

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
                  icon={<User color="#C084FC" size={20} />}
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
                  icon={<Mail color="#C084FC" size={20} />}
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
                  icon={<Lock color="#C084FC" size={20} />}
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

          <Button
            onPress={handleSubmit(onSubmit)}
            style={{ width: "100%" }}
            loading={isPending}
          >
            <Rocket color="black" size={20} style={{ marginRight: 6 }} />
            <Text style={styles.actionText}>Criar Conta</Text>
          </Button>

          <View style={styles.dividerContainer}>
            <View style={styles.divider} />
            <Text style={styles.dividerText}>ou</Text>
            <View style={styles.divider} />
          </View>

          <TouchableOpacity style={styles.googleButton}>
            <GoogleIconComponent />
            <Text style={styles.googleText}>Cadastrar com Google</Text>
          </TouchableOpacity>

          <Text style={styles.loginText}>
            Já tem uma conta?{" "}
            <Link href="/auth/login" asChild>
              <Text style={styles.loginLink}>Fazer login</Text>
            </Link>
          </Text>
        </TransparentCardComponent>
      </ScrollView>
    </FloatingBackgroundComponent>
  );
}

const styles = StyleSheet.create({
  logoContainer: { alignItems: "center", marginBottom: 24 },
  logoCircle: {
    backgroundColor: "#facc15",
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
  },
  title: {
    fontSize: 28,
    color: "#fff",
    fontWeight: "700",
    textAlign: "center",
  },
  subtitle: {
    fontSize: 14,
    color: "#FCD34D",
    textAlign: "center",
    marginBottom: 16,
  },
  fieldContainer: { width: "100%", marginBottom: 12 },
  label: { color: "#fff", marginBottom: 4 },
  errorText: {
    color: "#FCD34D",
    fontSize: 12,
    marginTop: 4,
    marginLeft: 8,
  },
  actionButton: {
    borderRadius: 12,
    height: 48,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    width: "100%",
    marginBottom: 12,
  },
  actionText: { color: "black", fontWeight: "600", fontSize: 16 },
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
