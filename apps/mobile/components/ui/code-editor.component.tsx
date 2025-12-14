import React, { useMemo } from 'react';
import { StyleSheet, Text, TextInput, View, TextInputProps, Platform } from 'react-native';

interface CodeEditorProps extends TextInputProps {
  language?: string;
}

const PALETTE = {
  keyword: '#c586c0', // Pink/Purple
  string: '#ce9178',  // Orange/Brown
  comment: '#6a9955', // Green
  number: '#b5cea8',  // Light Green
  function: '#dcdcaa', // Yellow
  default: '#d4d4d4', // Grey-ish White
  background: '#1e1e1e',
};

const KEYWORDS = {
  javascript: [
    'const', 'let', 'var', 'function', 'return', 'if', 'else', 'for', 'while', 
    'switch', 'case', 'break', 'continue', 'import', 'export', 'default', 
    'class', 'extends', 'new', 'this', 'true', 'false', 'null', 'undefined', 
    'async', 'await', 'try', 'catch', 'throw'
  ],
  python: [
    'def', 'return', 'if', 'elif', 'else', 'for', 'while', 'break', 'continue',
    'import', 'from', 'as', 'class', 'try', 'except', 'finally', 'raise',
    'True', 'False', 'None', 'and', 'or', 'not', 'is', 'in', 'lambda', 'with', 'print'
  ]
};

export const CodeEditor = ({ value = '', onChangeText, language = 'javascript', style, ...props }: CodeEditorProps) => {
  const highlight = useMemo(() => {
    if (!value) return null;

    const currentKeywords = KEYWORDS[language as keyof typeof KEYWORDS] || KEYWORDS.javascript;
    
    // Simple tokenizer regex
    // 1. Strings (double or single quotes)
    // 2. Comments (// or #)
    // 3. Numbers
    // 4. Keywords & Identifiers
    // 5. Operators/Punctuation
    const regex = /(".*?"|'.*?'|\/\/.*$|#.*$|\b\d+\b|[a-zA-Z_]\w*|[^\s\w])/gm;

    const parts = value.split(regex).filter(p => p);

    return parts.map((part, index) => {
      let color = PALETTE.default;

      if (part.startsWith('"') || part.startsWith("'")) {
        color = PALETTE.string;
      } else if (part.startsWith('//') || part.startsWith('#')) {
        color = PALETTE.comment;
      } else if (!isNaN(Number(part))) {
        color = PALETTE.number;
      } else if (currentKeywords.includes(part)) {
        color = PALETTE.keyword;
      } else if (/^[a-zA-Z_]\w*$/.test(part)) {
         // Maybe check for function call? Not easy here without lookahead context in split
         // If looks like function call? 
      }

      return (
        <Text key={index} style={{ color }}>{part}</Text>
      );
    });
  }, [value, language]);

  return (
    <View style={[styles.container, style]}>
      {/* Transparent Input Layer (Bottom) */}
      <TextInput
        {...props}
        value={value}
        onChangeText={onChangeText}
        style={[styles.text, styles.input]}
        multiline
        autoCapitalize="none"
        autoCorrect={false}
        textAlignVertical="top"
        cursorColor="#ffffff"
      />

      {/* Syntax Highlighting Layer (Top) */}
      <Text style={[styles.text, styles.highlighter]} pointerEvents="none">
        {highlight}
        {/* Append a space to ensure height matching if ending with newline? */}
        {value.endsWith('\n') ? '\n ' : ''}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    backgroundColor: PALETTE.background,
    flex: 1,
  },
  text: {
    fontFamily: 'JetBrainsMonoRegular',
    fontSize: 14,
    lineHeight: 20,
    padding: 16,
    textAlignVertical: 'top',
    textAlign: 'left',
    includeFontPadding: false, // Android specific to remove vertical padding quirks
  },
  highlighter: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    color: 'transparent', 
    zIndex: 2, // Highlight on top
  },
  input: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    color: '#00000000', // Fully transparent hex
    zIndex: 1, // Input below
    backgroundColor: 'transparent',
  },
});
