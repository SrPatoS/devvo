import { useTheme } from "@react-navigation/native";
import { ChevronLeft, Play, RotateCcw, CheckCircle2, XCircle } from "lucide-react-native";
import React, { useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useLocalSearchParams, useRouter } from "expo-router";

import { CodeEditor } from "@/components/ui/code-editor.component";
import { useSubmitChallenge } from "@/hooks/use-submit-challenge";
import { useSounds } from "@/contexts/sound.context";
import { ConnectionStatusBannerComponent } from "@/components/ui/connection-status-banner.component";

// Initial code templates based on language
const TEMPLATES: Record<string, string> = {
    'javascript': '// Escreva sua solução aqui\nconsole.log("Olá Mundo");',
    'python': '# Escreva sua solução aqui\nprint("Olá Mundo")',
    'java': 'public class Main {\n    public static void main(String[] args) {\n        System.out.println("Olá Mundo");\n    }\n}',
    'c': '#include <stdio.h>\n\nint main() {\n    printf("Olá Mundo");\n    return 0;\n}',
    'cpp': '#include <iostream>\n\nint main() {\n    std::cout << "Olá Mundo";\n    return 0;\n}',
};

export default function PracticeSessionScreen() {
  const { colors } = useTheme();
  const styles = getStyles(colors);
  const router = useRouter();
  const { playSound } = useSounds();
  
  const params = useLocalSearchParams();
  const { challengeTitle, languageId, languageName, initialCode, challengeId } = params;
  
  // Mapping our language names to Piston API language names
  const pistonLanguage = (languageName as string)?.toLowerCase() || 'javascript';
  
  const [code, setCode] = useState((initialCode as string) || TEMPLATES[pistonLanguage] || TEMPLATES['javascript']);
  const [output, setOutput] = useState("");
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const { mutate: submitChallenge, isPending: isRunning } = useSubmitChallenge();

  const handleRunCode = () => {
    setStatus('idle');
    setOutput("");

    submitChallenge(
      { challengeId: challengeId as string, language: pistonLanguage, code },
      {
        onSuccess: (result) => {
          if (result.success) {
            setOutput((result.output ? result.output + "\n\n" : "") + `✅ ${result.message} (+${result.pointsAwarded} pts)`);
            setStatus('success');
            playSound("success");
          } else {
             // Test Failed
             setOutput((result.output ? result.output + "\n\n" : "") + `❌ ${result.message}`);
             setStatus('error');
          }
        },
        onError: (error: any) => {
           setOutput("Erro ao conectar com servidor de execução.\n" + (error.message || ""));
           setStatus('error');
        }
      }
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right', 'bottom']}>
      <KeyboardAvoidingView 
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
          <View style={styles.header}>
            <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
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
                style={{ flex: 1 }}
            />
          </View>

          <View style={styles.outputContainer}>
            <View style={styles.outputHeader}>
                <Text style={styles.outputTitle}>Terminal</Text>
                {status === 'success' && <CheckCircle2 size={16} color="#00c853" />}
                {status === 'error' && <XCircle size={16} color="#ff4d4d" />}
            </View>
            <ScrollView style={styles.console} contentContainerStyle={{ padding: 10 }}>
                {isRunning ? (
                    <ActivityIndicator color={colors.primary} size="small" />
                ) : (
                     <Text style={[
                        styles.consoleText, 
                        status === 'error' ? styles.consoleError : null
                     ]}>
                        {output || "Aguardando execução..."}
                     </Text>
                )}
            </ScrollView>
          </View>

          <View style={styles.footer}>
            <TouchableOpacity style={styles.runButton} onPress={handleRunCode} disabled={isRunning}>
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
      <ConnectionStatusBannerComponent />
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
  });
