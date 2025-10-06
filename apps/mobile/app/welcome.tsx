import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { Sparkles, Code2, Trophy, Rocket } from 'lucide-react-native';
import FontAwesome from "@expo/vector-icons/FontAwesome";
import { GoogleIconComponent } from "@/components/icons/google-icon.component";

interface WelcomeProps {
  onNavigateToLogin: () => void;
  onNavigateToSignup: () => void;
}

export default function Welcome({ onNavigateToLogin, onNavigateToSignup }: WelcomeProps) {
  const floatY1 = useSharedValue(0);
  const floatY2 = useSharedValue(0);
  const rotate1 = useSharedValue(0);
  const rotate2 = useSharedValue(0);

  React.useEffect(() => {
    floatY1.value = withRepeat(withSequence(withTiming(-20, { duration: 2000 }), withTiming(0, { duration: 2000 })), -1, true);
    floatY2.value = withRepeat(withSequence(withTiming(20, { duration: 2500 }), withTiming(0, { duration: 2500 })), -1, true);
    rotate1.value = withRepeat(withSequence(withTiming(10, { duration: 2000 }), withTiming(0, { duration: 2000 })), -1, true);
    rotate2.value = withRepeat(withSequence(withTiming(-10, { duration: 2500 }), withTiming(0, { duration: 2500 })), -1, true);
  }, []);

  const floatIcon1 = useAnimatedStyle(() => ({
    transform: [{ translateY: floatY1.value }, { rotate: `${rotate1.value}deg` }],
  }));

  const floatIcon2 = useAnimatedStyle(() => ({
    transform: [{ translateY: floatY2.value }, { rotate: `${rotate2.value}deg` }],
  }));

  return (
    <LinearGradient
      colors={['#4c1d95', '#6d28d9', '#3730a3']}
      style={styles.container}
    >
      {/* Ícones flutuantes */}
      <Animated.View style={[styles.iconFloat, { top: 80, left: 20 }, floatIcon1]}>
        <Code2 size={60} color="rgba(255,255,0,0.3)"/>
      </Animated.View>

      <Animated.View style={[styles.iconFloat, { bottom: 120, right: 30 }, floatIcon2]}>
        <Trophy size={50} color="rgba(180,100,255,0.3)"/>
      </Animated.View>

      {/* Conteúdo principal */}
      <ScrollView
        style={{ width: '100%' }}
        contentContainerStyle={{
          flexGrow: 1,
          alignItems: 'center',
          justifyContent: 'center',
          padding: 16,
        }}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.card}>
          <View style={styles.logoContainer}>
            <LinearGradient colors={['#facc15', '#eab308']} style={styles.logoCircle}>
              <Rocket size={48} color="#4c1d95"/>
            </LinearGradient>
            <Text style={styles.title}>CodeQuest</Text>
            <Text style={styles.subtitle}>Aprenda programação de forma divertida e prática</Text>
          </View>

          <View style={styles.badgesContainer}>
            <View style={styles.badge}>
              <Sparkles size={14} color="#facc15"/>
              <Text style={styles.badgeText}>Gamificado</Text>
            </View>
            <View style={styles.badge}>
              <Trophy size={14} color="#facc15"/>
              <Text style={styles.badgeText}>Conquistas</Text>
            </View>
            <View style={styles.badge}>
              <Code2 size={14} color="#facc15"/>
              <Text style={styles.badgeText}>Prático</Text>
            </View>
          </View>

          <TouchableOpacity onPress={onNavigateToSignup} activeOpacity={0.8}>
            <LinearGradient
              colors={['#facc15', '#eab308']}
              style={styles.primaryButton}
            >
              <Rocket size={20} color="#4c1d95" style={{ marginRight: 6 }}/>
              <Text style={styles.primaryButtonText}>Começar Jornada</Text>
            </LinearGradient>
          </TouchableOpacity>

          <View style={styles.dividerContainer}>
            <View style={styles.divider}/>
            <Text style={styles.dividerText}>ou</Text>
            <View style={styles.divider}/>
          </View>

          <TouchableOpacity style={styles.googleButton}>
            <GoogleIconComponent/>
            <Text style={styles.googleText}>Entrar com Google</Text>
          </TouchableOpacity>

          <Text style={styles.loginText}>
            Já tem uma conta?{' '}
            <Text onPress={onNavigateToLogin} style={styles.loginLink}>
              Fazer login
            </Text>
          </Text>
        </View>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconFloat: {
    position: 'absolute',
  },
  card: {
    width: '90%',
    backgroundColor: 'rgba(88,28,135,0.5)',
    borderRadius: 24,
    padding: 24,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 24,
  },
  logoCircle: {
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
  },
  title: {
    color: '#fff',
    fontSize: 32,
    fontWeight: 'bold',
  },
  subtitle: {
    color: '#fde68a',
    fontSize: 16,
    textAlign: 'center',
  },
  badgesContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 24,
    flexWrap: 'wrap',
  },
  badge: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 4,
    alignItems: 'center',
    marginHorizontal: 4,
  },
  badgeText: {
    color: '#fff',
    marginLeft: 4,
    fontSize: 12,
  },
  primaryButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    height: 56,
    borderRadius: 12,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 6,
  },
  primaryButtonText: {
    color: '#4c1d95',
    fontSize: 18,
    fontWeight: '600',
  },
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 16,
  },
  divider: {
    flex: 1,
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.3)',
  },
  dividerText: {
    color: 'rgba(255,255,255,0.7)',
    marginHorizontal: 8,
  },
  googleButton: {
    backgroundColor: '#fff',
    borderRadius: 12,
    height: 48,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    gap: 8
  },
  googleText: {
    color: '#333',
    fontSize: 16,
  },
  loginText: {
    color: 'rgba(255,255,255,0.8)',
    textAlign: 'center',
    marginTop: 16,
  },
  loginLink: {
    color: '#facc15',
    textDecorationLine: 'underline',
  },
  bottomGradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 100,
  },
});
