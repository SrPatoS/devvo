import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import api from "@/libs/axios";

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
}

async function fetchUserProfile(): Promise<UserProfile> {
  const response = await api.get("/user/profile");
  return response.data.data;
}

async function updateUserProfile(data: {
  name?: string;
  username?: string;
  bio?: string;
  interestedLanguages?: string[];
}): Promise<UserProfile> {
  const response = await api.put("/user/profile", data);
  return response.data.data;
}

export function useUserProfile() {
  return useQuery({
    queryKey: ["user-profile"],
    queryFn: fetchUserProfile,
    staleTime: 1000 * 60, // 1 minute - profile changes occasionally
  });
}

export function useUpdateUserProfile() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateUserProfile,
    onSuccess: (data) => {
      queryClient.setQueryData(["user-profile"], data);
      queryClient.invalidateQueries({ queryKey: ["user-profile"] });
    },
  });
}
