import React from 'react';
import { TextInput, TextInputProps, StyleSheet, View } from 'react-native';

interface InputProps extends TextInputProps {
  containerStyle?: object;
}

export const Input: React.FC<InputProps> = ({ containerStyle, style, ...props }) => {
  return (
    <View style={[styles.container, containerStyle]}>
      <TextInput
        {...props}
        style={[styles.input, style]}
        placeholderTextColor="#A78BFA"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  input: {
    height: 48,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.9)',
    paddingHorizontal: 12,
    color: '#4C1D95',
    fontSize: 16,
  },
});
