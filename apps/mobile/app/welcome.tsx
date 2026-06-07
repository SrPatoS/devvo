import { useRouter } from "expo-router";
import { Code2, GraduationCap, Play, Star, Trophy, Zap } from "lucide-react-native";
import { useEffect } from "react";
import {
  Dimensions,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withSpring,
  withTiming,
} from "react-native-reanimated";

import { GoogleButtonComponent } from "@/components/ui/google-button.component";

const { width } = Dimensions.get("window");

const features = [
  {
    Icon: Zap,
    color: "#FACC15",
    title: "Aprenda praticando",
    subtitle: "Desafios reais para codar direto no app.",
  },
  {
    Icon: Trophy,
    color: "#2CB67D",
    title: "Caminho gamificado",
    subtitle: "Ganhe XP, conquistas e suba no ranking.",
  },
  {
    Icon: GraduationCap,
    color: "#8B5CF6",
    title: "Trilhas estruturadas",
    subtitle: "Do zero ao avancado em JavaScript e mais.",
  },
];

const floatingItems = [
  { Icon: Code2, color: "#FCA5A5", top: 92, left: 22, size: 42 },
  { Icon: Trophy, color: "#2CB67D", top: 600, left: width - 72, size: 46 },
  { Icon: Zap, color: "#FACC15", top: 306, left: width - 56, size: 24 },
  { Icon: Star, color: "#6C5CE7", top: 118, left: width - 54, size: 18 },
];

const FeatureHighlight = ({
  Icon,
  color,
  title,
  subtitle,
  index,
}: {
  Icon: typeof Zap;
  color: string;
  title: string;
  subtitle: string;
  index: number;
}) => {
  const opacity = useSharedValue(0);
  const translateY = useSharedValue(22);

  useEffect(() => {
    opacity.value = withDelay(780 + index * 130, withTiming(1, { duration: 520 }));
    translateY.value = withDelay(
      780 + index * 130,
      withSpring(0, { damping: 16, stiffness: 95 }),
    );
  }, [index, opacity, translateY]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateY: translateY.value }],
  }));

  return (
    <Animated.View style={[styles.featureCard, animatedStyle]}>
      <View style={[styles.featureIconBox, { backgroundColor: `${color}18` }]}>
        <Icon size={22} color={color} />
      </View>
      <View style={styles.featureTextBox}>
        <Text style={styles.featureTitle}>{title}</Text>
        <Text style={styles.featureSubtitle}>{subtitle}</Text>
      </View>
    </Animated.View>
  );
};

export default function Welcome() {
  const router = useRouter();

  const logoScale = useSharedValue(0.86);
  const logoOpacity = useSharedValue(0);
  const contentTranslateY = useSharedValue(20);
  const contentOpacity = useSharedValue(0);
  const floatY = useSharedValue(0);

  useEffect(() => {
    logoScale.value = withSpring(1, { damping: 12, stiffness: 100 });
    logoOpacity.value = withTiming(1, { duration: 720 });
    contentTranslateY.value = withDelay(320, withSpring(0, { damping: 16, stiffness: 90 }));
    contentOpacity.value = withDelay(320, withTiming(1, { duration: 720 }));
    floatY.value = withRepeat(
      withSequence(
        withTiming(-12, { duration: 1500 }),
        withTiming(8, { duration: 1500 }),
      ),
      -1,
      true,
    );
  }, [contentOpacity, contentTranslateY, floatY, logoOpacity, logoScale]);

  const logoAnimatedStyle = useAnimatedStyle(() => ({
    opacity: logoOpacity.value,
    transform: [{ scale: logoScale.value }],
  }));

  const contentAnimatedStyle = useAnimatedStyle(() => ({
    opacity: contentOpacity.value,
    transform: [{ translateY: contentTranslateY.value }],
  }));

  const floatAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: floatY.value }],
  }));

  const onNavigateToLogin = () => router.push("/auth/login");
  const onNavigateToSignup = () => router.push("/auth/signup");
  const onSuccessLogin = () => router.replace("/main/dashboard");

  return (
    <View style={styles.screen}>
      <View style={styles.gridLayer}>
        {Array.from({ length: 12 }).map((_, index) => (
          <View
            key={`v-${index}`}
            style={[styles.gridLineVertical, { left: index * 34 }]}
          />
        ))}
        {Array.from({ length: 24 }).map((_, index) => (
          <View
            key={`h-${index}`}
            style={[styles.gridLineHorizontal, { top: index * 34 }]}
          />
        ))}
      </View>

      <View style={styles.purpleGlow} />
      <View style={styles.greenGlow} />

      {floatingItems.map(({ Icon, color, top, left, size }, index) => (
        <Animated.View
          key={`${color}-${index}`}
          style={[styles.floatingIcon, { top, left }, floatAnimatedStyle]}
        >
          <Icon color={color} size={size} strokeWidth={2.3} />
        </Animated.View>
      ))}

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View style={[styles.heroSection, logoAnimatedStyle]}>
          <View style={styles.appNameRow}>
            <Text style={styles.title}>Dev</Text>
            <Text style={styles.titleHighlight}>vo</Text>
          </View>

          <View style={styles.levelPill}>
            <Star color="#FACC15" fill="#FACC15" size={14} />
            <Text style={styles.levelText}>Nivel 1: Iniciante</Text>
          </View>

          <Text style={styles.headlineWarm}>Aprenda Código.</Text>
          <Text style={styles.headlineLight}>Suba de Nível.</Text>
          <Text style={styles.tagline}>
            O Devvo transforma a lógica de programação em uma aventura épica.
            Ganhe XP, conquiste badges e evolua do zero.
          </Text>

          <TouchableOpacity activeOpacity={0.88} onPress={onNavigateToSignup}>
            <View style={styles.startButtonShadow}>
              <View style={styles.startButton}>
                <Play color="#FFFFFF" fill="#FFFFFF" size={22} />
                <Text style={styles.startButtonText}>Start Game</Text>
              </View>
            </View>
          </TouchableOpacity>
        </Animated.View>

        <Animated.View style={[styles.bodySection, contentAnimatedStyle]}>
          <View style={styles.statsRow}>
            <View style={styles.statBox}>
              <Text style={styles.statValue}>+XP</Text>
              <Text style={styles.statLabel}>por desafio</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statValue}>3</Text>
              <Text style={styles.statLabel}>trilhas</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statValue}>#1</Text>
              <Text style={styles.statLabel}>ranking</Text>
            </View>
          </View>

          <View style={styles.featuresList}>
            {features.map((feature, index) => (
              <FeatureHighlight key={feature.title} index={index} {...feature} />
            ))}
          </View>

          <View style={styles.dividerContainer}>
            <View style={styles.divider} />
            <Text style={styles.dividerText}>OU CONTINUE COM</Text>
            <View style={styles.divider} />
          </View>

          <GoogleButtonComponent variant="dark" onSuccess={onSuccessLogin} />

          <TouchableOpacity onPress={onNavigateToLogin} style={styles.loginContainer}>
            <Text style={styles.loginText}>
              Ja faz parte da nossa equipe? <Text style={styles.loginLink}>Entrar</Text>
            </Text>
          </TouchableOpacity>
        </Animated.View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#101829",
    overflow: "hidden",
  },
  scroll: {
    flex: 1,
    width: "100%",
  },
  scrollContent: {
    paddingTop: 72,
    paddingHorizontal: 22,
    paddingBottom: 42,
    alignItems: "center",
  },
  gridLayer: {
    ...StyleSheet.absoluteFill,
    opacity: 0.34,
  },
  gridLineVertical: {
    position: "absolute",
    top: 0,
    bottom: 0,
    width: 1,
    backgroundColor: "rgba(255,255,255,0.07)",
  },
  gridLineHorizontal: {
    position: "absolute",
    left: 0,
    right: 0,
    height: 1,
    backgroundColor: "rgba(255,255,255,0.07)",
  },
  purpleGlow: {
    position: "absolute",
    top: -130,
    right: -160,
    width: 340,
    height: 340,
    borderRadius: 170,
    backgroundColor: "rgba(108,92,231,0.16)",
  },
  greenGlow: {
    position: "absolute",
    bottom: -170,
    left: -170,
    width: 360,
    height: 360,
    borderRadius: 180,
    backgroundColor: "rgba(44,182,125,0.13)",
  },
  floatingIcon: {
    position: "absolute",
    opacity: 0.58,
  },
  heroSection: {
    alignItems: "center",
    width: "100%",
    minHeight: 500,
    justifyContent: "center",
  },
  levelPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: "rgba(250,204,21,0.14)",
    borderWidth: 1,
    borderColor: "rgba(250,204,21,0.42)",
    marginTop: 8,
    marginBottom: 28,
  },
  levelText: {
    color: "#FDE68A",
    fontSize: 12,
    fontFamily: "SpaceGroteskBold",
    textTransform: "uppercase",
    letterSpacing: 0,
  },
  logoShell: {
    width: 120,
    height: 120,
    borderRadius: 34,
    padding: 3,
    shadowColor: "#6C5CE7",
    shadowOpacity: 0.65,
    shadowRadius: 28,
    shadowOffset: { width: 0, height: 16 },
    elevation: 20,
  },
  logoInner: {
    flex: 1,
    borderRadius: 31,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(15,15,15,0.72)",
  },
  appNameRow: {
    flexDirection: "row",
    marginBottom: 14,
    alignItems: "baseline",
  },
  title: {
    color: "#FFFFFF",
    fontSize: 24,
    lineHeight: 30,
    fontFamily: "SpaceGroteskBold",
  },
  titleHighlight: {
    color: "#FACC15",
    fontSize: 24,
    lineHeight: 30,
    fontFamily: "SpaceGroteskBold",
  },
  headlineWarm: {
    color: "#FACC15",
    fontSize: 48,
    lineHeight: 54,
    fontFamily: "SpaceGroteskBold",
    textAlign: "center",
    textShadowColor: "#F59E0B",
    textShadowOffset: { width: 0, height: 6 },
    textShadowRadius: 0,
  },
  headlineLight: {
    color: "#FFFFFF",
    fontSize: 48,
    lineHeight: 54,
    fontFamily: "SpaceGroteskBold",
    textAlign: "center",
  },
  tagline: {
    color: "rgba(235,242,255,0.78)",
    fontSize: 18,
    lineHeight: 27,
    fontFamily: "InterMedium",
    textAlign: "center",
    marginTop: 26,
    maxWidth: 330,
  },
  startButtonShadow: {
    marginTop: 34,
    borderRadius: 8,
    backgroundColor: "#078E45",
    paddingBottom: 7,
  },
  startButton: {
    height: 66,
    minWidth: 210,
    borderRadius: 8,
    backgroundColor: "#00D26A",
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 12,
    paddingHorizontal: 26,
  },
  startButtonText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontFamily: "SpaceGroteskBold",
  },
  bodySection: {
    width: "100%",
    marginTop: 18,
  },
  statsRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 16,
  },
  statBox: {
    flex: 1,
    minHeight: 72,
    borderRadius: 8,
    backgroundColor: "rgba(255,255,255,0.07)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.1)",
    alignItems: "center",
    justifyContent: "center",
  },
  statValue: {
    color: "#FACC15",
    fontSize: 19,
    fontFamily: "SpaceGroteskBold",
  },
  statLabel: {
    color: "rgba(255,255,255,0.58)",
    fontSize: 11,
    fontFamily: "InterMedium",
    marginTop: 2,
  },
  featuresList: {
    marginBottom: 20,
    gap: 10,
  },
  featureCard: {
    flexDirection: "row",
    padding: 14,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.1)",
    alignItems: "center",
    gap: 14,
    backgroundColor: "rgba(255,255,255,0.07)",
  },
  featureIconBox: {
    width: 48,
    height: 48,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  featureTextBox: {
    flex: 1,
  },
  featureTitle: {
    color: "#FFFFFF",
    fontSize: 15,
    fontFamily: "SpaceGroteskBold",
  },
  featureSubtitle: {
    color: "rgba(255,255,255,0.62)",
    fontSize: 13,
    fontFamily: "InterRegular",
    lineHeight: 18,
    marginTop: 2,
  },
  dividerContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 22,
  },
  divider: {
    flex: 1,
    height: 1,
    backgroundColor: "rgba(255,255,255,0.12)",
  },
  dividerText: {
    color: "rgba(255,255,255,0.48)",
    fontSize: 11,
    fontFamily: "SpaceGroteskBold",
    marginHorizontal: 12,
    letterSpacing: 0,
  },
  loginContainer: {
    marginTop: 22,
    alignItems: "center",
  },
  loginText: {
    color: "rgba(255,255,255,0.72)",
    fontSize: 14,
    fontFamily: "InterRegular",
  },
  loginLink: {
    color: "#FACC15",
    fontFamily: "InterMedium",
  },
});
