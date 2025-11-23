import { useTheme } from "@react-navigation/native";
import { Code2, Rocket, Sparkles, Trophy } from "lucide-react-native";
import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";

import { Link, useRouter } from "expo-router";

import { Button } from "@/components/ui/button.component";
import { FloatingBackgroundComponent } from "@/components/ui/floating-background.component";
import { GoogleButtonComponent } from "@/components/ui/google-button.component";
import { LogoComponent } from "@/components/ui/logo.component";
import { TransparentCardComponent } from "@/components/ui/transparent-card.component";

export default function Welcome() {
  const router = useRouter();
  
  const { colors } = useTheme();
  const styles = getStyles(colors);

  const onNavigateToLogin = () => {
    router.push("/auth/login");
  };

  const onNavigateToSignup = () => {
    router.push("/auth/signup");
  };

  const onSuccessLogin = () => {
    router.replace("/main/dashboard");
  };

  return (
    <FloatingBackgroundComponent>
      <ScrollView
        style={{ width: "100%" }}
        contentContainerStyle={{
          flexGrow: 1,
          alignItems: "center",
          justifyContent: "center",
          padding: 16,
        }}
        showsVerticalScrollIndicator={false}
      >
        <TransparentCardComponent>
          <View style={styles.logoContainer}>
            <LogoComponent />
            <Text style={styles.title}>CodeRocket</Text>
            <Text style={styles.subtitle}>
              Aprenda programação de forma divertida e prática
            </Text>
          </View>

          <View style={styles.badgesContainer}>
            <View style={styles.badge}>
              <Sparkles size={14} color={colors.primary} />
              <Text style={styles.badgeText}>Gamificado</Text>
            </View>
            <View style={styles.badge}>
              <Trophy size={14} color={colors.primary} />
              <Text style={styles.badgeText}>Conquistas</Text>
            </View>
            <View style={styles.badge}>
              <Code2 size={14} color={colors.primary} />
              <Text style={styles.badgeText}>Prático</Text>
            </View>
          </View>

          <Button onPress={onNavigateToSignup}>
            <Rocket size={20} color="white" style={{ marginRight: 6 }} />
            <Text style={styles.primaryButtonText}>
              <Link push href={"/auth/signup"}>
                Começar Jornada
              </Link>
            </Text>
          </Button>

          <View style={styles.dividerContainer}>
            <View style={styles.divider} />
            <Text style={styles.dividerText}>ou</Text>
            <View style={styles.divider} />
          </View>

          <GoogleButtonComponent onSuccess={onSuccessLogin} />

          <Text style={styles.loginText}>
            Já tem uma conta?{" "}
            <Text onPress={onNavigateToLogin} style={styles.loginLink}>
              <Link href={"/auth/login"}>Fazer login</Link>
            </Text>
          </Text>
        </TransparentCardComponent>
      </ScrollView>
    </FloatingBackgroundComponent>
  );
}

const getStyles = (colors: Record<string, any>) =>
  StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
    },
    logoContainer: {
      alignItems: "center",
      marginBottom: 24,
    },
    title: {
      color: colors.text,
      fontSize: 32,
      fontWeight: "bold",
    },
    subtitle: {
      color: colors.text,
      opacity: 0.7,
      fontSize: 16,
      textAlign: "center",
    },
    badgesContainer: {
      flexDirection: "row",
      justifyContent: "center",
      gap: 8,
      marginBottom: 24,
      flexWrap: "wrap",
    },
    badge: {
      flexDirection: "row",
      borderRadius: 19,
      paddingHorizontal: 10,
      paddingVertical: 4,
      alignItems: "center",
      marginHorizontal: 4,
      backgroundColor: "rgba(128, 128, 128, 0.1)",
      borderColor: "rgba(128, 128, 128, 0.2)",
    },
    badgeText: {
      color: colors.text,
      marginLeft: 4,
      fontSize: 12,
    },
    primaryButtonText: {
      color: "white",
      fontSize: 18,
      fontWeight: "600",
    },
    dividerContainer: {
      flexDirection: "row",
      alignItems: "center",
      marginVertical: 16,
    },
    divider: {
      flex: 1,
      height: 1,
      backgroundColor: "rgba(128, 128, 128, 0.3)",
    },
    dividerText: {
      color: "rgba(128, 128, 128, 0.7)",
      marginHorizontal: 8,
    },
    loginText: {
      color: colors.text,
      opacity: 0.7,
      textAlign: "center",
      marginTop: 16,
    },
    loginLink: {
      color: colors.primary,
      textDecorationLine: "underline",
    },
  });
