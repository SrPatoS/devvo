import { Code2, Rocket, Sparkles, Trophy } from "lucide-react-native";
import React from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { theme } from "@/constants/theme";
import { LinearGradient } from "expo-linear-gradient";
import { Link } from "expo-router";

import { GoogleIconComponent } from "@/components/icons/google-icon.component";
import { Button } from "@/components/ui/button.component";
import { FloatingBackgroundComponent } from "@/components/ui/floating-background.component";
import { GoogleButtonComponent } from "@/components/ui/google-button.component";
import { LogoComponent } from "@/components/ui/logo.component";
import { TransparentCardComponent } from "@/components/ui/transparent-card.component";

export default function Welcome() {
  const onNavigateToLogin = () => {};

  const onNavigateToSignup = () => {};
  const onGoogleSignIn = () => {};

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
              <Sparkles size={14} color={theme.primary} />
              <Text style={styles.badgeText}>Gamificado</Text>
            </View>
            <View style={styles.badge}>
              <Trophy size={14} color={theme.primary} />
              <Text style={styles.badgeText}>Conquistas</Text>
            </View>
            <View style={styles.badge}>
              <Code2 size={14} color={theme.primary} />
              <Text style={styles.badgeText}>Prático</Text>
            </View>
          </View>

          <Button>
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

          <GoogleButtonComponent onPress={onGoogleSignIn} />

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

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  iconFloat: {
    position: "absolute",
  },
  card: {
    width: "90%",
    backgroundColor: "rgba(88,28,135,0.5)",
    borderRadius: 24,
    padding: 24,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.2)",
  },
  logoContainer: {
    alignItems: "center",
    marginBottom: 24,
  },
  logoCircle: {
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
  },
  title: {
    color: theme.font,
    fontSize: 32,
    fontWeight: "bold",
  },
  subtitle: {
    color: theme.secondaryFont,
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
    backgroundColor: theme.container,
    borderColor: theme.border,
  },
  badgeText: {
    color: theme.font,
    marginLeft: 4,
    fontSize: 12,
  },
  primaryButton: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    height: 56,
    borderRadius: 12,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowRadius: 6,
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
    backgroundColor: "rgba(255,255,255,0.3)",
  },
  dividerText: {
    color: "rgba(255,255,255,0.7)",
    marginHorizontal: 8,
  },
  googleButton: {
    backgroundColor: "#fff",
    borderRadius: 12,
    height: 48,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    gap: 8,
  },
  googleText: {
    color: "#333",
    fontSize: 16,
  },
  loginText: {
    color: theme.secondaryFont,
    textAlign: "center",
    marginTop: 16,
  },
  loginLink: {
    color: theme.primary,
    textDecorationLine: "underline",
  },
  bottomGradient: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 100,
  },
});
