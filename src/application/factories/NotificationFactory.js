const EmailNotification = require("../../infrastructure/notifications/EmailNotification");
const SMSNotification = require("../../infrastructure/notifications/SMSNotification");
const PushNotification = require("../../infrastructure/notifications/PushNotification");

class NotificationFactory {
  // Factory Pattern: tercih edilen kanal bilgisine gore somut bildirim nesnesi uretilir.
  static createNotification(channel) {
    switch (channel) {
      case "email":
        return new EmailNotification();
      case "sms":
        return new SMSNotification();
      case "push":
        return new PushNotification();
      default:
        throw new Error("Gecersiz bildirim kanali.");
    }
  }
}

module.exports = NotificationFactory;
