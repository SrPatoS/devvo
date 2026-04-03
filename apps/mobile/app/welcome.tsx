import { useTheme } from "@react-navigation/native";
import { Rocket, Trophy, GraduationCap, Zap } from "lucide-react-native";
import React, { useEffect } from "react";
import { ScrollView, StyleSheet, Text, View, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withTiming, 
  withDelay, 
  withSpring,
} from "react-native-reanimated";

import { Button } from "@/components/ui/button.component";
import { FloatingBackgroundComponent } from "@/components/ui/floating-background.component";
import { GoogleButtonComponent } from "@/components/ui/google-button.component";
import { LogoComponent } from "@/components/ui/logo.component";

const FeatureHighlight = ({ icon: Icon, title, subtitle, index }: { icon: any, title: string, subtitle: string, index: number }) => {
  const { colors } = useTheme();
  const opacity = useSharedValue(0);
  const translateY = useSharedValue(30);

  useEffect(() => {
    // Slower base delay (1200ms) + slower step (400ms) for a more relaxed reveal
    opacity.value = withDelay(1200 + index * 400, withTiming(1, { duration: 1000 }));
    translateY.value = withDelay(1200 + index * 400, withSpring(0, { damping: 15, stiffness: 80 }));
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateY: translateY.value }],
  }));

  return (
    <Animated.View style={[styles.featureCard, animatedStyle, { backgroundColor: colors.card, borderColor: colors.border }]}>
      <View style={[styles.featureIconBox, { backgroundColor: colors.primary + "15" }]}>
        <Icon size={22} color={colors.primary} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={[styles.featureTitle, { color: colors.text }]}>{title}</Text>
        <Text style={[styles.featureSubtitle, { color: colors.text }]}>{subtitle}</Text>
      </View>
    </Animated.View>
  );
};

export default function Welcome() {
  const router = useRouter();
  const { colors } = useTheme();
  
  // Animation shared values
  const logoScale = useSharedValue(0.4);
  const logoOpacity = useSharedValue(0);
  const contentTranslateY = useSharedValue(20);
  const contentOpacity = useSharedValue(0);

  useEffect(() => {
    // Logo appears first smoothly
    logoScale.value = withSpring(1, { damping: 12, stiffness: 100 });
    logoOpacity.value = withTiming(1, { duration: 1200 });
    
    // Content starts appearing after 800ms
    contentTranslateY.value = withDelay(800, withSpring(0, { damping: 15, stiffness: 80 }));
    contentOpacity.value = withDelay(800, withTiming(1, { duration: 1200 }));
  }, []);

  const logoAnimatedStyle = useAnimatedStyle(() => ({
    opacity: logoOpacity.value,
    transform: [{ scale: logoScale.value }],
  }));

  const contentAnimatedStyle = useAnimatedStyle(() => ({
    opacity: contentOpacity.value,
    transform: [{ translateY: contentTranslateY.value }],
  }));

  const onNavigateToLogin = () => router.push("/auth/login");
  const onNavigateToSignup = () => router.push("/auth/signup");
  const onSuccessLogin = () => router.replace("/main/dashboard");

  return (
    <FloatingBackgroundComponent>
      <ScrollView
        style={{ flex: 1, width: "100%" }}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View style={[styles.headerSection, logoAnimatedStyle]}>
          <LogoComponent />
          <View style={styles.appNameRow}>
            <Text style={[styles.title, { color: colors.text }]}>Code</Text>
            <Text style={[styles.titleHighlight, { color: colors.primary }]}>Rocket</Text>
          </View>
          <Text style={[styles.tagline, { color: colors.text }]}>
            Domine a programação de forma leve e interativa.
          </Text>
        </Animated.View>

        <Animated.View style={[styles.bodySection, contentAnimatedStyle]}>
          <View style={styles.featuresList}>
            <FeatureHighlight 
              index={0}
              icon={Zap} 
              title="Aprenda Praticando" 
              subtitle="Desafios reais para você codar diretamente no app." 
            />
            <FeatureHighlight 
              index={1}
              icon={Trophy} 
              title="Caminho Gamificado" 
              subtitle="Ganhe estrelas, conquistas e suba no ranking global." 
            />
            <FeatureHighlight 
              index={2}
              icon={GraduationCap} 
              title="Trilhas Estruturadas" 
              subtitle="Conteúdo do zero ao avançado em JavaScript e mais." 
            />
          </View>

          <View style={styles.footerSection}>
            <Button onPress={onNavigateToSignup} style={styles.mainButton}>
              <Text style={styles.mainButtonText}>Começar gratuitamente</Text>
              <Rocket size={18} color="white" style={{ marginLeft: 8 }} />
            </Button>

            <View style={styles.dividerContainer}>
              <View style={[styles.divider, { backgroundColor: colors.border }]} />
              <Text style={[styles.dividerText, { color: colors.text }]}>OU CONTINUE COM</Text>
              <View style={[styles.divider, { backgroundColor: colors.border }]} />
            </View>

            <GoogleButtonComponent onSuccess={onSuccessLogin} />

            <TouchableOpacity onPress={onNavigateToLogin} style={styles.loginContainer}>
              <Text style={[styles.loginText, { color: colors.text }]}>
                Já faz parte da nossa equipe? <Text style={[styles.loginLink, { color: colors.primary }]}>Entrar</Text>
              </Text>
            </TouchableOpacity>
          </View>
        </Animated.View>
      </ScrollView>
    </FloatingBackgroundComponent>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    paddingTop: 80,
    paddingHorizontal: 24,
    paddingBottom: 60,
    alignItems: "center",
  },
  headerSection: {
    alignItems: "center",
    marginBottom: 40,
  },
  appNameRow: {
    flexDirection: 'row',
    marginTop: 16,
  },
  title: {
    fontSize: 34,
    fontFamily: "SpaceGroteskBold",
  },
  titleHighlight: {
    fontSize: 34,
    fontFamily: "SpaceGroteskBold",
  },
  tagline: {
    fontSize: 16,
    fontFamily: "InterRegular",
    textAlign: "center",
    marginTop: 8,
    opacity: 0.8,
    paddingHorizontal: 20,
  },
  bodySection: {
    width: "100%",
  },
  featuresList: {
    marginBottom: 40,
    gap: 12,
  },
  featureCard: {
    flexDirection: 'row',
    padding: 16,
    borderRadius: 24,
    borderWidth: 1,
    alignItems: 'center',
    gap: 16,
  },
  featureIconBox: {
    width: 48,
    height: 48,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  featureTitle: {
    fontSize: 15,
    fontFamily: "SpaceGroteskBold",
  },
  featureSubtitle: {
    fontSize: 13,
    fontFamily: "InterRegular",
    opacity: 0.6,
    lineHeight: 18,
    marginTop: 2,
  },
  footerSection: {
    width: '100%',
  },
  mainButton: {
    height: 60,
    borderRadius: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  mainButtonText: {
    color: "white",
    fontSize: 16,
    fontFamily: "SpaceGroteskBold",
  },
  dividerContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 24,
  },
  divider: {
    flex: 1,
    height: 1,
    opacity: 0.2,
  },
  dividerText: {
    fontSize: 11,
    fontFamily: "SpaceGroteskBold",
    marginHorizontal: 12,
    opacity: 0.5,
    letterSpacing: 1,
  },
  loginContainer: {
    marginTop: 24,
    alignItems: "center",
  },
  loginText: {
    fontSize: 14,
    fontFamily: "InterRegular",
    opacity: 0.8,
  },
  loginLink: {
    fontFamily: "InterMedium",
  },
});
