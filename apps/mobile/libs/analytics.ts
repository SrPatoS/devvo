import {
  getAnalytics,
  logEvent,
  logScreenView,
  setUserId,
  setUserProperties,
  resetAnalyticsData,
} from "@react-native-firebase/analytics";

const analytics = getAnalytics();

/**
 * Analytics service to track user interactions and screen views.
 */
export const Analytics = {
  /**
   * Log a custom event.
   * @param name Name of the event (limit 40 chars)
   * @param params Key-value pairs of event parameters
   */
  async logEvent(name: string, params?: Record<string, any>) {
    try {
      await logEvent(analytics, name, params);
      if (__DEV__) {
        console.log(`[Analytics] Event: ${name}`, params);
      }
    } catch (error) {
      console.error("[Analytics] Error logging event:", error);
    }
  },

  /**
   * Track screen views.
   * @param screenName Name of the screen
   * @param screenClass Class of the screen (optional)
   */
  async logScreenView(screenName: string, screenClass?: string) {
    try {
      await logScreenView(analytics, {
        screen_name: screenName,
        screen_class: screenClass || screenName,
      });
      if (__DEV__) {
        console.log(`[Analytics] Screen View: ${screenName}`);
      }
    } catch (error) {
      console.error("[Analytics] Error logging screen view:", error);
    }
  },

  /**
   * Set user properties.
   * @param properties Key-value pairs of user properties
   */
  async setUserProperties(properties: Record<string, string | null>) {
    try {
      await setUserProperties(analytics, properties);
    } catch (error) {
      console.error("[Analytics] Error setting user properties:", error);
    }
  },

  /**
   * Set user ID.
   * @param id User identifier
   */
  async setUserId(id: string | null) {
    try {
      await setUserId(analytics, id);
    } catch (error) {
      console.error("[Analytics] Error setting user ID:", error);
    }
  },

  /**
   * Reset analytics data for the user.
   */
  async resetAnalyticsData() {
    try {
      await resetAnalyticsData(analytics);
    } catch (error) {
      console.error("[Analytics] Error resetting analytics data:", error);
    }
  },
};
