import type { SchemaDefinition } from "mongoose";
import { applicationModel, type BaseProperties } from "../../application/model/application.model.ts";

export enum FriendshipStatus {
  PENDING = "pending",
  ACCEPTED = "accepted",
  REJECTED = "rejected",
}

const friendshipModuleSchema: SchemaDefinition = {
  userId: { type: String, required: true, index: true },
  friendId: { type: String, required: true, index: true },
  status: {
    type: String,
    enum: Object.values(FriendshipStatus),
    required: true,
    default: FriendshipStatus.PENDING,
  },
  requestedAt: { type: Date, required: true, default: Date.now },
  respondedAt: { type: Date, required: false },
};

export type FriendshipModule = {
  userId: string;
  friendId: string;
  status: FriendshipStatus;
  requestedAt: Date;
  respondedAt?: Date;
} & BaseProperties;

export const FriendshipModuleModel = applicationModel<FriendshipModule>(
  "friendship",
  friendshipModuleSchema
);

// Create compound index to prevent duplicate friendships
FriendshipModuleModel.schema.index({ userId: 1, friendId: 1 }, { unique: true });
