import { Eye, EyeOff } from "lucide-react-native";
import React, { useState } from "react";
import {
  StyleSheet,
  TextInput,
  TextInputProps,
  TouchableOpacity,
  View,
} from "react-native";

import { theme } from "@/constants/theme";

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

  return (
    <View style={[styles.container, containerStyle]}>
      <View style={styles.inputWrapper}>
        {icon && <View style={styles.icon}>{icon}</View>}
        <TextInput
          {...props}
          style={[styles.input, style]}
          placeholderTextColor={theme.icon}
          secureTextEntry={isSecure}
        />
        {secureTextEntry && (
          <TouchableOpacity onPress={() => setIsSecure(!isSecure)}>
            {isSecure ? (
              <EyeOff size={20} color={theme.icon} />
            ) : (
              <Eye size={20} color={theme.icon} />
            )}
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { width: "100%" },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: theme.container,
    borderRadius: 15,
    height: 55,
    paddingHorizontal: 12,
    borderWidth: 2,
    borderColor: theme.border,
  },
  icon: { marginRight: 8 },
  input: {
    flex: 1,
    fontSize: 16,
    color: theme.font,
  },
});
