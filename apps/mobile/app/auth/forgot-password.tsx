import { ArrowLeft, Lock, Mail, ShieldCheck } from "lucide-react-native";
import React, { useState } from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useTheme } from "@react-navigation/native";
import { useRouter } from "expo-router";

import { Button } from "@/components/ui/button.component";
import { ErrorComponent } from "@/components/ui/error";
import { FloatingBackgroundComponent } from "@/components/ui/floating-background.component";
import { Input } from "@/components/ui/input.component";
import { LogoComponent } from "@/components/ui/logo.component";

import { useSendResetCode, useResetPassword } from "@/hooks/use-forgot-password";

export default function ForgotPasswordScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const styles = getStyles(colors);

  const [step, setStep] = useState(1);
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [localError, setLocalError] = useState("");

  const { mutateAsync: sendCode, isPending: isSendingCode } = useSendResetCode();
  const { mutateAsync: resetPassword, isPending: isResetting } = useResetPassword();

  const handleSendCode = async () => {
    if (!email.includes("@")) {
      setLocalError("E-mail inválido");
      return;
    }
    setLocalError("");
    try {
      await sendCode(email);
      setStep(2);
    } catch (err: any) {
      setLocalError(err.response?.data?.message || "Erro ao enviar código");
    }
  };

  const handleResetPassword = async () => {
    if (code.length < 4) {
      setLocalError("Código inválido");
      return;
    }
    if (newPassword.length < 6) {
      setLocalError("A senha deve ter pelo menos 6 caracteres");
      return;
    }
    setLocalError("");
    try {
      await resetPassword({ email, code, newPassword });
      alert("Senha redefinida com sucesso!");
      router.replace("/auth/login");
    } catch (err: any) {
      setLocalError(err.response?.data?.message || "Erro ao redefinir senha");
    }
  };

  return (
    <FloatingBackgroundComponent>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <ArrowLeft color={colors.text} size={24} />
        </TouchableOpacity>

        <View style={{ width: "95%" }}>
          <View style={styles.logoContainer}>
            <LogoComponent />
            <Text style={styles.title}>Recuperar Senha</Text>
            <Text style={styles.subtitle}>
              {step === 1
                ? "Insira seu e-mail para receber o código de verificação"
                : "Insira o código enviado para o seu e-mail e sua nova senha"}
            </Text>
          </View>

          {localError ? <ErrorComponent message={localError} /> : null}

          {step === 1 ? (
            <View style={{ marginBottom: 16 }}>
              <Text style={styles.label}>E-mail</Text>
              <Input
                placeholder="seu@email.com"
                value={email}
                onChangeText={setEmail}
                autoCapitalize="none"
                icon={<Mail color={colors.text} size={20} />}
                style={{ marginLeft: 8 }}
              />
              <Button
                onPress={handleSendCode}
                style={{ width: "100%", marginTop: 16 }}
                loading={isSendingCode}
              >
                <Text style={styles.buttonText}>Enviar Código</Text>
              </Button>
            </View>
          ) : (
            <View style={{ marginBottom: 16 }}>
              <View style={{ marginBottom: 12 }}>
                <Text style={styles.label}>Código</Text>
                <Input
                  placeholder="Código de 4 ou 6 dígitos"
                  value={code}
                  onChangeText={setCode}
                  keyboardType="numeric"
                  icon={<ShieldCheck color={colors.text} size={20} />}
                  style={{ marginLeft: 8 }}
                />
              </View>

              <View style={{ marginBottom: 12 }}>
                <Text style={styles.label}>Nova Senha</Text>
                <Input
                  placeholder="••••••••"
                  secureTextEntry
                  value={newPassword}
                  onChangeText={setNewPassword}
                  icon={<Lock color={colors.text} size={20} />}
                  style={{ marginLeft: 8 }}
                />
              </View>

              <Button
                onPress={handleResetPassword}
                style={{ width: "100%", marginTop: 16 }}
                loading={isResetting}
              >
                <Text style={styles.buttonText}>Redefinir Senha</Text>
              </Button>
              
              <TouchableOpacity onPress={() => setStep(1)} style={{ marginTop: 12, alignSelf: "center" }}>
                <Text style={{ color: colors.primary, fontFamily: "InterMedium" }}>Reenviar código</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </ScrollView>
    </FloatingBackgroundComponent>
  );
}

const getStyles = (colors: any) =>
  StyleSheet.create({
    scrollContent: {
      flexGrow: 1,
      justifyContent: "center",
      alignItems: "center",
      padding: 16,
    },
    backButton: {
      position: "absolute",
      top: 50,
      left: 20,
      padding: 8,
      zIndex: 10,
    },
    logoContainer: { alignItems: "center", marginBottom: 24 },
    title: {
      fontSize: 26,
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
    buttonText: { color: "white", fontFamily: "SpaceGroteskBold", fontSize: 16 },
  });
