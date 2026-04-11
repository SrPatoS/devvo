import React, { useState, useEffect, useMemo } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
} from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { useTheme } from "@react-navigation/native";
import { useRouter } from "expo-router";
import { 
  ChevronLeft, 
  Check, 
  RotateCcw, 
  User, 
  Cpu, 
} from "lucide-react-native";
import * as Haptics from "expo-haptics";
import { Image } from "expo-image";

import { GamifiedAvatar } from "@/components/ui/gamified-avatar.component";
import { useUserProfile, useUpdateUserProfile } from "@/hooks/use-user-profile";
import { useCustomAlert } from "@/hooks/use-custom-alert";

type AvatarType = "avataaars" | "bottts";

interface Category {
  id: string;
  label: string;
  property: string;
  options: string[];
  isColor?: boolean;
}

export default function AvatarEditorScreen() {
  const { colors } = useTheme();
  const styles = getStyles(colors);
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { data: profile } = useUserProfile();
  const { mutateAsync: updateProfile, isPending } = useUpdateUserProfile();
  const { showAlert, AlertComponent } = useCustomAlert();

  const [type, setType] = useState<AvatarType>("avataaars");
  const [seed, setSeed] = useState(profile?.username || "devvo");
  const [customParams, setCustomParams] = useState<Record<string, string>>({});
  const [invalidOptions, setInvalidOptions] = useState<Set<string>>(new Set());

  // LISTA EXAUSTIVA EXTRAÍDA DOS SCHEMAS OFICIAIS DICEBEAR V7
  const categories: Category[] = useMemo(() => {
    if (type === "avataaars") {
      return [
        { id: "top", label: "Cabelo", property: "top", options: ["hat", "hijab", "turban", "winterHat1", "winterHat02", "winterHat03", "winterHat04", "bob", "bun", "curly", "curvy", "dreads", "frida", "fro", "froBand", "longButNotTooLong", "miaWallace", "shavedSides", "straight02", "straight01", "straightAndStrand", "dreads01", "dreads02", "frizzle", "shaggy", "shaggyMullet", "shortCurly", "shortFlat", "shortRound", "shortWaved", "sides", "theCaesar", "theCaesarAndSidePart", "bigHair"] },
        { id: "clothing", label: "Roupas", property: "clothing", options: ["blazerAndShirt", "blazerAndSweater", "collarAndSweater", "graphicShirt", "hoodie", "overall", "shirtCrewNeck", "shirtScoopNeck", "shirtVNeck"] },
        { id: "eyes", label: "Olhos", property: "eyes", options: ["closed", "cry", "default", "eyeRoll", "happy", "hearts", "side", "squint", "surprised", "winkWacky", "wink", "xDizzy"] },
        { id: "mouth", label: "Boca", property: "mouth", options: ["concerned", "default", "disbelief", "eating", "grimace", "sad", "screamOpen", "serious", "smile", "tongue", "twinkle", "vomit"] },
        { id: "eyebrows", label: "Sobrancelha", property: "eyebrows", options: ["angryNatural", "defaultNatural", "flatNatural", "frownNatural", "raisedExcitedNatural", "sadConcernedNatural", "unibrowNatural", "upDownNatural", "angry", "default", "raisedExcited", "sadConcerned", "upDown"] },
        { id: "facialHair", label: "Barba", property: "facialHair", options: ["none", "beardLight", "beardMajestic", "beardMedium", "moustacheFancy", "moustacheMagnum"] },
        { id: "hairColor", label: "Cor Cabelo", property: "hairColor", isColor: true, options: ["a55728", "2c1b18", "b58143", "d6b370", "724133", "4a312c", "f59797", "ecdcbf", "c93305", "e8e1e1"] },
        { id: "skinColor", label: "Pele", property: "skinColor", isColor: true, options: ["614335", "ae5d29", "d08b5b", "edb98a", "f8d25c", "ffdbac"] },
        { id: "accessories", label: "Acessórios", property: "accessories", options: ["none", "kurt", "prescription01", "prescription02", "round", "sunglasses", "wayfarers", "eyepatch"] },
      ];
    } else {
      return [
        { id: "top", label: "Cabeça", property: "top", options: ["antenna", "antennaCrooked", "bulb01", "glowingBulb01", "glowingBulb02", "horns", "lights", "pyramid", "radar"] },
        { id: "eyes", label: "Sensores", property: "eyes", options: ["bulging", "dizzy", "eva", "frame1", "frame2", "glow", "happy", "hearts", "robocop", "round", "roundFrame01", "roundFrame02", "sensor", "shade01"] },
        { id: "mouth", label: "Boca", property: "mouth", options: ["bite", "diagram", "grill01", "grill02", "grill03", "smile01", "smile02", "square01", "square02"] },
        { id: "baseColor", label: "Chassi", property: "baseColor", isColor: true, options: ["ffb300", "1e88e5", "546e7a", "6d4c41", "00acc1", "f4511e", "5e35b1", "43a047", "757575", "3949ab", "039be5", "7cb342", "c0ca33", "fb8c00", "d81b60", "8e24aa", "e53935", "00897b", "fdd835"] },
        { id: "sides", label: "Lados", property: "sides", options: ["antenna01", "antenna02", "cables01", "cables02", "round", "square", "squareAssymetric"] },
        { id: "face", label: "Placas", property: "face", options: ["round01", "round02", "square01", "square02", "square03", "square04"] },
      ];
    }
  }, [type]);

  const [activeCategoryId, setActiveCategoryId] = useState(categories[0]?.id);
  const activeCategory = useMemo(() => categories.find(c => c.id === activeCategoryId), [activeCategoryId, categories]);

  const selectOption = (property: string, option: string) => {
    try { Haptics.selectionAsync(); } catch(e) {}
    setCustomParams(prev => {
      const next = { ...prev };
      // Toggle logic: if already selected, remove it
      if (prev[property] === option || option === "none") {
        delete next[property];
      } else {
        next[property] = option;
      }
      return next;
    });
  };

  useEffect(() => {
    if (profile?.profilePicture && profile.profilePicture.startsWith("dicebear://")) {
      const [_, rest] = profile.profilePicture.split("dicebear://");
      const [pType, pOptions] = rest.split("?");
      setType(pType as AvatarType);
      
      const params: Record<string, string> = {};
      const searchParams = new URLSearchParams(pOptions);
      searchParams.forEach((value, key) => {
        if (key === "seed") setSeed(value);
        else params[key] = value;
      });
      setCustomParams(params);
    }
  }, [profile]);

  useEffect(() => {
     if (categories.length > 0) {
         setActiveCategoryId(categories[0].id);
         setInvalidOptions(new Set());
     }
  }, [type, categories]);

  const avatarUri = useMemo(() => {
    const searchParams = new URLSearchParams();
    searchParams.append("seed", seed);
    Object.entries(customParams).forEach(([key, value]) => {
      searchParams.append(key, value);
    });
    return `dicebear://${type}?${searchParams.toString()}`;
  }, [type, seed, customParams]);

  const handleSave = async () => {
    try {
      try { Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success); } catch(e) {}
      await updateProfile({ profilePicture: avatarUri });
      showAlert({ title: "Sucesso!", message: "Avatar Industrial Pro salvo!" });
      setTimeout(() => router.back(), 1200);
    } catch (error) {
       showAlert({ title: "Erro", message: "Falha ao salvar." });
    }
  };

  const renderOptionPreview = (cat: Category, option: string) => {
    if (cat.isColor) {
      return <View style={[styles.colorCircle, { backgroundColor: `#${option}` }]} />;
    }
    
    // Forçamos configurações neutras para o preview focar na peça
    const baseParams = new URLSearchParams();
    baseParams.append("seed", "preview-system");
    baseParams.append("backgroundColor", "transparent");
    
    if (type === "avataaars") {
      if (cat.id === "clothing") baseParams.append("top", "shortFlat");
      if (cat.id === "accessories") baseParams.append("top", "shortFlat");
      if (cat.id === "mouth") { baseParams.append("top", "shortFlat"); baseParams.append("eyes", "default"); }
    }

    baseParams.append(cat.property, option);
    const previewUri = `https://api.dicebear.com/7.x/${type}/svg?${baseParams.toString()}`;
    const optionKey = `${type}-${cat.property}-${option}`;

    return (
      <Image 
        source={{ uri: previewUri }} 
        style={styles.optionImage} 
        contentFit="contain"
        cachePolicy="disk"
        onError={() => setInvalidOptions(prev => new Set(prev).add(optionKey))}
      />
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <ChevronLeft color={colors.text} size={28} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Avatar Industrial</Text>
        <TouchableOpacity onPress={() => setSeed(Math.random().toString(36).substring(7))} style={styles.randomButton}>
          <RotateCcw color={colors.primary} size={20} />
        </TouchableOpacity>
      </View>

      <View style={styles.previewContainer}>
        <View style={styles.avatarWrapper}>
          <GamifiedAvatar uri={avatarUri} size={180} borderWidth={6} />
        </View>
        <Text style={styles.seedText}>SEED_ID: {seed}</Text>
      </View>

      <View style={styles.editorCard}>
        <View style={styles.typeSelector}>
          <TouchableOpacity 
            style={[styles.typeButton, type === "avataaars" && styles.activeTypeButton]}
            onPress={() => { setType("avataaars"); setCustomParams({}); setSeed("hmn"); }}
          >
            <User size={20} color={type === "avataaars" ? colors.primary : colors.text} />
            <Text style={[styles.typeText, type === "avataaars" && styles.activeTypeText]}>Humano</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.typeButton, type === "bottts" && styles.activeTypeButton]}
            onPress={() => { setType("bottts"); setCustomParams({}); setSeed("bot"); }}
          >
            <Cpu size={20} color={type === "bottts" ? colors.primary : colors.text} />
            <Text style={[styles.typeText, type === "bottts" && styles.activeTypeText]}>Ciborgue</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.categoriesWrapper}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoriesScroll}>
            {categories.map(cat => (
              <TouchableOpacity 
                key={cat.id}
                style={[styles.categoryTab, activeCategoryId === cat.id && styles.activeCategoryTab]}
                onPress={() => setActiveCategoryId(cat.id)}
              >
                <Text style={[styles.categoryText, activeCategoryId === cat.id && styles.activeCategoryText]}>
                  {cat.label}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        <View style={styles.optionsContainer}>
          <ScrollView contentContainerStyle={styles.optionsGrid} showsVerticalScrollIndicator={false}>
            {activeCategory?.options.map(option => {
              const optionKey = `${type}-${activeCategory.property}-${option}`;
              if (invalidOptions.has(optionKey)) return null;

              const isSelected = customParams[activeCategory.property] === option || (!customParams[activeCategory.property] && option === "none");
              return (
                <TouchableOpacity 
                  key={option}
                  style={[styles.optionItem, isSelected && styles.activeOptionItem, activeCategory.isColor && styles.colorOptionItem]}
                  onPress={() => selectOption(activeCategory.property, option)}
                >
                  {renderOptionPreview(activeCategory, option)}
                  {isSelected && <View style={styles.checkBadge}><Check size={10} color="white" /></View>}
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>

        <TouchableOpacity 
          style={styles.saveButton} 
          onPress={handleSave}
          disabled={isPending}
        >
          {isPending ? <ActivityIndicator color="white" /> : <Text style={styles.saveButtonText}>Confirmar Avatar</Text>}
        </TouchableOpacity>
      </View>

      <View style={{ height: insets.bottom + 20 }} />
      <AlertComponent />
    </SafeAreaView>
  );
}

const getStyles = (colors: any) => StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 20, paddingVertical: 16 },
  backButton: { padding: 4 },
  headerTitle: { fontSize: 20, fontFamily: "SpaceGroteskBold", color: colors.text },
  randomButton: { width: 40, height: 40, borderRadius: 20, backgroundColor: colors.card, justifyContent: "center", alignItems: "center", borderWidth: 1, borderColor: colors.border },
  previewContainer: { alignItems: "center", paddingVertical: 20 },
  avatarWrapper: { shadowColor: colors.primary, shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.3, shadowRadius: 20, elevation: 10 },
  seedText: { marginTop: 12, fontSize: 12, color: colors.text, opacity: 0.4, fontFamily: "JetBrainsMonoRegular" },
  editorCard: { flex: 1, backgroundColor: colors.card, borderTopLeftRadius: 32, borderTopRightRadius: 32, padding: 24, borderWidth: 1, borderColor: colors.border },
  typeSelector: { flexDirection: "row", gap: 12, marginBottom: 20 },
  typeButton: { flex: 1, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, paddingVertical: 12, borderRadius: 16, backgroundColor: colors.background, borderWidth: 1, borderColor: colors.border },
  activeTypeButton: { borderColor: colors.primary, backgroundColor: colors.primary + "10" },
  typeText: { fontSize: 14, fontFamily: "InterMedium", color: colors.text },
  activeTypeText: { color: colors.primary, fontFamily: "InterBold" },
  categoriesWrapper: { marginBottom: 16 },
  categoriesScroll: { marginHorizontal: -24, paddingHorizontal: 24 },
  categoryTab: { paddingHorizontal: 16, paddingVertical: 8, marginRight: 8, borderRadius: 20, backgroundColor: colors.background, borderWidth: 1, borderColor: colors.border },
  activeCategoryTab: { backgroundColor: colors.primary, borderColor: colors.primary },
  categoryText: { fontSize: 12, color: colors.text, fontFamily: "InterMedium" },
  activeCategoryText: { color: "white" },
  optionsContainer: { flex: 1, marginBottom: 16 },
  optionsGrid: { flexDirection: "row", flexWrap: "wrap", gap: 10, paddingBottom: 20 },
  optionItem: { width: "31%", aspectRatio: 1, borderRadius: 16, backgroundColor: colors.background, borderWidth: 2, borderColor: "transparent", justifyContent: "center", alignItems: "center", padding: 4 },
  colorOptionItem: { width: "17%", aspectRatio: 1, borderRadius: 30 },
  activeOptionItem: { borderColor: colors.primary, backgroundColor: colors.primary + "05" },
  optionImage: { width: "100%", height: "100%" },
  colorCircle: { width: "80%", height: "80%", borderRadius: 40, borderWidth: 2, borderColor: "rgba(255,255,255,0.2)" },
  checkBadge: { position: "absolute", top: -4, right: -4, backgroundColor: colors.primary, width: 22, height: 22, borderRadius: 11, justifyContent: "center", alignItems: "center", borderWidth: 3, borderColor: "white", zIndex: 10 },
  saveButton: { backgroundColor: colors.primary, paddingVertical: 18, borderRadius: 20, alignItems: "center", shadowColor: colors.primary, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8, elevation: 4 },
  saveButtonText: { color: "white", fontSize: 16, fontFamily: "SpaceGroteskBold" }
});
