import React from "react";
import { StyleSheet, TextInput, TextInputProps, View } from "react-native";

import { theme } from "@/constants/theme";

interface InputProps extends TextInputProps {
  containerStyle?: object;
  icon?: React.ReactNode;
}

export const Input: React.FC<InputProps> = ({
  containerStyle,
  style,
  icon,
  ...props
}) => {
  return (
    <View style={[styles.container, containerStyle]}>
      <View style={styles.inputWrapper}>
        {icon && <View style={styles.icon}>{icon}</View>}
        <TextInput
          {...props}
          style={[styles.input, style]}
          placeholderTextColor={theme.colors.textSecondary}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: "100%",
  },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(30,30,30,0.5)", // fundo translúcido dark
    borderRadius: 12,
    height: 55,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: theme.colors.purpleAccent, // borda roxa suave
  },
  icon: {
    marginRight: 8,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: theme.colors.textPrimary, // texto branco
  },
});
