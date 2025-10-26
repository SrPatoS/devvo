import { Image, StyleSheet, Text, View } from "react-native";

import { theme } from "@/constants/theme";

export function AvatarComponent({
  src,
  fallback,
  size = 64,
}: {
  src?: string;
  fallback: string;
  size?: number;
}) {
  return src ? (
    <Image
      source={{ uri: src }}
      style={[
        styles.avatar,
        { width: size, height: size, borderRadius: size / 3 },
      ]}
    />
  ) : (
    <View
      style={[
        styles.avatarFallback,
        { width: size, height: size, borderRadius: size / 2 },
      ]}
    >
      <Text style={styles.fallbackText}>{fallback}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  avatar: {
    backgroundColor: "#ddd",
  },
  avatarFallback: {
    backgroundColor: "#444",
    justifyContent: "center",
    alignItems: "center",
  },
  fallbackText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 18,
  },
});
