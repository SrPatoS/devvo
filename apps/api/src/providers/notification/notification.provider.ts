
export class NotificationProvider {
  private readonly expoPushUrl = "https://exp.host/--/api/v2/push/send";

  async send(to: string | string[], title: string, body: string, data?: any) {
    if (!to || (Array.isArray(to) && to.length === 0)) return;

    const message = {
      to,
      sound: "default",
      title,
      body,
      data,
    };

    try {
      const response = await fetch(this.expoPushUrl, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Accept-encoding": "gzip, deflate",
          "Content-Type": "application/json",
        },
        body: JSON.stringify(message),
      });

      if (!response.ok) {
        console.error("Failed to send notification:", await response.text());
      }
    } catch (error) {
      console.error("Error sending notification:", error);
    }
  }
}
