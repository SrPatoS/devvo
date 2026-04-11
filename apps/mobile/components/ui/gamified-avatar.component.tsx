import React from "react";
import { View, StyleSheet, ViewStyle } from "react-native";
import { Image } from "expo-image";
import { useTheme } from "@react-navigation/native";

interface GamifiedAvatarProps {
  uri?: string;
  size?: number;
  style?: ViewStyle;
  borderWidth?: number;
}

export const getAvatarUrl = (uri: string) => {
  if (!uri) return "";
  if (!uri.startsWith("dicebear://")) return uri;

  const [_, rest] = uri.split("dicebear://");
  const [type, options] = rest.split("?");
  return `https://api.dicebear.com/7.x/${type}/svg?${options}&backgroundColor=transparent`;
};

/**
 * Componente de Avatar Inteligente do Devvo.
 * Consegue renderizar fotos de perfil normais ou sementes do DiceBear (Avatares Gamificados).
 */
export function GamifiedAvatar({ 
  uri, 
  size = 50, 
  style, 
  borderWidth = 2 
}: GamifiedAvatarProps) {
  const { colors } = useTheme();

  // Se não houver URI, usamos um fallback amigável
  if (!uri) {
    return (
      <View 
        style={[
          styles.container, 
          { 
            width: size, 
            height: size, 
            borderRadius: size / 2, 
            backgroundColor: colors.border,
            borderColor: colors.primary,
            borderWidth: borderWidth
          }, 
          style
        ]} 
      />
    );
  }

  const finalUri = getAvatarUrl(uri);

  return (
    <View 
      style={[
        styles.container, 
        { 
          width: size, 
          height: size, 
          borderRadius: size / 2.2, // Bordas levemente quadradas para estilo Industrial Pro
          borderColor: colors.primary,
          borderWidth: borderWidth,
          backgroundColor: colors.card,
          overflow: "hidden"
        }, 
        style
      ]}
    >
      <Image
        source={{ uri: finalUri }}
        style={{ width: "100%", height: "100%" }}
        contentFit="contain"
        transition={200}
        cachePolicy="disk" // Salva no disco para não baixar de novo
        priority="high"    // Renderiza o mais rápido possível
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    justifyContent: "center",
    alignItems: "center",
  },
});
