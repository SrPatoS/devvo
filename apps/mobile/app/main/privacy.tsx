import { useTheme } from "@react-navigation/native";
import { ChevronLeft, Shield } from "lucide-react-native";
import React from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";

export default function PrivacyScreen() {
  const { colors } = useTheme();
  const styles = getStyles(colors);
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container} edges={["bottom"]}>
      <LinearGradient colors={["#00A8E8", "#0077B6"]} style={styles.header}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backButton}
        >
          <ChevronLeft color="white" size={24} />
          <Text style={styles.backText}>Voltar</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Privacidade</Text>
        <Text style={styles.headerSubtitle}>
          Termos e Política de Privacidade
        </Text>
      </LinearGradient>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Shield color={colors.primary} size={20} />
            <Text style={styles.sectionTitle}>Política de Privacidade</Text>
          </View>

          <Text style={styles.paragraph}>
            <Text style={styles.bold}>Última atualização:</Text> {new Date().toLocaleDateString('pt-BR')}
          </Text>

          <Text style={styles.subtitle}>1. Coleta de Informações</Text>
          <Text style={styles.paragraph}>
            Coletamos informações que você nos fornece diretamente, como nome,
            e-mail e progresso de aprendizado. Essas informações são utilizadas
            para personalizar sua experiência e melhorar nossos serviços.
          </Text>

          <Text style={styles.subtitle}>2. Uso das Informações</Text>
          <Text style={styles.paragraph}>
            Utilizamos suas informações para:{"\n"}
            • Fornecer e melhorar nossos serviços{"\n"}
            • Personalizar sua experiência de aprendizado{"\n"}
            • Enviar notificações importantes{"\n"}
            • Analisar o uso do aplicativo
          </Text>

          <Text style={styles.subtitle}>3. Compartilhamento de Dados</Text>
          <Text style={styles.paragraph}>
            Não vendemos, alugamos ou compartilhamos suas informações pessoais
            com terceiros para fins de marketing. Podemos compartilhar dados
            agregados e anônimos para fins de análise.
          </Text>

          <Text style={styles.subtitle}>4. Segurança</Text>
          <Text style={styles.paragraph}>
            Implementamos medidas de segurança para proteger suas informações
            pessoais contra acesso não autorizado, alteração, divulgação ou
            destruição.
          </Text>

          <Text style={styles.subtitle}>5. Seus Direitos</Text>
          <Text style={styles.paragraph}>
            Você tem o direito de:{"\n"}
            • Acessar suas informações pessoais{"\n"}
            • Corrigir dados incorretos{"\n"}
            • Solicitar a exclusão de sua conta{"\n"}
            • Optar por não receber comunicações
          </Text>

          <Text style={styles.subtitle}>6. Cookies e Tecnologias Similares</Text>
          <Text style={styles.paragraph}>
            Utilizamos cookies e tecnologias similares para melhorar a
            funcionalidade do aplicativo e analisar o uso.
          </Text>

          <Text style={styles.subtitle}>7. Alterações nesta Política</Text>
          <Text style={styles.paragraph}>
            Podemos atualizar esta política periodicamente. Notificaremos você
            sobre mudanças significativas através do aplicativo.
          </Text>

          <Text style={styles.subtitle}>8. Contato</Text>
          <Text style={styles.paragraph}>
            Se você tiver dúvidas sobre esta política de privacidade, entre em
            contato conosco através do e-mail: privacidade@codequest.com
          </Text>
        </View>
      </ScrollView>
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
      paddingHorizontal: 20,
      paddingTop: 20,
      paddingBottom: 24,
    },
    backButton: {
      flexDirection: "row",
      alignItems: "center",
      gap: 4,
      marginBottom: 16,
      marginTop: 15,
    },
    backText: {
      color: "white",
      fontSize: 14,
    },
    headerTitle: {
      fontSize: 28,
      fontWeight: "bold",
      color: "white",
      marginBottom: 4,
    },
    headerSubtitle: {
      fontSize: 14,
      color: "rgba(255, 255, 255, 0.8)",
    },
    scrollView: {
      flex: 1,
    },
    scrollContent: {
      paddingHorizontal: 20,
      paddingTop: 20,
      paddingBottom: 40,
    },
    section: {
      backgroundColor: colors.card,
      borderRadius: 16,
      padding: 16,
    },
    sectionHeader: {
      flexDirection: "row",
      alignItems: "center",
      gap: 8,
      marginBottom: 16,
    },
    sectionTitle: {
      fontSize: 16,
      fontWeight: "bold",
      color: colors.text,
    },
    subtitle: {
      fontSize: 15,
      fontWeight: "600",
      color: colors.text,
      marginTop: 16,
      marginBottom: 8,
    },
    paragraph: {
      fontSize: 14,
      color: colors.text,
      lineHeight: 22,
      marginBottom: 12,
      opacity: 0.9,
    },
    bold: {
      fontWeight: "600",
    },
  });
