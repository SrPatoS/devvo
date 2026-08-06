import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Analytics } from "@/libs/analytics";
import api from "@/libs/axios";
import {
  ApiResponseType,
  unwrapApiResponse,
} from "@/types/api-response.type";

export interface UserProfile {
  id: string;
  name: string;
  username: string | null;
  email: string;
  bio: string | null;
  profilePicture: string;
  level: number;
  xp: number;
  stars: number;
  levelTitle: string | null;
  leagueTitle: string | null;
  auth: "default" | "google";
  interestedLanguages: string[];
  difficultyLevel: string;
  dailyGoal: number;
  points: number;
  currentTheme: string;
  themeMetadata?: {
    primary?: string;
    background?: string;
    card?: string;
    text?: string;
    border?: string;
    accent?: string;
    success?: string;
    warning?: string;
    danger?: string;
    mutedText?: string;
    surface?: string;
    grid?: string;
    glow?: string;
  } | null;
  hearts: number;
  maxHearts: number;
  nextLevelXp?: number | null;
}

async function fetchUserProfile(): Promise<UserProfile> {
  const response = await api.get<ApiResponseType<UserProfile>>(
    "/user/profile",
  );
  return unwrapApiResponse(response.data);
}

async function updateUserProfile(data: {
  name?: string;
  username?: string;
  bio?: string;
  interestedLanguages?: string[];
  difficultyLevel?: string;
  dailyGoal?: number;
  profilePicture?: string;
}): Promise<UserProfile> {
  const response = await api.put<ApiResponseType<UserProfile>>(
    "/user/profile",
    data,
  );
  return unwrapApiResponse(response.data);
}

export function useUserProfile() {
  return useQuery({
    queryKey: ["user-profile"],
    queryFn: fetchUserProfile,
    staleTime: 1000 * 60, // 1 minute - profile changes occasionally
  });
}

export function useUpdatePushToken() {
  return useMutation({
    mutationFn: async (pushToken: string) => {
      const response = await api.patch<ApiResponseType<null>>(
        "/user/push-token",
        { pushToken },
      );
      return response.data;
    },
    onSuccess: () => {
      // No need to invalidate profile for this
    },
  });
}

export function useUpdateUserProfile() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateUserProfile,
    onSuccess: (data) => {
      // Update the profile data immediately
      queryClient.setQueryData(["user-profile"], data);
      
      // Targeted invalidation to avoid theme flickering
      queryClient.invalidateQueries({ queryKey: ["user-profile"] });
      queryClient.invalidateQueries({ queryKey: ["friends"] });
      queryClient.invalidateQueries({ queryKey: ["ranking"] });
      queryClient.invalidateQueries({ queryKey: ["search-users"] });
      queryClient.invalidateQueries({ queryKey: ["pending-requests"] });
      queryClient.invalidateQueries({ queryKey: ["activity-stats"] });
      queryClient.invalidateQueries({ queryKey: ["league-leaderboard"] });
      
      Analytics.logEvent("profile_update", data);
    },
  });
}
