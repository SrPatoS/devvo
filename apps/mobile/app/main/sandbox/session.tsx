import { useTheme } from "@react-navigation/native";
import {
  CheckCircle2,
  ChevronLeft,
  Play,
  XCircle,
} from "lucide-react-native";
import React, { useState } from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useSounds } from "@/contexts/sound.context";
import { useLocalSearchParams, useRouter } from "expo-router";

import { CodeEditor } from "@/components/ui/code-editor.component";

import { useSubmitChallenge } from "@/hooks/use-submit-challenge";

// Initial code templates based on language
const TEMPLATES: Record<string, string> = {
  javascript: '// Escreva sua solução aqui\nconsole.log("Olá Mundo");',
  python: '# Escreva sua solução aqui\nprint("Olá Mundo")',
  java: 'public class Main {\n    public static void main(String[] args) {\n        System.out.println("Olá Mundo");\n    }\n}',
  c: '#include <stdio.h>\n\nint main() {\n    printf("Olá Mundo");\n    return 0;\n}',
  cpp: '#include <iostream>\n\nint main() {\n    std::cout << "Olá Mundo";\n    return 0;\n}',
};

export default function PracticeSessionScreen() {
  const { colors } = useTheme();
  const styles = getStyles(colors);
  const router = useRouter();
  const { playSound } = useSounds();

  const params = useLocalSearchParams();
  const { challengeTitle, languageId, languageName, initialCode, challengeId } =
    params;

  // Mapping our language names to Piston API language names
  const pistonLanguage =
    (languageName as string)?.toLowerCase() || "javascript";

  const [code, setCode] = useState(
    (initialCode as string) ||
      TEMPLATES[pistonLanguage] ||
      TEMPLATES["javascript"],
  );
  const [output, setOutput] = useState("");
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const { mutate: submitChallenge, isPending: isRunning } =
    useSubmitChallenge();

  const handleRunCode = () => {
    setStatus("idle");
    setOutput("");

    submitChallenge(
      { challengeId: challengeId as string, language: pistonLanguage, code },
      {
        onSuccess: (result) => {
          if (result.success) {
            setOutput(
              (result.output ? result.output + "\n\n" : "") +
                `✅ ${result.message} (+${result.pointsAwarded} pts)`,
            );
            setStatus("success");
            playSound("success");
          } else {
            // Test Failed
            setOutput(
              (result.output ? result.output + "\n\n" : "") +
                `❌ ${result.message}`,
            );
            setStatus("error");
          }
        },
        onError: (error: any) => {
          setOutput(
            "Erro ao conectar com servidor de execução.\n" +
              (error.response?.data?.message || error.message || ""),
          );
          setStatus("error");
        },
      },
    );
  };

  const [selection, setSelection] = useState({ start: 0, end: 0 });

  const SNIPPETS: Record<string, Array<{ label: string; value: string }>> = {
    javascript: [
      { label: "if", value: "if (true) {\n  \n}" },
      { label: "else", value: "else {\n  \n}" },
      { label: "else if", value: "else if (true) {\n  \n}" },
      { label: "for", value: "for (let i = 0; i < 10; i++) {\n  \n}" },
      { label: "while", value: "while (true) {\n  \n}" },
      { label: "log", value: "console.log();" },
      { label: "const", value: "const name = value;" },
      { label: "let", value: "let name = value;" },
      { label: "func", value: "function name() {\n  \n}" },
      { label: "arrow", value: "const name = () => {\n  \n};" },
      { label: "return", value: "return " },
      { label: "true", value: "true" },
      { label: "false", value: "false" },
    ],
  };

  const handleInsertSnippet = (snippet: string) => {
    const { start, end } = selection;
    const newCode = code.slice(0, start) + snippet + code.slice(end);
    setCode(newCode);

    // Reposiciona cursor após inserção
    const newPos = start + snippet.length;
    setTimeout(() => {
      setSelection({ start: newPos, end: newPos });
    }, 10);
  };

  const activeSnippets = SNIPPETS[pistonLanguage] || SNIPPETS.javascript;

  return (
    <SafeAreaView
      style={styles.container}
      edges={["top", "left", "right", "bottom"]}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => router.back()}
            style={styles.backButton}
          >
            <ChevronLeft color="white" size={24} />
          </TouchableOpacity>
          <Text style={styles.title}>{challengeTitle || "Editor"}</Text>
          <View style={{ width: 24 }} />
        </View>

        <View style={styles.editorContainer}>
          <CodeEditor
            language={pistonLanguage}
            value={code}
            onChangeText={setCode}
            selection={selection}
            onSelectionChange={(e: any) => setSelection(e.nativeEvent.selection)}
            style={{ flex: 1 }}
          />
        </View>

        {/* Toolbar de Snippets / Blocos LEGO */}
        <View style={styles.snippetToolbar}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.snippetScrollContent}>
            {activeSnippets.map((snippet, idx) => (
              <TouchableOpacity
                key={idx}
                style={styles.snippetButton}
                onPress={() => handleInsertSnippet(snippet.value)}
              >
                <Text style={styles.snippetButtonText}>{snippet.label}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        <View style={styles.outputContainer}>
          <View style={styles.outputHeader}>
            <Text style={styles.outputTitle}>Terminal</Text>
            {status === "success" && <CheckCircle2 size={16} color="#00c853" />}
            {status === "error" && <XCircle size={16} color="#ff4d4d" />}
          </View>
          <ScrollView
            style={styles.console}
            contentContainerStyle={{ padding: 10 }}
          >
            {isRunning ? (
              <ActivityIndicator color={colors.primary} size="small" />
            ) : (
              <Text
                style={[
                  styles.consoleText,
                  status === "error" ? styles.consoleError : null,
                ]}
              >
                {output || "Aguardando execução..."}
              </Text>
            )}
          </ScrollView>
        </View>

        <View style={styles.footer}>
          <TouchableOpacity
            style={styles.runButton}
            onPress={handleRunCode}
            disabled={isRunning}
          >
            {isRunning ? (
              <ActivityIndicator color="white" size="small" />
            ) : (
              <>
                <Play fill="white" color="white" size={20} />
                <Text style={styles.runButtonText}>Executar Código</Text>
              </>
            )}
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const getStyles = (colors: any) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    header: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      padding: 16,
      backgroundColor: colors.background,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
    },
    backButton: {
      padding: 4,
    },
    title: {
      fontSize: 18,
      color: colors.text,
      fontFamily: "SpaceGroteskBold",
    },
    editorContainer: {
      flex: 1,
      backgroundColor: "#1e1e1e", // Keep editor dark for syntax highlighting contrast usually
    },
    editor: {
      flex: 1,
      color: "#d4d4d4",
      fontFamily: "JetBrainsMonoRegular",
      fontSize: 14,
      padding: 16,
      lineHeight: 20,
    },
    outputContainer: {
      height: "30%",
      backgroundColor: colors.card,
      borderTopWidth: 1,
      borderTopColor: colors.border,
    },
    outputHeader: {
      flexDirection: "row",
      alignItems: "center",
      gap: 8,
      paddingHorizontal: 16,
      paddingVertical: 8,
      backgroundColor: colors.card,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
    },
    outputTitle: {
      color: colors.text,
      fontSize: 12,
      fontFamily: "InterMedium",
      textTransform: "uppercase",
    },
    console: {
      flex: 1,
      backgroundColor: "#000000",
    },
    consoleText: {
      color: "#00ff00",
      fontFamily: "JetBrainsMonoRegular",
      fontSize: 12,
    },
    consoleError: {
      color: "#ff4d4d",
    },
    footer: {
      padding: 16,
      backgroundColor: colors.background,
      borderTopWidth: 1,
      borderTopColor: colors.border,
    },
    runButton: {
      backgroundColor: colors.primary,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      padding: 14,
      borderRadius: 8,
      gap: 8,
    },
    runButtonText: {
      color: "white",
      fontFamily: "SpaceGroteskBold",
      fontSize: 16,
    },
    snippetToolbar: {
      backgroundColor: "#252526",
      borderTopWidth: 1,
      borderBottomWidth: 1,
      borderTopColor: colors.border,
      borderBottomColor: colors.border,
      paddingVertical: 8,
    },
    snippetScrollContent: {
      paddingHorizontal: 12,
      gap: 8,
      flexDirection: "row",
    },
    snippetButton: {
      backgroundColor: "#3e3e3e",
      paddingHorizontal: 12,
      paddingVertical: 6,
      borderRadius: 4,
      borderWidth: 1,
      borderColor: "#555",
    },
    snippetButtonText: {
      color: "#ffffff",
      fontFamily: "JetBrainsMonoRegular",
      fontSize: 13,
    },
  });
