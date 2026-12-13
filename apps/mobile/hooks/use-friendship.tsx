import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import api from "@/libs/axios";
import {
  ApiResponseType,
  unwrapApiResponse,
} from "@/types/api-response.type";

// Types
export interface Friend {
  id: string;
  name: string;
  username: string | null;
  profilePicture: string;
  level: number;
  xp: number;
  levelTitle: string | null;
  leagueTitle: string | null;
}

export interface PendingRequest {
  id: string;
  requesterId: string;
  requesterName: string;
  requesterUsername: string | null;
  requesterProfilePicture: string;
  requesterLevel: number;
  requesterXp: number;
  requesterLevelTitle: string | null;
  requestedAt: Date;
}

export interface SearchUser extends Friend {
  friendshipStatus: "none" | "friends" | "pending";
  canSendRequest: boolean;
  isPending: boolean;
  isRequester: boolean;
}

export interface FriendRanking extends Friend {
  rank: number;
  stars: number;
  isCurrentUser: boolean;
}

export interface FriendProfile extends Friend {
  bio: string | null;
  stars: number;
  points: number;
  interestedLanguages: string[];
  dailyGoal: number;
  friendshipStatus: "none" | "friends" | "pending" | "received";
  activityStats: {
    dailyXp: number;
    dailyGoal: number;
    dailyChallenge: {
      completed: number;
      goal: number;
    };
    weeklyActivity: Array<{
      day: string;
      xp: number;
    }>;
  };
}

// API Functions
async function fetchFriends(): Promise<Friend[]> {
  const response = await api.get<ApiResponseType<Friend[]>>(
    "/friendship/list",
  );
  return unwrapApiResponse(response.data);
}

async function fetchPendingRequests(): Promise<PendingRequest[]> {
  const response = await api.get<ApiResponseType<PendingRequest[]>>(
    "/friendship/pending",
  );
  return unwrapApiResponse(response.data);
}

async function searchUsers(query: string): Promise<SearchUser[]> {
  const response = await api.get<ApiResponseType<SearchUser[]>>(
    `/friendship/search?query=${encodeURIComponent(query)}`,
  );
  return unwrapApiResponse(response.data);
}

async function fetchFriendsRanking(): Promise<FriendRanking[]> {
  const response = await api.get<ApiResponseType<FriendRanking[]>>(
    "/friendship/ranking",
  );
  return unwrapApiResponse(response.data);
}

async function fetchFriendProfile(friendId: string): Promise<FriendProfile> {
  const response = await api.get<ApiResponseType<FriendProfile>>(
    `/friendship/profile/${friendId}`,
  );
  return unwrapApiResponse(response.data);
}

async function sendFriendRequest(friendId: string): Promise<void> {
  await api.post("/friendship/request", { friendId });
}

async function acceptRequest(friendshipId: string): Promise<void> {
  await api.post(`/friendship/${friendshipId}/accept`);
}

async function rejectRequest(friendshipId: string): Promise<void> {
  await api.post(`/friendship/${friendshipId}/reject`);
}

async function removeFriend(friendId: string): Promise<void> {
  await api.delete(`/friendship/${friendId}`);
}

// Hooks
export function useFriends() {
  return useQuery({
    queryKey: ["friends"],
    queryFn: fetchFriends,
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
}

export function usePendingRequests() {
  return useQuery({
    queryKey: ["pending-requests"],
    queryFn: fetchPendingRequests,
    staleTime: 1000 * 60, // 1 minute
  });
}

export function useSearchUsers(query: string, enabled: boolean = true) {
  return useQuery({
    queryKey: ["search-users", query],
    queryFn: () => searchUsers(query),
    enabled: enabled && query.length > 0,
    staleTime: 1000 * 30, // 30 seconds
  });
}

export function useFriendsRanking() {
  return useQuery({
    queryKey: ["friends-ranking"],
    queryFn: fetchFriendsRanking,
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
}

export function useFriendProfile(friendId: string) {
  return useQuery({
    queryKey: ["friend-profile", friendId],
    queryFn: () => fetchFriendProfile(friendId),
    staleTime: 1000 * 60 * 2, // 2 minutes
  });
}

export function useSendFriendRequest() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: sendFriendRequest,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["friends"] });
      queryClient.invalidateQueries({ queryKey: ["search-users"] });
    },
  });
}

export function useAcceptRequest() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: acceptRequest,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["friends"] });
      queryClient.invalidateQueries({ queryKey: ["pending-requests"] });
      queryClient.invalidateQueries({ queryKey: ["friends-ranking"] });
    },
  });
}

export function useRejectRequest() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: rejectRequest,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["pending-requests"] });
    },
  });
}

export function useRemoveFriend() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: removeFriend,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["friends"] });
      queryClient.invalidateQueries({ queryKey: ["friends-ranking"] });
    },
  });
}
