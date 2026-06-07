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
  const { colors } = useTheme();
  const styles = getStyles(colors);

  return (
    <View style={[styles.container, containerStyle]}>
      <View style={styles.inputWrapper}>
        {icon && <View style={styles.icon}>{icon}</View>}
        <TextInput
          {...props}
          style={[styles.input, style]}
          placeholderTextColor={String(colors.text) + "60"}
          secureTextEntry={isSecure}
        />
        {secureTextEntry && (
          <TouchableOpacity onPress={() => setIsSecure(!isSecure)}>
            {isSecure ? (
              <EyeOff size={20} color={colors.text} />
            ) : (
              <Eye size={20} color={colors.text} />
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
      backgroundColor: colors.card,
      borderRadius: 15,
      height: 55,
      paddingHorizontal: 12,
      borderWidth: 2,
      borderColor: colors.border,
    },
    icon: { marginRight: 8 },
    input: {
      flex: 1,
      fontSize: 15,
      fontFamily: "InterMedium",
      color: colors.text,
    },
  });
