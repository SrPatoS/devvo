import { queryClient } from "@/libs/react-query";
import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from "@react-navigation/native";
import { QueryClientProvider } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { StatusBar } from "react-native";
// Import StatusBar from react-native
import "react-native-reanimated";

import Colors from "@/constants/Colors";
import { ErrorProvider } from "@/contexts/error.context";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import {
  SpaceGrotesk_700Bold,
  useFonts,
} from "@expo-google-fonts/space-grotesk";
import {
  Inter_400Regular,
  Inter_500Medium,
} from "@expo-google-fonts/inter";
import {
  JetBrainsMono_400Regular,
} from "@expo-google-fonts/jetbrains-mono";
import { Stack, useRouter } from "expo-router";
import * as SplashScreen from "expo-splash-screen";

import { AnimatedSplashScreen } from "@/components/ui/animated-splash-screen.component";
import { useColorScheme } from "@/components/useColorScheme";

import { usePushNotifications } from "@/hooks/use-push-notifications";
import { useSession } from "@/hooks/use-session";

// Moved down
export { ErrorBoundary } from "expo-router";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded, error] = useFonts({
    SpaceMono: require("../assets/fonts/SpaceMono-Regular.ttf"),
    ...FontAwesome.font,
    SpaceGroteskBold: SpaceGrotesk_700Bold,
    InterRegular: Inter_400Regular,
    InterMedium: Inter_500Medium,
    JetBrainsMonoRegular: JetBrainsMono_400Regular,
  });
  const [isSplashAnimationComplete, setSplashAnimationComplete] =
    useState(false);

  useEffect(() => {
    if (error) throw error;
  }, [error]);

  useEffect(() => {
    if (loaded) {
      SplashScreen.hideAsync();
    }
  }, [loaded]);

  if (!loaded || !isSplashAnimationComplete) {
    return (
      <AnimatedSplashScreen
        isAppReady={loaded}
        onAnimationComplete={() => {
          setSplashAnimationComplete(true);
        }}
      />
    );
  }

  return (
    <QueryClientProvider client={queryClient}>
      <RootLayoutNav />
    </QueryClientProvider>
  );
}

function RootLayoutNav() {
  const colorScheme = useColorScheme();
  const { isAuthenticated, loading } = useSession();
  const router = useRouter();

  // Only register for push notifications when authenticated
  usePushNotifications(isAuthenticated);

  useEffect(() => {
    if (!loading && isAuthenticated) {
      router.replace("/main/(tabs)/dashboard");
    }
  }, [isAuthenticated, loading]);

  if (loading) return null;

  const CustomLightTheme = {
    ...DefaultTheme,
    colors: {
      ...DefaultTheme.colors,
      background: Colors.light.background,
      text: Colors.light.text,
      primary: Colors.light.tint,
      card: Colors.light.card,
      border: Colors.light.border,
      notification: "#ff6b6b",
    },
  };

  const CustomDarkTheme = {
    ...DarkTheme,
    colors: {
      ...DarkTheme.colors,
      background: Colors.dark.background,
      text: Colors.dark.text,
      primary: Colors.dark.tint,
      card: Colors.dark.card,
      border: Colors.dark.border,
      notification: "#ffc700",
    },
  };

  const theme = colorScheme === "dark" ? CustomDarkTheme : CustomLightTheme;

  return (
    <ErrorProvider>
      <ThemeProvider value={theme}>
        <StatusBar
          barStyle={colorScheme === "dark" ? "light-content" : "dark-content"}
          backgroundColor={theme.colors.background}
        />
        <Stack
          initialRouteName="welcome"
          screenOptions={{
            headerShown: false,
            animation: "fade_from_bottom",
          }}
        >
          <Stack.Screen name="main/(tabs)" options={{ headerShown: false }} />
          <Stack.Screen name="auth/login" options={{ headerShown: false }} />
          <Stack.Screen name="auth/signup" options={{ headerShown: false }} />
          <Stack.Screen
            name="main/lesson"
            options={{
              headerShown: false,
              contentStyle: { backgroundColor: "transparent" },
            }}
          />
          <Stack.Screen name="main/practice" options={{ headerShown: false }} />
        </Stack>
      </ThemeProvider>
    </ErrorProvider>
  );
}
