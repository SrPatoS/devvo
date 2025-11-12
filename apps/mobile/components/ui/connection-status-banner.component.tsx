import React from "react";
import { useNetInfo } from "@react-native-community/netinfo";
import { WifiOff } from "lucide-react-native";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTheme } from "@react-navigation/native";

import { usePing } from "@/hooks/use-ping";

export function ConnectionStatusBannerComponent() {
  const netInfo = useNetInfo();
  const { data: serverConnected, isError } = usePing();
  const { colors } = useTheme();
  const styles = getStyles(colors);

  if (netInfo.isConnected === false || isError) {
    return (
      <SafeAreaView>
        <View style={styles.connectionBanner}>
          <WifiOff color="#fff" size={16} />
          <Text style={styles.connectionText}>
            Você está offline. Verifique sua conexão.
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  if (!serverConnected) {
    return (
      <SafeAreaView>
        <View style={styles.connectionBanner}>
          <WifiOff color="#fff" size={16} />
          <Text style={styles.connectionText}>
            Parece que houve um erro ao conectar com o servidor.
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return null;
}

const getStyles = (colors) =>
  StyleSheet.create({
    connectionBanner: {
      position: "absolute",
      bottom: 0,
      left: 0,
      right: 0,
      backgroundColor: colors.notification,
      padding: 12,
      alignItems: "center",
      flexDirection: "row",
      justifyContent: "center",
      gap: 8,
    },
    connectionText: {
      color: "white",
      fontWeight: "600",
      fontSize: 13,
    },
  });