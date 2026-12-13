import React from "react";
import { useTheme } from "expo-router";
import { Eye, EyeOff } from "lucide-react-native";
import { useState } from "react";
import {
  StyleSheet,
  TextInput,
  TextInputProps,
  TouchableOpacity,
  View,
} from "react-native";

interface InputProps extends TextInputProps {
  containerStyle?: object;
  icon?: React.ReactNode;
}

export const Input: React.FC<InputProps> = ({
  containerStyle,
  style,
  icon,
  secureTextEntry,
  ...props
}) => {
  const [isSecure, setIsSecure] = useState(!!secureTextEntry);
  const { colors: themeColors } = useTheme();
  const colors = themeColors as any;
  const styles = getStyles(colors);

  return (
    <View style={[styles.container, containerStyle]}>
      <View style={styles.inputWrapper}>
        {icon && <View style={styles.icon}>{icon}</View>}
        <TextInput
          {...props}
          style={[styles.input, style]}
          placeholderTextColor={String(colors.mutedText || colors.text) + "88"}
          secureTextEntry={isSecure}
        />
        {secureTextEntry && (
          <TouchableOpacity onPress={() => setIsSecure(!isSecure)}>
            {isSecure ? (
              <EyeOff size={20} color={colors.mutedText || colors.text} />
            ) : (
              <Eye size={20} color={colors.primary} />
            )}
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const getStyles = (colors: Record<string, any>) =>
  StyleSheet.create({
    container: { width: "100%" },
    inputWrapper: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: colors.surface || colors.card,
      borderRadius: 8,
      height: 56,
      paddingHorizontal: 14,
      borderWidth: 2,
      borderColor: colors.border,
      shadowColor: "#000000",
      shadowOpacity: 0.08,
      shadowRadius: 8,
      shadowOffset: { width: 0, height: 0 },
      elevation: 0,
    },
    icon: {
      width: 28,
      alignItems: "center",
      justifyContent: "center",
      marginRight: 8,
    },
    input: {
      flex: 1,
      fontSize: 15,
      fontFamily: "InterMedium",
      color: colors.text,
    },
  });
