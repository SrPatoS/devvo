import React, { useMemo } from "react";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter, useTheme } from "expo-router";
import {
  ArrowLeft,
  BadgeHelp,
  Check,
  Coins,
  Heart,
  Palette,
  ShieldCheck,
  ShoppingBag,
  Zap,
} from "lucide-react-native";
import { useQueryClient } from "@tanstack/react-query";
import {
  ActivityIndicator,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Animated, { FadeInRight } from "react-native-reanimated";
import { SafeAreaView } from "react-native-safe-area-context";

import { AppBackground } from "@/components/ui/app-background.component";
import {
  AlertButton,
  CustomAlert,
} from "@/components/ui/custom-alert.component";
import { Skeleton } from "@/components/ui/skeleton.component";
import { StoreItem, useStore } from "@/hooks/use-store";
import { useUserProfile } from "@/hooks/use-user-profile";

type StoreItemCardProps = {
  item: StoreItem;
  onPurchase: () => void;
  onSelect: () => void;
  isOwned: boolean;
  isActive: boolean;
  ownedCount: number;
  isPurchasing: boolean;
};

const getItemIcon = (item: StoreItem, colors: any, size = 24) => {
  switch (item.icon) {
    case "palette":
      return <Palette color={colors.accent || colors.primary} size={size} />;
    case "heart":
      return <Heart color={colors.danger || "#FF6B6B"} size={size} fill={colors.danger || "#FF6B6B"} />;
    case "shield-check":
      return <ShieldCheck color={colors.success || colors.primary} size={size} />;
    default:
      return <BadgeHelp color={colors.mutedText || colors.text} size={size} />;
  }
};

const ThemeSwatches = ({ item }: { item: StoreItem }) => {
  const { colors: themeColors } = useTheme();
  const colors = themeColors as any;
  const styles = getStyles(colors);
  const swatches = [
    item.metadata?.background,
    item.metadata?.card,
    item.metadata?.primary,
    item.metadata?.accent,
  ].filter(Boolean);

  return (
    <View style={styles.swatchRow}>
      {(swatches.length ? swatches : [colors.background, colors.card, colors.primary, colors.accent]).map((color, index) => (
        <View
          key={`${item._id}-swatch-${index}`}
          style={[styles.swatchDot, { backgroundColor: String(color) }]}
        />
      ))}
    </View>
  );
};

const ConsumableCard = ({
  item,
  onPurchase,
  ownedCount,
  isPurchasing,
}: StoreItemCardProps) => {
  const { colors: themeColors } = useTheme();
  const colors = themeColors as any;
  const styles = getStyles(colors);
  const isHeartRefill = item.metadata?.effect === "REFILL_HEARTS";

  return (
    <View style={styles.consumableCard}>
      <View style={styles.itemIconContainer}>{getItemIcon(item, colors)}</View>

      <View style={styles.itemInfo}>
        <Text style={styles.itemTitle} numberOfLines={1}>{item.title}</Text>
        <Text style={styles.itemDescription} numberOfLines={2}>{item.description}</Text>
        <View style={styles.cardMetaRow}>
          <View style={styles.metaPill}>
            <Zap color={colors.accent || colors.primary} size={12} />
            <Text style={styles.metaPillText}>
              {isHeartRefill ? "Recarga" : ownedCount > 0 ? `${ownedCount} no inventário` : "Melhoria"}
            </Text>
          </View>
        </View>
      </View>

      <TouchableOpacity
        style={styles.priceButton}
        onPress={onPurchase}
        disabled={isPurchasing}
        activeOpacity={0.86}
      >
        {isPurchasing ? (
          <ActivityIndicator size="small" color={colors.background} />
        ) : (
          <>
            <Coins color={colors.background} size={15} />
            <Text style={styles.priceText}>{item.price}</Text>
          </>
        )}
      </TouchableOpacity>
    </View>
  );
};

const ThemeCard = ({
  item,
  onPurchase,
  onSelect,
  isOwned,
  isActive,
  isPurchasing,
}: StoreItemCardProps) => {
  const { colors: themeColors } = useTheme();
  const colors = themeColors as any;
  const styles = getStyles(colors);

  return (
    <TouchableOpacity
      style={[styles.themeCard, isActive && styles.themeCardActive]}
      onPress={isOwned ? onSelect : onPurchase}
      disabled={isActive || isPurchasing}
      activeOpacity={0.88}
    >
      <View style={styles.themePreview}>
        <ThemeSwatches item={item} />
        {isActive && (
          <View style={styles.activeCheck}>
            <Check color={colors.background} size={14} strokeWidth={3} />
          </View>
        )}
      </View>

      <Text style={styles.themeTitle} numberOfLines={2}>{item.title}</Text>
      <Text style={styles.themeDescription} numberOfLines={2}>{item.description}</Text>

      <View style={styles.themeFooter}>
        {isOwned ? (
          <View style={[styles.statePill, isActive && styles.statePillActive]}>
            <Text style={[styles.statePillText, isActive && styles.statePillTextActive]}>
              {isActive ? "Equipado" : "Equipar"}
            </Text>
          </View>
        ) : (
          <View style={styles.themePricePill}>
            {isPurchasing ? (
              <ActivityIndicator size="small" color={colors.background} />
            ) : (
              <>
                <Coins color={colors.background} size={13} />
                <Text style={styles.themePriceText}>{item.price}</Text>
              </>
            )}
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
};

const SectionHeader = ({
  kicker,
  title,
  count,
}: {
  kicker: string;
  title: string;
  count?: number;
}) => {
  const { colors: themeColors } = useTheme();
  const colors = themeColors as any;
  const styles = getStyles(colors);

  return (
    <View style={styles.sectionHeader}>
      <View>
        <Text style={styles.sectionKicker}>{kicker}</Text>
        <Text style={styles.sectionTitle}>{title}</Text>
      </View>
      {typeof count === "number" && (
        <View style={styles.countPill}>
          <Text style={styles.countPillText}>{count}</Text>
        </View>
      )}
    </View>
  );
};

export default function StoreScreen() {
  const { colors: themeColors } = useTheme();
  const colors = themeColors as any;
  const styles = getStyles(colors);
  const router = useRouter();

  const { data: userProfile } = useUserProfile();
  const {
    items,
    inventory,
    isLoadingItems,
    purchase,
    setTheme,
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
  const currentTheme = userProfile?.currentTheme || "default";

  const onRefresh = React.useCallback(async () => {
    setRefreshing(true);
    await Promise.all([
      queryClient.invalidateQueries({ queryKey: ["store-items"] }),
      queryClient.invalidateQueries({ queryKey: ["user-inventory"] }),
      queryClient.invalidateQueries({ queryKey: ["user-profile"] }),
    ]);
    setRefreshing(false);
  }, [queryClient]);

  const consumables = useMemo(() => items.filter((i) => i.type === "consumable"), [items]);
  const themes = useMemo(() => items.filter((i) => i.type === "theme"), [items]);
  const ownedThemes = useMemo(
    () => themes.filter((theme) => inventory.some((iv) => {
      const id = typeof iv.itemId === "object" ? iv.itemId._id : iv.itemId;
      return id === theme._id;
    })).length + 1,
    [inventory, themes],
  );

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
        [{ text: "OK", onPress: hideAlert }],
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
                  [{ text: "OK", onPress: hideAlert }],
                );
              }, 300);
            } catch (error: any) {
              setTimeout(() => {
                showAlert(
                  "Erro",
                  error.response?.data?.message || "Erro ao realizar a compra.",
                  [{ text: "OK", onPress: hideAlert }],
                );
              }, 300);
            } finally {
              setPurchasingId(null);
            }
          },
        },
      ],
    );
  };

  const handleSetTheme = async (theme: StoreItem) => {
    try {
      await setTheme(theme._id);
    } catch {
      showAlert(
        "Erro",
        "Não foi possível equipar o tema.",
        [{ text: "OK", onPress: hideAlert }],
      );
    }
  };

  const isItemOwned = (itemId: string) => {
    return inventory.some((iv) => {
      const id = typeof iv.itemId === "object" ? iv.itemId._id : iv.itemId;
      return id === itemId;
    });
  };

  const getItemCount = (itemId: string) => {
    return inventory.filter((iv) => {
      const id = typeof iv.itemId === "object" ? iv.itemId._id : iv.itemId;
      return id === itemId;
    }).length;
  };

  const defaultTheme: StoreItem = {
    _id: "default",
    title: "Tema Padrão",
    description: "Visual base do Devvo.",
    price: 0,
    type: "theme",
    icon: "palette",
    isActive: true,
    metadata: {
      background: colors.background,
      card: colors.card,
      primary: colors.primary,
      accent: colors.accent,
    },
  };

  return (
    <AppBackground>
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <ArrowLeft color={colors.text} size={24} />
          </TouchableOpacity>

          <View style={styles.headerCenter}>
            <Text style={styles.headerKicker}>SHOP DEVVO</Text>
            <Text style={styles.headerTitle}>Loja</Text>
          </View>

          <View style={styles.bitsBalance}>
            <Coins color={colors.accent || colors.warning} size={18} />
            <Text style={styles.bitsBalanceText}>{userProfile?.points || 0}</Text>
          </View>
        </View>

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              tintColor={colors.primary}
            />
          }
        >
          <LinearGradient
            colors={[
              String(colors.surface || colors.card),
              String(colors.card || colors.surface),
            ]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.walletPanel}
          >
            <View style={styles.walletIcon}>
              <ShoppingBag color={colors.background} size={22} strokeWidth={3} />
            </View>
            <View style={styles.walletCopy}>
              <Text style={styles.walletTitle}>Use seus Bits</Text>
              <Text style={styles.walletText}>Compre vantagens e equipe temas novos.</Text>
            </View>
          </LinearGradient>

          <View style={styles.section}>
            <SectionHeader kicker="ITENS" title="Melhorias" count={consumables.length} />
            {isLoadingItems ? (
              <View style={styles.skeletonStack}>
                <Skeleton width="100%" height={104} borderRadius={8} />
                <Skeleton width="100%" height={104} borderRadius={8} />
              </View>
            ) : (
              consumables.map((item, index) => (
                <Animated.View key={item._id} entering={FadeInRight.delay((index % 8) * 45).duration(350)}>
                  <ConsumableCard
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

          <View style={styles.section}>
            <SectionHeader kicker="VISUAL" title="Temas" count={ownedThemes} />
            {isLoadingItems ? (
              <View style={styles.themeGrid}>
                <Skeleton width="48%" height={178} borderRadius={8} />
                <Skeleton width="48%" height={178} borderRadius={8} />
              </View>
            ) : (
              <View style={styles.themeGrid}>
                {[defaultTheme, ...themes].map((item, index) => (
                  <Animated.View
                    key={item._id}
                    style={styles.themeGridItem}
                    entering={FadeInRight.delay(((index + consumables.length) % 8) * 45).duration(350)}
                  >
                    <ThemeCard
                      item={item}
                      onPurchase={() => handlePurchase(item)}
                      onSelect={() => handleSetTheme(item)}
                      isOwned={item._id === "default" || isItemOwned(item._id)}
                      isActive={currentTheme === item._id}
                      ownedCount={1}
                      isPurchasing={purchasingId === item._id}
                    />
                  </Animated.View>
                ))}
              </View>
            )}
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
    paddingHorizontal: 14,
    paddingTop: 8,
    paddingBottom: 10,
  },
  backButton: {
    alignItems: "center",
    backgroundColor: String(colors.surface || colors.card) + "CC",
    borderColor: colors.grid || colors.border,
    borderRadius: 8,
    borderWidth: 1,
    height: 42,
    justifyContent: "center",
    width: 42,
  },
  headerCenter: {
    alignItems: "center",
    flex: 1,
  },
  headerKicker: {
    color: colors.accent || colors.warning,
    fontFamily: "SpaceGroteskBold",
    fontSize: 10,
    letterSpacing: 0,
  },
  headerTitle: {
    color: colors.text,
    fontFamily: "SpaceGroteskBold",
    fontSize: 26,
    lineHeight: 30,
  },
  bitsBalance: {
    alignItems: "center",
    backgroundColor: String(colors.surface || colors.card) + "CC",
    borderColor: colors.grid || colors.border,
    borderRadius: 8,
    borderWidth: 1,
    flexDirection: "row",
    gap: 5,
    minWidth: 72,
    paddingHorizontal: 10,
    paddingVertical: 9,
  },
  bitsBalanceText: {
    color: colors.accent || colors.warning,
    fontFamily: "SpaceGroteskBold",
    fontSize: 16,
  },
  scrollContent: {
    padding: 14,
    paddingBottom: 34,
  },
  walletPanel: {
    alignItems: "center",
    borderColor: colors.grid || colors.border,
    borderRadius: 8,
    borderWidth: 1,
    flexDirection: "row",
    gap: 12,
    marginBottom: 22,
    overflow: "hidden",
    padding: 14,
  },
  walletIcon: {
    alignItems: "center",
    backgroundColor: colors.primary,
    borderRadius: 8,
    height: 48,
    justifyContent: "center",
    width: 48,
  },
  walletCopy: {
    flex: 1,
  },
  walletTitle: {
    color: colors.text,
    fontFamily: "SpaceGroteskBold",
    fontSize: 16,
  },
  walletText: {
    color: colors.mutedText || colors.text,
    fontFamily: "InterMedium",
    fontSize: 13,
    lineHeight: 18,
    marginTop: 2,
  },
  section: {
    marginBottom: 24,
  },
  sectionHeader: {
    alignItems: "flex-end",
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  sectionKicker: {
    color: colors.accent || colors.warning,
    fontFamily: "SpaceGroteskBold",
    fontSize: 11,
    letterSpacing: 0,
  },
  sectionTitle: {
    color: colors.text,
    fontFamily: "SpaceGroteskBold",
    fontSize: 24,
    lineHeight: 29,
  },
  countPill: {
    alignItems: "center",
    backgroundColor: String(colors.primary) + "1F",
    borderColor: String(colors.primary) + "66",
    borderRadius: 8,
    borderWidth: 1,
    minWidth: 36,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  countPillText: {
    color: colors.primary,
    fontFamily: "SpaceGroteskBold",
    fontSize: 14,
  },
  skeletonStack: {
    gap: 10,
  },
  consumableCard: {
    alignItems: "center",
    backgroundColor: String(colors.surface || colors.card) + "E6",
    borderColor: colors.grid || colors.border,
    borderRadius: 8,
    borderWidth: 1,
    flexDirection: "row",
    gap: 12,
    marginBottom: 10,
    padding: 12,
  },
  itemIconContainer: {
    alignItems: "center",
    backgroundColor: String(colors.primary) + "18",
    borderColor: String(colors.primary) + "33",
    borderRadius: 8,
    borderWidth: 1,
    height: 50,
    justifyContent: "center",
    width: 50,
  },
  itemInfo: {
    flex: 1,
    minWidth: 0,
  },
  itemTitle: {
    color: colors.text,
    fontFamily: "SpaceGroteskBold",
    fontSize: 15,
    marginBottom: 2,
  },
  itemDescription: {
    color: colors.mutedText || colors.text,
    fontFamily: "InterMedium",
    fontSize: 12,
    lineHeight: 17,
  },
  cardMetaRow: {
    flexDirection: "row",
    marginTop: 8,
  },
  metaPill: {
    alignItems: "center",
    backgroundColor: String(colors.accent || colors.primary) + "18",
    borderRadius: 8,
    flexDirection: "row",
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  metaPillText: {
    color: colors.accent || colors.primary,
    fontFamily: "SpaceGroteskBold",
    fontSize: 11,
  },
  priceButton: {
    alignItems: "center",
    backgroundColor: colors.primary,
    borderRadius: 8,
    flexDirection: "row",
    gap: 5,
    justifyContent: "center",
    minHeight: 42,
    minWidth: 68,
    paddingHorizontal: 12,
  },
  priceText: {
    color: colors.background,
    fontFamily: "SpaceGroteskBold",
    fontSize: 14,
  },
  themeGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  themeGridItem: {
    flexBasis: "48.5%",
    flexGrow: 1,
    maxWidth: "49%",
  },
  themeCard: {
    backgroundColor: String(colors.surface || colors.card) + "E6",
    borderColor: colors.grid || colors.border,
    borderRadius: 8,
    borderWidth: 1,
    minHeight: 190,
    padding: 11,
  },
  themeCardActive: {
    borderColor: colors.primary,
  },
  themePreview: {
    backgroundColor: String(colors.background) + "88",
    borderColor: colors.grid || colors.border,
    borderRadius: 8,
    borderWidth: 1,
    height: 62,
    justifyContent: "flex-end",
    marginBottom: 10,
    overflow: "hidden",
    padding: 8,
  },
  swatchRow: {
    flexDirection: "row",
    gap: 6,
  },
  swatchDot: {
    borderColor: "rgba(255,255,255,0.28)",
    borderRadius: 8,
    borderWidth: 1,
    height: 20,
    width: 20,
  },
  activeCheck: {
    alignItems: "center",
    backgroundColor: colors.primary,
    borderRadius: 8,
    height: 24,
    justifyContent: "center",
    position: "absolute",
    right: 8,
    top: 8,
    width: 24,
  },
  themeTitle: {
    color: colors.text,
    fontFamily: "SpaceGroteskBold",
    fontSize: 14,
    lineHeight: 18,
    minHeight: 36,
  },
  themeDescription: {
    color: colors.mutedText || colors.text,
    fontFamily: "InterMedium",
    fontSize: 11,
    lineHeight: 15,
    marginTop: 4,
    minHeight: 30,
  },
  themeFooter: {
    marginTop: 10,
  },
  statePill: {
    alignItems: "center",
    borderColor: colors.primary,
    borderRadius: 8,
    borderWidth: 1,
    minHeight: 34,
    justifyContent: "center",
    paddingHorizontal: 8,
  },
  statePillActive: {
    backgroundColor: colors.primary,
  },
  statePillText: {
    color: colors.primary,
    fontFamily: "SpaceGroteskBold",
    fontSize: 12,
  },
  statePillTextActive: {
    color: colors.background,
  },
  themePricePill: {
    alignItems: "center",
    backgroundColor: colors.primary,
    borderRadius: 8,
    flexDirection: "row",
    gap: 4,
    justifyContent: "center",
    minHeight: 34,
    paddingHorizontal: 8,
  },
  themePriceText: {
    color: colors.background,
    fontFamily: "SpaceGroteskBold",
    fontSize: 13,
  },
});
