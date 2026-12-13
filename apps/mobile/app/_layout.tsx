import { queryClient } from "@/libs/react-query";
import {
  DarkTheme,
  ThemeProvider,
} from "expo-router";
import { QueryClientProvider } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { StatusBar } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import "react-native-reanimated";

import Colors from "@/constants/Colors";
import { ErrorProvider } from "@/contexts/error.context";
import { SoundProvider } from "@/contexts/sound.context";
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
import { Stack, useRouter, usePathname } from "expo-router";
import * as SplashScreen from "expo-splash-screen";

import { Analytics } from "@/libs/analytics";
import { useUserProfile } from "@/hooks/use-user-profile";

import { AnimatedSplashScreen } from "@/components/ui/animated-splash-screen.component";
import { useColorScheme } from "@/components/useColorScheme";

import { usePushNotifications, requestNotificationPermissionsEarly } from "@/hooks/use-push-notifications";
import { useSession } from "@/hooks/use-session";
import { useInAppUpdates } from "@/hooks/use-in-app-updates";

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
      // Request notification permissions during splash screen
      requestNotificationPermissionsEarly().catch(err => {
        console.log("Error requesting notification permissions:", err);
      });
    }
  }, [loaded]);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      {!loaded || !isSplashAnimationComplete ? (
        <AnimatedSplashScreen
          isAppReady={loaded}
          onAnimationComplete={() => {
            setSplashAnimationComplete(true);
          }}
        />
      ) : (
        <QueryClientProvider client={queryClient}>
          <SoundProvider>
            <RootLayoutNav />
          </SoundProvider>
        </QueryClientProvider>
      )}
    </GestureHandlerRootView>
  );
}

import { syncOfflinePractices } from "@/hooks/use-save-practice";

function RootLayoutNav() {
  const colorScheme = useColorScheme();
  const { isAuthenticated, loading } = useSession();
  const router = useRouter();

  usePushNotifications(isAuthenticated);
  useInAppUpdates();

  const pathname = usePathname();
  const { data: userProfile } = useUserProfile();

  useEffect(() => {
    if (pathname) {
      Analytics.logScreenView(pathname);
    }
  }, [pathname]);

  // Sync offline practices when authenticated and app loads
  useEffect(() => {
    if (isAuthenticated) {
      syncOfflinePractices(queryClient);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    if (userProfile) {
      Analytics.setUserId(userProfile.id);
      Analytics.setUserProperties({
        name: userProfile.name,
        email: userProfile.email,
        level: String(userProfile.level),
        auth_type: userProfile.auth,
      });
    }
  }, [userProfile]);

  useEffect(() => {
    if (!loading) {
      if (isAuthenticated) {
        router.replace("/main/(tabs)/dashboard");
      } else {
        router.replace("/welcome");
      }
    }
  }, [isAuthenticated, loading]);

  if (loading) return null;

  const CustomLightTheme = {
    ...DarkTheme,
    colors: {
      ...DarkTheme.colors,
      background: Colors.light.background,
      text: Colors.light.text,
      primary: Colors.light.tint,
      card: Colors.light.card,
      border: Colors.light.border,
      notification: Colors.light.danger,
      accent: Colors.light.accent,
      success: Colors.light.success,
      warning: Colors.light.warning,
      danger: Colors.light.danger,
      mutedText: Colors.light.mutedText,
      surface: Colors.light.surface,
      grid: Colors.light.grid,
      glow: Colors.light.glow,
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
      notification: Colors.dark.danger,
      accent: Colors.dark.accent,
      success: Colors.dark.success,
      warning: Colors.dark.warning,
      danger: Colors.dark.danger,
      mutedText: Colors.dark.mutedText,
      surface: Colors.dark.surface,
      grid: Colors.dark.grid,
      glow: Colors.dark.glow,
    },
  };

  const DraculaTheme = {
    ...DarkTheme,
    colors: {
      ...DarkTheme.colors,
      primary: "#BD93F9",
      background: "#282A36",
      card: "#44475A",
      text: "#F8F8F2",
      border: "#6272A4",
      notification: "#FF79C6",
      accent: "#F1FA8C",
      success: "#50FA7B",
      warning: "#F1FA8C",
      danger: "#FF5555",
      mutedText: "#C8C8BE",
      surface: "#343746",
      grid: "#44475A",
      glow: "#BD93F9",
    },
  };

  const MonokaiTheme = {
    ...DarkTheme,
    colors: {
      ...DarkTheme.colors,
      primary: "#A6E22E",
      background: "#272822",
      card: "#3E3D32",
      text: "#F8F8F2",
      border: "#75715E",
      notification: "#F92672",
      accent: "#E6DB74",
      success: "#A6E22E",
      warning: "#E6DB74",
      danger: "#F92672",
      mutedText: "#CFCFC2",
      surface: "#34352D",
      grid: "#3E3D32",
      glow: "#66D9EF",
    },
  };

  const currentThemeId = userProfile?.currentTheme || "default";
  const metadata = userProfile?.themeMetadata;

  let theme = colorScheme === "dark" ? CustomDarkTheme : CustomLightTheme;

  // Dracula fallback IDs (old and new)
  const draculaIds = ["67cedb9409893d56d95368a5", "dracula"];
  // Monokai fallback IDs (old and new)
  const monokaiIds = ["67cedb9409893d56d95368a6", "monokai"];

  if (currentThemeId !== "default") {
      if (metadata) {
          theme = {
              ...DarkTheme,
              colors: {
                  ...DarkTheme.colors,
                  primary: metadata.primary || Colors.dark.tint,
                  background: metadata.background || Colors.dark.background,
                  card: metadata.card || Colors.dark.card,
                  text: metadata.text || Colors.dark.text,
                  border: metadata.border || Colors.dark.border,
                  notification: metadata.danger || metadata.primary || Colors.dark.danger,
                  accent: metadata.accent || Colors.dark.accent,
                  success: metadata.success || metadata.primary || Colors.dark.success,
                  warning: metadata.warning || metadata.accent || Colors.dark.warning,
                  danger: metadata.danger || Colors.dark.danger,
                  mutedText: metadata.mutedText || Colors.dark.mutedText,
                  surface: metadata.surface || metadata.card || Colors.dark.surface,
                  grid: metadata.grid || metadata.border || Colors.dark.grid,
                  glow: metadata.glow || metadata.primary || Colors.dark.glow,
              }
          };
      } else if (draculaIds.includes(currentThemeId)) {
          theme = DraculaTheme;
      } else if (monokaiIds.includes(currentThemeId)) {
          theme = MonokaiTheme;
      }
  }

  return (
    <ErrorProvider>
      <ThemeProvider value={theme}>
        <StatusBar
          barStyle={theme.dark || currentThemeId !== 'default' ? "light-content" : "dark-content"}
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
          <Stack.Screen name="main/store" options={{ headerShown: false }} />
          <Stack.Screen name="main/friends" options={{ headerShown: false }} />
        </Stack>
      </ThemeProvider>
    </ErrorProvider>
  );
}
