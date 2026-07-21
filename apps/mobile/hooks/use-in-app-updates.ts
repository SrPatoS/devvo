import { useEffect } from "react";
import { Platform } from "react-native";
import SpInAppUpdates, {
  IAUInstallStatus,
  IAUUpdateKind,
  type AndroidNeedsUpdateResponse,
} from "sp-react-native-in-app-updates";

/**
 * Checks Google Play once per app launch. The Play Core dialog controls the
 * consent flow; flexible updates are installed as soon as their download ends.
 */
export function useInAppUpdates() {
  useEffect(() => {
    // Play In-App Updates are unavailable in Expo Go and debug builds.
    if (__DEV__ || Platform.OS !== "android") return;

    const inAppUpdates = new SpInAppUpdates(false);
    const onStatusUpdate = ({ status }: { status: IAUInstallStatus }) => {
      if (status === IAUInstallStatus.DOWNLOADED) {
        inAppUpdates.installUpdate();
      }
    };

    inAppUpdates.addStatusUpdateListener(onStatusUpdate);

    void inAppUpdates
      .checkNeedsUpdate()
      .then(async (result) => {
        if (!result.shouldUpdate) return;

        const androidResult = result as AndroidNeedsUpdateResponse;
        const { isFlexibleUpdateAllowed, isImmediateUpdateAllowed } =
          androidResult.other;

        if (isFlexibleUpdateAllowed) {
          await inAppUpdates.startUpdate({ updateType: IAUUpdateKind.FLEXIBLE });
          return;
        }

        if (isImmediateUpdateAllowed) {
          await inAppUpdates.startUpdate({ updateType: IAUUpdateKind.IMMEDIATE });
        }
      })
      .catch((error: unknown) => {
        // A failed Play Store check must never prevent access to the app.
        console.warn("Não foi possível verificar atualização do app", error);
      });

    return () => inAppUpdates.removeStatusUpdateListener(onStatusUpdate);
  }, []);
}
