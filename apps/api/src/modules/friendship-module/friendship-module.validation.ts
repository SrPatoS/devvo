import { z } from "zod";

export const SendFriendRequestSchema = z.object({
  friendId: z.string().min(1),
});

export const SearchUsersSchema = z.object({
  query: z.string().min(1),
});

export type SendFriendRequestInput = z.infer<typeof SendFriendRequestSchema>;
export type SearchUsersInput = z.infer<typeof SearchUsersSchema>;
