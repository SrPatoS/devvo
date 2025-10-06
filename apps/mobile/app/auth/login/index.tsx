import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming
} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { Rocket, Mail, Lock, Code2, Trophy, Sparkles } from 'lucide-react-native';
import { Input } from "@/components/ui/input.component";
import { Button } from "@/components/ui/button.component";
import { GoogleIconComponent } from "@/components/icons/google-icon.component";
import { useLogin } from "@/hooks/use-login";
import { FloatingBackgroundComponent } from "@/components/ui/floating-background.component";
import { TransparentCardComponent } from "@/components/ui/transparent-card.component";
import { LogoComponent } from "@/components/ui/logo.component";

interface LoginFormValues {
  email: string;
  password: string;
}

export default function LoginScreen({ navigation }: any) {
  const { control, handleSubmit } = useForm<LoginFormValues>();
  const { login, isLoading } = useLogin();

  const onSubmit = async (data: LoginFormValues) => {
    await login(data);
    // navegue para módulos depois do login
  };

  // Floating animations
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
    <FloatingBackgroundComponent>

      <ScrollView
        contentContainerStyle={{
          flexGrow: 1,
          justifyContent: 'center',
          alignItems: 'center',
          padding: 16,
        }}
        showsVerticalScrollIndicator={false}
      >
        <TransparentCardComponent>
          {/* Logo */}
          <View style={styles.logoContainer}>
            <LogoComponent/>
            <Text style={styles.title}>Bem-vindo de volta!</Text>
            <Text style={styles.subtitle}>Continue sua jornada de aprendizado</Text>
          </View>

          {/* Form */}
          <View style={{ width: '100%', marginBottom: 16 }}>
            <Controller
              control={control}
              name="email"
              defaultValue=""
              rules={{ required: true }}
              render={({ field: { onChange, value } }) => (
                <View style={{ marginBottom: 12 }}>
                  <Text style={styles.label}>E-mail</Text>
                  <View style={styles.inputWrapper}>
                    <Mail color="#C084FC" size={20} style={{ marginLeft: 8 }}/>
                    <Input placeholder="seu@email.com" value={value} onChangeText={onChange} style={{ marginLeft: 8 }}/>
                  </View>
                </View>
              )}
            />
            <Controller
              control={control}
              name="password"
              defaultValue=""
              rules={{ required: true }}
              render={({ field: { onChange, value } }) => (
                <View style={{ marginBottom: 12 }}>
                  <Text style={styles.label}>Senha</Text>
                  <View style={styles.inputWrapper}>
                    <Lock color="#C084FC" size={20} style={{ marginLeft: 8 }}/>
                    <Input placeholder="••••••••" secureTextEntry value={value} onChangeText={onChange}
                           style={{ marginLeft: 8 }}/>
                  </View>
                </View>
              )}
            />
            <TouchableOpacity style={{ alignSelf: 'flex-end', marginBottom: 8 }}>
              <Text style={styles.forgot}>Esqueci minha senha</Text>
            </TouchableOpacity>
          </View>

          {/* Login Button */}
          <TouchableOpacity onPress={handleSubmit(onSubmit)}>
            <LinearGradient colors={['#facc15', '#eab308']} style={styles.loginButton}>
              <Text style={styles.loginButtonText}>Entrar</Text>
            </LinearGradient>
          </TouchableOpacity>

          {/* Divider */}
          <View style={styles.dividerContainer}>
            <View style={styles.divider}/>
            <Text style={styles.dividerText}>ou</Text>
            <View style={styles.divider}/>
          </View>

          {/* Google login */}
          <TouchableOpacity style={styles.googleButton}>
            <GoogleIconComponent/>
            <Text style={styles.googleText}>Entrar com Google</Text>
          </TouchableOpacity>

          {/* Signup link */}
          <Text style={styles.loginText}>
            Não tem uma conta?{' '}
            <Text onPress={() => navigation.navigate('Signup')} style={styles.loginLink}>
              Criar conta
            </Text>
          </Text>
        </TransparentCardComponent>
      </ScrollView>
    </FloatingBackgroundComponent>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  iconFloat: { position: 'absolute' },
  card: {
    width: '90%',
    maxWidth: 360,
    padding: 24,
    borderRadius: 24,
    backgroundColor: 'rgba(88,28,135,0.5)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 5,
    alignItems: 'center',
  },
  logoContainer: { alignItems: 'center', marginBottom: 24 },
  logoCircle: { borderRadius: 16, padding: 16, marginBottom: 12 },
  title: { fontSize: 28, color: '#fff', fontWeight: '700', textAlign: 'center', marginBottom: 4 },
  subtitle: { fontSize: 14, color: '#FCD34D', textAlign: 'center', marginBottom: 16 },
  label: { color: '#fff', marginBottom: 4 },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.9)',
    borderRadius: 12,
    height: 48
  },
  forgot: { color: '#FCD34D', fontSize: 12, textDecorationLine: 'underline', alignSelf: 'flex-end', marginBottom: 8 },
  loginButton: {
    borderRadius: 12,
    height: 48,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
    flexDirection: 'row',
    width: '100%'
  },
  loginButtonText: { color: '#4c1d95', fontWeight: '600', fontSize: 16 },
  dividerContainer: { flexDirection: 'row', alignItems: 'center', marginVertical: 16, width: '100%' },
  divider: { flex: 1, height: 1, backgroundColor: 'rgba(255,255,255,0.3)' },
  dividerText: { marginHorizontal: 8, color: 'rgba(255,255,255,0.7)' },
  googleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    height: 48,
    marginBottom: 16,
    width: '100%'
  },
  googleText: { color: '#333', marginLeft: 8 },
  loginText: { color: 'rgba(255,255,255,0.8)', textAlign: 'center' },
  loginLink: { color: '#FACC15', textDecorationLine: 'underline' },
});
