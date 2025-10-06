import { Rocket } from "lucide-react-native";
import React from "react";
import { LinearGradient } from "expo-linear-gradient";
import { StyleSheet } from 'react-native';


export function LogoComponent() {
  return (
    <LinearGradient colors={['#facc15', '#eab308']} style={styles.logoCircle}>
      <Rocket size={48} color="#4c1d95"/>
    </LinearGradient>
  )
}

const styles = StyleSheet.create({
  logoCircle: {
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
  },
})