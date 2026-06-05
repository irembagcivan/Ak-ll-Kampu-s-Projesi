const NotificationChannel = require("../../domain/contracts/NotificationChannel");
const Notification = require("../../domain/entities/Notification");
const Logger = require("../../application/services/Logger");

class PushNotification extends NotificationChannel {
  send(user, announcement) {
    const message = `${user.name} icin push bildirimi: ${announcement.title}`;
    Logger.info(`NotificationFactory PushNotification uzerinden gonderim yapti -> ${user.name}`);
    return new Notification({
      id: `not-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      userId: user.id,
      userName: user.name,
      channel: "push",
      announcementId: announcement.id,
      message
    });
  }
}

module.exports = PushNotification;
