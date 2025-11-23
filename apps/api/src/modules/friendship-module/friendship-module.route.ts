import { Hono } from "hono";
import { authMiddleware } from "../../application/middlewares/auth.middleware.ts";
import { validationMiddleware } from "../../application/middlewares/validation.middleware.ts";
import { FriendshipModuleController } from "./friendship-module.controller.ts";
import { SendFriendRequestSchema } from "./friendship-module.validation.ts";

const controller = new FriendshipModuleController();

export const friendshipModuleRoute = new Hono();

// Send friend request
friendshipModuleRoute.post(
  "/request",
  authMiddleware,
  validationMiddleware(SendFriendRequestSchema),
  controller.sendRequest.bind(controller)
);

// Accept friend request
friendshipModuleRoute.post(
  "/:id/accept",
  authMiddleware,
  controller.acceptRequest.bind(controller)
);

// Reject friend request
friendshipModuleRoute.post(
  "/:id/reject",
  authMiddleware,
  controller.rejectRequest.bind(controller)
);

// Remove friend
friendshipModuleRoute.delete(
  "/:friendId",
  authMiddleware,
  controller.remove.bind(controller)
);

// List friends
friendshipModuleRoute.get(
  "/list",
  authMiddleware,
  controller.list.bind(controller)
);

// List pending requests
friendshipModuleRoute.get(
  "/pending",
  authMiddleware,
  controller.pendingList.bind(controller)
);

// Search users
friendshipModuleRoute.get(
  "/search",
  authMiddleware,
  controller.search.bind(controller)
);

// Friends ranking
friendshipModuleRoute.get(
  "/ranking",
  authMiddleware,
  controller.ranking.bind(controller)
);

// Get friend profile
friendshipModuleRoute.get(
  "/profile/:friendId",
  authMiddleware,
  controller.getFriendProfile.bind(controller)
);
