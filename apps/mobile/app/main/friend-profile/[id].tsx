import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTheme } from "@react-navigation/native";
import { 
  ArrowLeft, 
  Trophy, 
  Star, 
  Target, 
  Code,
  UserMinus,
  UserPlus,
  Clock,
  TrendingUp,
  Coins
} from "lucide-react-native";
import { 
  useFriendProfile, 
  useRemoveFriend, 
  useSendFriendRequest, 
} from "@/hooks/use-friendship";
import { useCustomAlert } from "@/hooks/use-custom-alert";
import { useReferences } from "@/hooks/use-references";
import { IconComponent } from "@/components/icons/icon.component";
import { GamifiedAvatar } from "@/components/ui/gamified-avatar.component";
import { useUserProfile } from "@/hooks/use-user-profile";
import { useSounds } from "@/contexts/sound.context";

export default function FriendProfileScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { colors } = useTheme();
  const styles = getStyles(colors);
  // const { user } = useAuth(); // Removed
  const { data: currentUser } = useUserProfile();
  const { showAlert, AlertComponent } = useCustomAlert();
  const { playSound } = useSounds();

  const { 
    data: profile, 
    isLoading, 
    error,
    refetch 
  } = useFriendProfile(id as string);
  
  const { data: references } = useReferences();

  const removeFriendMutation = useRemoveFriend();
  const sendRequestMutation = useSendFriendRequest();
  // const acceptRequestMutation = useAcceptRequest();

  const handleSendRequest = async () => {
    try {
      await sendRequestMutation.mutateAsync(profile!.id);
      playSound("success");
      showAlert({ title: "Sucesso", message: "Solicitação de amizade enviada!" });
      refetch();
    } catch (error: any) {
      showAlert({ 
        title: "Erro", 
        message: error.response?.data?.message || "Erro ao enviar solicitação." 
      });
    }
  };

  const handleRemoveFriend = () => {
    showAlert({
      title: "Remover Amigo",
      message: `Tem certeza que deseja remover ${profile?.name} dos seus amigos?`,
      buttons: [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Remover",
          style: "destructive",
          onPress: async () => {
            if (!profile) return;
            try {
              await removeFriendMutation.mutateAsync(profile.id);
              playSound("success");
              showAlert({ 
                title: "Sucesso", 
                message: "Amigo removido.",
                buttons: [{ text: "Ok", onPress: () => refetch() }]
              });
            } catch (error: any) {
              showAlert({ 
                title: "Erro", 
                message: error.response?.data?.message || "Erro ao remover amigo." 
              });
            }
          }
        }
      ]
    });
  };

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  if (error || !profile) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>Erro ao carregar perfil.</Text>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Text style={styles.backButtonText}>Voltar</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const isSelf = currentUser?.id === profile.id;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.headerTop}>
        <TouchableOpacity onPress={() => router.back()} style={styles.iconButton}>
          <ArrowLeft color={colors.text} size={24} />
        </TouchableOpacity>
        
        {!isSelf && (
          <View style={{ flexDirection: 'row', gap: 8 }}>
            {profile.friendshipStatus === 'friends' && (
              <TouchableOpacity onPress={handleRemoveFriend} style={styles.iconButton}>
                <UserMinus color={colors.text} size={24} />
              </TouchableOpacity>
            )}
            
            {profile.friendshipStatus === 'none' && (
              <TouchableOpacity onPress={handleSendRequest} style={[styles.iconButton, { backgroundColor: colors.primary }]}>
                {sendRequestMutation.isPending ? (
                    <ActivityIndicator size="small" color="white" />
                ) : (
                    <UserPlus color="white" size={24} />
                )}
              </TouchableOpacity>
            )}

            {profile.friendshipStatus === 'pending' && (
               <View style={[styles.iconButton, { opacity: 0.7 }]}>
                 <Clock color={colors.text} size={24} />
               </View>
            )}

             {profile.friendshipStatus === 'received' && (
               <View style={[styles.iconButton, { opacity: 0.7 }]}>
                 <Text style={{ color: colors.text, fontSize: 10 }}>Recebida</Text>
               </View>
            )}
          </View>
        )}
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.profileHeader}>
          <GamifiedAvatar uri={profile.profilePicture} size={100} />
          <Text style={styles.name}>{profile.name}</Text>
          <Text style={styles.username}>@{profile.username || "user"}</Text>
          {profile.bio && <Text style={styles.bio}>{profile.bio}</Text>}
          
          <View style={styles.levelBadge}>
            <Text style={styles.levelText}>Nível {profile.level}</Text>
            <Text style={styles.levelTitle}>{profile.levelTitle || "Iniciante"}</Text>
          </View>
        </View>

        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <View style={[styles.statIcon, { backgroundColor: "#FFF9C4" }]}>
              <Trophy size={24} color="#FBC02D" />
            </View>
            <Text style={styles.statValue}>{profile.xp}</Text>
            <Text style={styles.statLabel}>XP Total</Text>
          </View>
          
          <View style={styles.statCard}>
            <View style={[styles.statIcon, { backgroundColor: "#E1F5FE" }]}>
              <Star size={24} color="#0288D1" />
            </View>
            <Text style={styles.statValue}>{profile.stars}</Text>
            <Text style={styles.statLabel}>Estrelas</Text>
          </View>
          
          <View style={styles.statCard}>
            <View style={[styles.statIcon, { backgroundColor: "#FFEBEE" }]}>
              <Target size={24} color="#D32F2F" />
            </View>
            <Text style={styles.statValue}>{profile.leagueTitle || "-"}</Text>
            <Text style={styles.statLabel}>Liga</Text>
          </View>
          
          <View style={styles.statCard}>
            <View style={[styles.statIcon, { backgroundColor: "#FFF3E0" }]}>
              <Coins size={24} color="#F59E0B" />
            </View>
            <Text style={styles.statValue}>{profile.points || 0}</Text>
            <Text style={styles.statLabel}>Bits</Text>
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <TrendingUp color={colors.primary} size={20} />
            <Text style={styles.sectionTitle}>Atividade Semanal</Text>
          </View>
          <View style={styles.chartContainer}>
            {profile.activityStats.weeklyActivity.map((day, index) => {
              const maxXp = Math.max(...profile.activityStats.weeklyActivity.map(d => d.xp), 100);
              const height = (day.xp / maxXp) * 100;
              
              return (
                <View key={index} style={styles.chartBarContainer}>
                  <View style={styles.barBackground}>
                    <View
                      style={[
                        styles.barFill, 
                        { 
                          height: `${Math.max(height, 5)}%`,
                          backgroundColor: day.xp > 0 ? colors.primary : colors.border
                        }
                      ]}
                    />
                  </View>
                  <Text style={styles.dayLabel}>{day.day}</Text>
                </View>
              );
            })}
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Code color={colors.primary} size={20} />
            <Text style={styles.sectionTitle}>Interesses</Text>
          </View>
          <View style={styles.tagsContainer}>
            {profile.interestedLanguages.map((langId, index) => {
                const langDetails = references?.languages.find(l => l.id === langId);
                // Fallback to displaying ID if not found, or maybe just skip it
                if (!langDetails) return null;

                return (
                  <View key={index} style={[styles.tag, { borderColor: langDetails.color, backgroundColor: langDetails.color + "10", flexDirection: "row", alignItems: "center", gap: 6 }]}>
                    <IconComponent icon={langDetails.icon || "Code"} size={14} color={langDetails.color} />
                    <Text style={[styles.tagText, { color: langDetails.color }]}>{langDetails.name}</Text>
                  </View>
                );
            })}
            {profile.interestedLanguages.length === 0 && (
              <Text style={styles.emptyText}>Nenhum interesse listado.</Text>
            )}
          </View>
        </View>
      </ScrollView>
      
      <AlertComponent />
    </SafeAreaView>
  );
}

const getStyles = (colors: any) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  loadingContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.background,
  },
  errorContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
    backgroundColor: colors.background,
  },
  errorText: {
    fontSize: 16,
    color: "#FF5252",
    marginBottom: 16,
  },
  backButton: {
    padding: 10,
    backgroundColor: colors.primary,
    borderRadius: 8,
  },
  backButtonText: {
    color: "white",
    fontWeight: "bold",
  },
  scrollContent: {
    paddingBottom: 40,
  },
  headerTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  iconButton: {
    padding: 8,
    borderRadius: 20,
  },
  profileHeader: {
    alignItems: "center",
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: colors.border,
    marginBottom: 12,
  },
  name: {
    fontSize: 24,
    fontWeight: "bold",
    color: colors.text,
  },
  username: {
    fontSize: 14,
    color: colors.text,
    opacity: 0.7,
    marginBottom: 8,
  },
  bio: {
    fontSize: 14,
    color: colors.text,
    opacity: 0.8,
    textAlign: "center",
    marginBottom: 16,
    paddingHorizontal: 20,
  },
  levelBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.card,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    gap: 6,
    borderWidth: 1,
    borderColor: colors.border,
  },
  levelText: {
    color: colors.text,
    fontWeight: "bold",
    fontSize: 14,
  },
  levelTitle: {
    color: colors.text,
    opacity: 0.7,
    fontSize: 12,
  },
  statsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    marginBottom: 20,
    gap: 10,
  },
  statCard: {
    flex: 1,
    backgroundColor: colors.card,
    padding: 12,
    borderRadius: 16,
    alignItems: "center",
    borderWidth: 1,
    borderColor: colors.border,
  },
  statIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
  },
  statValue: {
    fontSize: 16,
    fontWeight: "bold",
    color: colors.text,
  },
  statLabel: {
    fontSize: 12,
    color: colors.text,
    opacity: 0.7,
  },
  section: {
    marginTop: 16,
    paddingHorizontal: 20,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: colors.text,
  },
  chartContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: colors.card,
    padding: 20,
    borderRadius: 16,
    height: 200,
    alignItems: "flex-end",
    borderWidth: 1,
    borderColor: colors.border,
  },
  chartBarContainer: {
    alignItems: "center",
    flex: 1,
  },
  barBackground: {
    width: 8,
    height: 140,
    backgroundColor: colors.border,
    borderRadius: 4,
    justifyContent: "flex-end",
    overflow: "hidden",
  },
  barFill: {
    width: "100%",
    borderRadius: 4,
  },
  dayLabel: {
    marginTop: 8,
    fontSize: 12,
    color: colors.text,
    opacity: 0.6,
  },
  tagsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  tag: {
    backgroundColor: colors.card,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.primary,
  },
  tagText: {
    color: colors.text,
    fontSize: 14,
    fontWeight: "600",
  },
  emptyText: {
    color: colors.text,
    opacity: 0.5,
    fontStyle: "italic",
  },
});
