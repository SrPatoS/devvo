import { useTheme } from "@react-navigation/native";
import { Code, Terminal } from "lucide-react-native";
import React from "react";
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";

import { useUserProfile } from "@/hooks/use-user-profile";
import { useReferences } from "@/hooks/use-references";
import { Skeleton } from "@/components/ui/skeleton.component";

export default function PracticeHubScreen() {
  const { colors } = useTheme();
  const styles = getStyles(colors);
  const router = useRouter();
  
  const { data: user, isLoading: isLoadingUser } = useUserProfile();
  const { data: references, isLoading: isLoadingRefs } = useReferences();

  if (isLoadingUser || isLoadingRefs) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
            <Text style={styles.title}>Pratique</Text>
            <Text style={styles.subtitle}>Resolva desafios e ganhe pontos</Text>
        </View>
        <View style={{ padding: 20 }}>
            <Skeleton width="100%" height={100} style={{ marginBottom: 16 }} />
            <Skeleton width="100%" height={100} style={{ marginBottom: 16 }} />
        </View>
      </SafeAreaView>
    );
  }

  const userLanguages = references?.languages.filter(
    lang => user?.interestedLanguages.includes(lang.id)
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Pratique</Text>
        <Text style={styles.subtitle}>Resolva desafios e ganhe pontos</Text>
      </View>

      <FlatList
        data={userLanguages}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            activeOpacity={0.7}
            onPress={() => router.push({
                pathname: "/main/practice/challenge-list",
                params: { languageId: item.id, languageName: item.name }
            })}
          >
            <View style={[styles.iconContainer, { backgroundColor: colors.primary + "20" }]}>
                <Code color={colors.primary} size={32} />
            </View>
            <View style={styles.cardInfo}>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <Text style={styles.languageName}>{item.name}</Text>
                    <View style={{ backgroundColor: colors.primary, paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4, marginLeft: 8 }}>
                         <Text style={{ color: '#fff', fontSize: 10, fontFamily: 'SpaceGroteskBold' }}>BETA</Text>
                    </View>
                </View>
                <Text style={styles.cardDesc}>Desafios de algoritmos e lógica</Text>
            </View>
            <View style={styles.arrowContainer}>
                <Terminal color={colors.text} size={20} style={{ opacity: 0.5 }} />
            </View>
          </TouchableOpacity>
        )}
        ListEmptyComponent={
            <Text style={styles.emptyText}>Nenhuma linguagem encontrada no seu perfil.</Text>
        }
      />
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
      padding: 20,
      paddingBottom: 10,
    },
    title: {
      fontSize: 28,
      color: colors.text,
      fontFamily: "SpaceGroteskBold",
    },
    subtitle: {
        fontSize: 16,
        color: colors.text,
        opacity: 0.7,
        fontFamily: "InterRegular",
        marginTop: 4,
    },
    listContent: {
        padding: 20,
    },
    card: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: colors.card,
      borderRadius: 16,
      padding: 16,
      marginBottom: 16,
      borderWidth: 1,
      borderColor: colors.border,
    },
    iconContainer: {
        width: 56,
        height: 56,
        borderRadius: 28,
        justifyContent: "center",
        alignItems: "center",
        marginRight: 16,
    },
    cardInfo: {
        flex: 1,
    },
    languageName: {
        fontSize: 18,
        color: colors.text,
        fontFamily: "SpaceGroteskBold",
        marginBottom: 4,
    },
    cardDesc: {
        fontSize: 12,
        color: colors.text,
        opacity: 0.6,
        fontFamily: "InterRegular",
    },
    arrowContainer: {
        marginLeft: 8,
    },
    emptyText: {
        textAlign: "center",
        color: colors.text,
        opacity: 0.5,
        marginTop: 40,
        fontFamily: "InterRegular",
    },
  });
