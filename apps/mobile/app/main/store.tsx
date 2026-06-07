import React from "react";
import { useTheme } from "expo-router";
import { useRouter } from "expo-router";
import { 
  ArrowLeft, 
  Coins, 
  Palette, 
  Heart, 
  ShieldCheck, 
  BadgeHelp 
} from "lucide-react-native";
import { useQueryClient } from "@tanstack/react-query";
import { useMemo } from "react";
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ScrollView,
  ActivityIndicator,
  RefreshControl
} from "react-native";
import Animated, { FadeInRight } from "react-native-reanimated";
import { SafeAreaView } from "react-native-safe-area-context";

import { Skeleton } from "@/components/ui/skeleton.component";
import { AppBackground } from "@/components/ui/app-background.component";
import {
  AlertButton,
  CustomAlert,
} from "@/components/ui/custom-alert.component";
import { useStore, StoreItem } from "@/hooks/use-store";
import { useUserProfile } from "@/hooks/use-user-profile";

const StoreItemCard = ({ 
  item, 
  onPurchase, 
  onSelect,
  isOwned, 
  isActive,
  ownedCount,
  isPurchasing 
}: { 
  item: StoreItem; 
  onPurchase: () => void;
  onSelect: () => void;
  isOwned: boolean;
  isActive: boolean;
  ownedCount: number;
  isPurchasing: boolean;
}) => {
  const { colors: themeColors } = useTheme();
  const colors = themeColors as any;
  const styles = getStyles(colors);

  const getIcon = () => {
    switch (item.icon) {
      case "palette": return <Palette color="#7F5AF0" size={24} />;
      case "heart": return <Heart color="#FF6B6B" size={24} fill="#FF6B6B" />;
      case "shield-check": return <ShieldCheck color="#34D399" size={24} />;
      default: return <BadgeHelp color={colors.text} size={24} />;
    }
  };

  return (
    <View style={styles.itemCard}>
      <View style={styles.itemIconContainer}>
        {getIcon()}
      </View>
      
      <View style={styles.itemInfo}>
        <Text style={styles.itemTitle}>{item.title}</Text>
        <Text style={styles.itemDescription}>{item.description}</Text>
        
        {item.type === "consumable" && (
          <View style={styles.ownedInfo}>
            {item.metadata?.effect === "REFILL_HEARTS" ? (
              <Text style={styles.ownedText}>Corações atuais: {isActive ? "5/5" : "Em uso"}</Text> 
            ) : (
              ownedCount > 0 && <Text style={styles.ownedText}>Você possui: {ownedCount}</Text>
            )}
          </View>
        )}
      </View>

      <View style={styles.itemAction}>
        {item.type === "theme" ? (
          isOwned ? (
            <TouchableOpacity 
              style={[styles.actionButton, isActive && styles.actionButtonActive]} 
              onPress={onSelect}
            >
              <Text style={[styles.actionButtonText, isActive && styles.actionButtonTextActive]}>
                {isActive ? "Equipado" : "Equipar"}
              </Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity 
              style={styles.priceButton} 
              onPress={onPurchase}
              disabled={isPurchasing}
            >
              {isPurchasing ? (
                <ActivityIndicator size="small" color="white" />
              ) : (
                <>
                  <Coins color="white" size={14} />
                  <Text style={styles.priceText}>{item.price}</Text>
                </>
              )}
            </TouchableOpacity>
          )
        ) : (
          <TouchableOpacity 
            style={styles.priceButton} 
            onPress={onPurchase}
            disabled={isPurchasing}
          >
            {isPurchasing ? (
              <ActivityIndicator size="small" color="white" />
            ) : (
              <>
                <Coins color="white" size={14} />
                <Text style={styles.priceText}>{item.price}</Text>
              </>
            )}
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

export default function StoreScreen() {
  const { colors } = useTheme();
  const styles = getStyles(colors);
  const router = useRouter();
  
  const { data: userProfile } = useUserProfile();
  const { 
    items, 
    inventory, 
    isLoadingItems, 
    purchase, 
    setTheme 
  } = useStore();

  const [purchasingId, setPurchasingId] = React.useState<string | null>(null);
  const [refreshing, setRefreshing] = React.useState(false);
  const [alertConfig, setAlertConfig] = React.useState<{
    visible: boolean;
    title: string;
    message: string;
    buttons: AlertButton[];
  }>({
    visible: false,
    title: "",
    message: "",
    buttons: [],
  });

  const queryClient = useQueryClient();

  const onRefresh = React.useCallback(async () => {
    setRefreshing(true);
    await Promise.all([
      queryClient.invalidateQueries({ queryKey: ["store-items"] }),
      queryClient.invalidateQueries({ queryKey: ["user-inventory"] }),
      queryClient.invalidateQueries({ queryKey: ["user-profile"] }),
    ]);
    setRefreshing(false);
  }, [queryClient]);

  const consumables = useMemo(() => items.filter(i => i.type === "consumable"), [items]);
  const themes = useMemo(() => items.filter(i => i.type === "theme"), [items]);

  const showAlert = React.useCallback((
    title: string,
    message: string,
    buttons: AlertButton[] = [],
  ) => {
    setAlertConfig({ visible: true, title, message, buttons });
  }, []);

  const hideAlert = React.useCallback(() => {
    setAlertConfig((prev) => ({ ...prev, visible: false }));
  }, []);

  const handlePurchase = async (item: StoreItem) => {
    if ((userProfile?.points || 0) < item.price) {
      showAlert(
        "Bits Insuficientes", 
        "Você precisa de mais Bits para adquirir este item.",
        [{ text: "OK", onPress: hideAlert }]
      );
      return;
    }

    showAlert(
      "Confirmar Compra",
      `Deseja gastar ${item.price} Bits em "${item.title}"?`,
      [
        { text: "Cancelar", style: "cancel", onPress: hideAlert },
        { 
          text: "Confirmar", 
          onPress: async () => {
            hideAlert();
            setPurchasingId(item._id);
            try {
              await purchase(item._id);
              setTimeout(() => {
                showAlert(
                  "Sucesso!", 
                  `${item.title} adquirido com sucesso.`,
                  [{ text: "OK", onPress: hideAlert }]
                );
              }, 300);
            } catch (error: any) {
              setTimeout(() => {
                showAlert(
                  "Erro", 
                  error.response?.data?.message || "Erro ao realizar a compra.",
                  [{ text: "OK", onPress: hideAlert }]
                );
              }, 300);
            } finally {
              setPurchasingId(null);
            }
          }
        }
      ]
    );
  };

  const handleSetTheme = async (theme: StoreItem) => {
    try {
      await setTheme(theme._id);
    } catch (error: any) {
      showAlert(
        "Erro", 
        "Não foi possível equipar o tema.",
        [{ text: "OK", onPress: hideAlert }]
      );
    }
  };

  const isItemOwned = (itemId: string) => {
    return inventory.some(iv => {
      const id = typeof iv.itemId === "object" ? iv.itemId._id : iv.itemId;
      return id === itemId;
    });
  };

  const getItemCount = (itemId: string) => {
    return inventory.filter(iv => {
      const id = typeof iv.itemId === "object" ? iv.itemId._id : iv.itemId;
      return id === itemId;
    }).length;
  };

  const isThemeActive = (themeId: string) => {
    return userProfile?.currentTheme === themeId;
  };

  return (
    <AppBackground>
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <ArrowLeft color={colors.text} size={28} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Loja de Bits</Text>
        <View style={styles.bitsBalance}>
          <Coins color="#FFA500" size={20} />
          <Text style={styles.bitsBalanceText}>{userProfile?.points || 0}</Text>
        </View>
      </View>

      <ScrollView 
        contentContainerStyle={styles.scrollContent} 
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {/* Consumables Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Melhorias</Text>
          {isLoadingItems ? (
             <View style={{ gap: 12 }}>
                <Skeleton width="100%" height={80} borderRadius={16} />
                <Skeleton width="100%" height={80} borderRadius={16} />
             </View>
          ) : (
            consumables.map((item, index) => (
              <Animated.View key={item._id} entering={FadeInRight.delay((index % 8) * 50).duration(400)}>
                <StoreItemCard 
                  item={item}
                  onPurchase={() => handlePurchase(item)}
                  onSelect={() => {}}
                  isOwned={isItemOwned(item._id)}
                  isActive={false}
                  ownedCount={getItemCount(item._id)}
                  isPurchasing={purchasingId === item._id}
                />
              </Animated.View>
            ))
          )}
        </View>

        {/* Themes Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Temas Visuais</Text>
          {isLoadingItems ? (
             <View style={{ gap: 12 }}>
                <Skeleton width="100%" height={80} borderRadius={16} />
                <Skeleton width="100%" height={80} borderRadius={16} />
             </View>
          ) : (
            themes.map((item, index) => (
              <Animated.View key={item._id} entering={FadeInRight.delay(((index + consumables.length) % 8) * 50).duration(400)}>
                <StoreItemCard 
                  item={item}
                  onPurchase={() => handlePurchase(item)}
                  onSelect={() => handleSetTheme(item)}
                  isOwned={isItemOwned(item._id)}
                  isActive={isThemeActive(item._id)}
                  ownedCount={1}
                  isPurchasing={purchasingId === item._id}
                />
              </Animated.View>
            ))
          )}
        </View>

        {/* Default Theme Card */}
        <View style={styles.section}>
             <StoreItemCard 
                item={{
                   _id: "default",
                   title: "Tema Padrão",
                   description: "O visual original do Devvo.",
                   price: 0,
                   type: "theme",
                   icon: "palette",
                   isActive: true
                }}
                onPurchase={() => {}}
                onSelect={() => handleSetTheme({ _id: "default", title: "Tema Padrão" } as StoreItem)}
                isOwned={true}
                isActive={userProfile?.currentTheme === "default"}
                ownedCount={1}
                isPurchasing={false}
              />
        </View>
      </ScrollView>

      <CustomAlert
        visible={alertConfig.visible}
        title={alertConfig.title}
        message={alertConfig.message}
        buttons={alertConfig.buttons}
        onClose={hideAlert}
      />
    </SafeAreaView>
    </AppBackground>
  );
}

const getStyles = (colors: any) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "transparent",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  backButton: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 20,
    fontFamily: "SpaceGroteskBold",
    color: colors.text,
  },
  bitsBalance: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255, 165, 0, 0.1)",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    gap: 6,
  },
  bitsBalanceText: {
    fontSize: 16,
    fontFamily: "SpaceGroteskBold",
    color: "#FFA500",
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 40,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontFamily: "SpaceGroteskBold",
    color: colors.text,
    marginBottom: 16,
  },
  itemCard: {
    backgroundColor: colors.surface || colors.card,
    borderRadius: 8,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
    borderWidth: 1,
    borderColor: colors.grid || colors.border,
  },
  itemIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 8,
    backgroundColor: colors.card,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
  },
  itemInfo: {
    flex: 1,
    marginRight: 8,
  },
  itemTitle: {
    fontSize: 16,
    fontFamily: "SpaceGroteskBold",
    color: colors.text,
    marginBottom: 2,
  },
  itemDescription: {
    fontSize: 13,
    fontFamily: "InterMedium",
    color: colors.text,
    opacity: 0.6,
  },
  itemAction: {
    minWidth: 80,
    alignItems: "flex-end",
  },
  priceButton: {
    backgroundColor: colors.primary,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    gap: 4,
  },
  priceText: {
    color: "white",
    fontSize: 14,
    fontFamily: "SpaceGroteskBold",
  },
  actionButton: {
    borderWidth: 1,
    borderColor: colors.primary,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
  },
  actionButtonActive: {
    backgroundColor: colors.primary,
  },
  actionButtonText: {
    color: colors.primary,
    fontSize: 14,
    fontFamily: "SpaceGroteskBold",
  },
  actionButtonTextActive: {
    color: "white",
  },
  ownedBadge: {
    padding: 8,
  },
  ownedInfo: {
    marginTop: 4,
  },
  ownedText: {
    fontSize: 12,
    fontFamily: "SpaceGroteskBold",
    color: "#34D399",
  }
});
