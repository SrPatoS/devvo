import { Hono } from "hono";
import { authMiddleware } from "../../application/middlewares/auth.middleware.ts";
import { validationMiddleware } from "../../application/middlewares/validation.middleware.ts";
import { UserModuleController } from "./user-module.controller.ts";
import {
  CreateUserValidationSchema,
  ChangePasswordValidationSchema,
  UpdateProfileValidationSchema,
  UpdatePushTokenValidationSchema,
} from "./user-module.validation.ts";

const controller = new UserModuleController();

export const userModuleRoute = new Hono();

userModuleRoute.post(
  "/",
  validationMiddleware(CreateUserValidationSchema),
  controller.create.bind(controller)
);

// Specific routes must come BEFORE parameterized routes
userModuleRoute.get(
  "/profile",
  authMiddleware,
  controller.getProfile.bind(controller)
);

userModuleRoute.put(
  "/profile",
  authMiddleware,
  validationMiddleware(UpdateProfileValidationSchema),
  controller.updateProfile.bind(controller)
);

userModuleRoute.get(
  "/history",
  authMiddleware,
  controller.getHistory.bind(controller)
);

userModuleRoute.get(
  "/activity-stats",
  authMiddleware,
  controller.getActivityStats.bind(controller)
);

userModuleRoute.post(
  "/change-password",
  authMiddleware,
  validationMiddleware(ChangePasswordValidationSchema),
  controller.changePassword.bind(controller)
);

userModuleRoute.patch(
  "/onboarding-preferences",
  authMiddleware,
  controller.updateOnboardingPreferences.bind(controller)
);

userModuleRoute.delete(
  "/account",
  authMiddleware,
  controller.requestAccountDeletion.bind(controller)
);

userModuleRoute.patch(
  "push-token",
  authMiddleware,
  validationMiddleware(UpdatePushTokenValidationSchema),
  controller.pushToken.bind(controller)
);

userModuleRoute.get(
  "impulse",
  authMiddleware,
  controller.readImpulse.bind(controller)
);

userModuleRoute.patch(
  "/deduct-heart",
  authMiddleware,
  controller.deductHeart.bind(controller)
);

userModuleRoute.get(
  "/global-ranking",
  authMiddleware,
  controller.getGlobalRanking.bind(controller)
);
