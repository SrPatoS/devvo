import { Code2, Rocket, Sparkles, Trophy } from "lucide-react-native";
import React from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from "react-native-reanimated";

import { LinearGradient } from "expo-linear-gradient";
import { Link, useNavigation } from "expo-router";

import { GoogleIconComponent } from "@/components/icons/google-icon.component";
import { FloatingBackgroundComponent } from "@/components/ui/floating-background.component";
import { LogoComponent } from "@/components/ui/logo.component";
import { TransparentCardComponent } from "@/components/ui/transparent-card.component";

export default function Welcome() {
  const onNavigateToLogin = () => {};

  const onNavigateToSignup = () => {};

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
              <Sparkles size={14} color="#facc15" />
              <Text style={styles.badgeText}>Gamificado</Text>
            </View>
            <View style={styles.badge}>
              <Trophy size={14} color="#facc15" />
              <Text style={styles.badgeText}>Conquistas</Text>
            </View>
            <View style={styles.badge}>
              <Code2 size={14} color="#facc15" />
              <Text style={styles.badgeText}>Prático</Text>
            </View>
          </View>

          <TouchableOpacity onPress={onNavigateToSignup} activeOpacity={0.8}>
            <LinearGradient
              colors={["#facc15", "#eab308"]}
              style={styles.primaryButton}
            >
              <Rocket size={20} color="#4c1d95" style={{ marginRight: 6 }} />
              <Text style={styles.primaryButtonText}>
                <Link href={"/auth/signup"}>Começar Jornada</Link>
              </Text>
            </LinearGradient>
          </TouchableOpacity>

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
    color: "#fff",
    fontSize: 32,
    fontWeight: "bold",
  },
  subtitle: {
    color: "#fde68a",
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
    backgroundColor: "rgba(255,255,255,0.2)",
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 4,
    alignItems: "center",
    marginHorizontal: 4,
  },
  badgeText: {
    color: "#fff",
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
    color: "#4c1d95",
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
    color: "rgba(255,255,255,0.8)",
    textAlign: "center",
    marginTop: 16,
  },
  loginLink: {
    color: "#facc15",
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
