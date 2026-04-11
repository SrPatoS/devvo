import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { useQuery } from "@tanstack/react-query";
import { ChevronLeft, CheckCircle2, Code2 } from "lucide-react-native";
import api from "@/libs/axios";
import { useTheme } from "@react-navigation/native";
import { FlashList } from "@shopify/flash-list";
import Animated, { FadeInRight } from "react-native-reanimated";

interface UnitHistoryItem {
  _id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  completedAt: string;
  difficultyLevel: string;
  language: string;
}

function useUnitHistory(page: number, limit: number) {
  return useQuery({
    queryKey: ["unit-history", page],
    queryFn: async () => {
      const response = await api.get(`/user/history?page=${page}&limit=${limit}`);
      return response.data;
    },
  });
}

export default function UnitHistoryScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const styles = getStyles(colors);
  const [page, setPage] = React.useState(1);
  const [allUnits, setAllUnits] = React.useState<UnitHistoryItem[]>([]);
  const { data, isLoading, isFetching } = useUnitHistory(page, 15);

  React.useEffect(() => {
    if (data?.data) {
      if (page === 1) {
        setAllUnits(data.data);
      } else {
        setAllUnits((prev) => [...prev, ...data.data]);
      }
    }
  }, [data, page]);

  const handleLoadMore = () => {
    if (data?.meta && page < data.meta.totalPages && !isFetching) {
      setPage((prev) => prev + 1);
    }
  };

  const renderItem = ({ item }: { item: UnitHistoryItem }) => (
    <View style={styles.card}>
      <View style={[styles.iconContainer, { backgroundColor: item.color + "20" }]}>
        <Code2 size={24} color={item.color} />
      </View>
      <View style={styles.contentContainer}>
        <Text style={styles.cardTitle}>{item.title}</Text>
        <Text style={styles.cardSubtitle}>
          {item.language} • {item.difficultyLevel}
        </Text>
        <Text style={styles.dateText}>
          Concluído em: {new Date(item.completedAt).toLocaleDateString()}
        </Text>
      </View>
      <CheckCircle2 size={20} color="#04D361" />
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <ChevronLeft color={colors.text} size={24} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Histórico de Unidades</Text>
      </View>

      {isLoading && page === 1 ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={colors.primary} />
        </View>
      ) : (
        <FlashList
          data={allUnits as any}
          renderItem={renderItem}
          estimatedItemSize={100}
          keyExtractor={(item: any) => item._id}
          contentContainerStyle={styles.listContent}
          onEndReached={handleLoadMore}
          onEndReachedThreshold={0.5}
          ListFooterComponent={
            isFetching && page > 1 ? (
              <ActivityIndicator color={colors.primary} style={{ margin: 20 }} />
            ) : null
          }
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>
                Nenhuma unidade concluída ainda.
              </Text>
            </View>
          }
        />
      )}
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
      padding: 20,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
    },
    backButton: {
      marginRight: 16,
    },
    headerTitle: {
      fontSize: 20,
      fontFamily: "SpaceGroteskBold",
      color: colors.text,
    },
    loadingContainer: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
    },
    listContent: {
      padding: 20,
    },
    card: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: colors.card,
      padding: 16,
      borderRadius: 16,
      marginBottom: 12,
      borderWidth: 1,
      borderColor: colors.border,
    },
    iconContainer: {
      width: 48,
      height: 48,
      borderRadius: 24,
      justifyContent: "center",
      alignItems: "center",
      marginRight: 16,
    },
    contentContainer: {
      flex: 1,
    },
    cardTitle: {
      fontSize: 16,
      fontFamily: "SpaceGroteskBold",
      color: colors.text,
      marginBottom: 4,
    },
    cardSubtitle: {
      fontSize: 12,
      color: colors.text,
      opacity: 0.7,
      marginBottom: 4,
      fontFamily: "InterMedium",
    },
    dateText: {
      fontSize: 10,
      color: colors.text,
      opacity: 0.5,
      fontFamily: "InterRegular",
    },
    emptyContainer: {
      alignItems: "center",
      marginTop: 40,
    },
    emptyText: {
      color: colors.text,
      opacity: 0.5,
      fontSize: 16,
      fontFamily: "InterRegular",
    },
  });
