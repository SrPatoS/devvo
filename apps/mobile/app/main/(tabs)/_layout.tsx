import { useTheme } from "@react-navigation/native";
import React from "react";
import { View, Text, TouchableOpacity, LayoutAnimation, UIManager, Platform } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Map, Trophy, Users, UserCircle } from "lucide-react-native";
import { Tabs } from "expo-router";

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  const isFabric = (global as any).nativeFabricUIManager || (global as any).__turboModuleProxy;
  if (!isFabric) {
    UIManager.setLayoutAnimationEnabledExperimental(true);
  }
}

const customSpring = {
  duration: 400,
  create: { type: LayoutAnimation.Types.spring, property: LayoutAnimation.Properties.opacity, springDamping: 0.8 },
  update: { type: LayoutAnimation.Types.spring, springDamping: 0.8 },
  delete: { type: LayoutAnimation.Types.spring, property: LayoutAnimation.Properties.opacity, springDamping: 0.8 },
};

function CustomTabBar({ state, descriptors, navigation, insets, colors, dark }: any) {
  return (
    <View style={{
      position: "absolute",
      bottom: insets.bottom > 0 ? insets.bottom : 20,
      left: 20,
      right: 20,
      backgroundColor: colors.card,
      borderRadius: 32,
      height: 64,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: 12,
      borderWidth: 1,
      borderColor: colors.border,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 10 },
      shadowOpacity: 0.25,
      shadowRadius: 12,
      elevation: 15,
    }}>
      {state.routes.map((route: any, index: number) => {
        const { options } = descriptors[route.key];
        const isFocused = state.index === index;

        const onPress = () => {
          LayoutAnimation.configureNext(customSpring);
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });

          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name);
          }
        };

        const Icon = options.tabBarIcon;
        const activeBg = dark ? colors.primary + "30" : colors.primary + "15";

        return (
          <TouchableOpacity
            key={index}
            accessibilityRole="button"
            accessibilityState={isFocused ? { selected: true } : {}}
            onPress={onPress}
            activeOpacity={0.8}
            style={{
               flexDirection: 'row',
               alignItems: 'center',
               justifyContent: 'center',
               backgroundColor: isFocused ? activeBg : 'transparent',
               paddingVertical: 10,
               paddingHorizontal: isFocused ? 20 : 16,
               borderRadius: 24,
            }}
          >
            {Icon && Icon({ color: isFocused ? colors.primary : colors.text, size: 22 })}
            {isFocused && (
              <Text style={{
                color: colors.primary,
                marginLeft: 10,
                fontFamily: 'SpaceGroteskBold',
                fontSize: 14,
              }}>
                {options.title !== undefined ? options.title : route.name}
              </Text>
            )}
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

export default function MainLayout() {
  const theme = useTheme();
  const { colors } = theme;
  const insets = useSafeAreaInsets();

  return (
    <>
      <Tabs
        tabBar={(props) => <CustomTabBar {...props} insets={insets} colors={theme.colors} dark={theme.dark} />}
        screenOptions={{
          headerShown: false,
        }}
      >
        <Tabs.Screen
          name="dashboard"
          options={{
            title: "Trilha",
            tabBarIcon: ({ color, size }) => (
              <Map color={color} size={size} />
            ),
          }}
        />
        <Tabs.Screen
          name="ranking"
          options={{
            title: "Ranking",
            tabBarIcon: ({ color, size }) => (
              <Trophy color={color} size={size} />
            ),
          }}
        />
        <Tabs.Screen
          name="friends"
          options={{
            title: "Clã",
            tabBarIcon: ({ color, size }) => (
              <Users color={color} size={size} />
            ),
          }}
        />
        <Tabs.Screen
          name="profile"
          options={{
            title: "Herói",
            tabBarIcon: ({ color, size }) => (
              <UserCircle color={color} size={size} />
            ),
          }}
        />
      </Tabs>
    </>
  );
}
