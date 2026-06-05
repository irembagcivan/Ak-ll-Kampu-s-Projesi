const NotificationChannel = require("../../domain/contracts/NotificationChannel");
const Notification = require("../../domain/entities/Notification");
const Logger = require("../../application/services/Logger");

class EmailNotification extends NotificationChannel {
  send(user, announcement) {
    const message = `${user.name} icin e-posta bildirimi: ${announcement.title}`;
    Logger.info(`NotificationFactory EmailNotification uzerinden gonderim yapti -> ${user.name}`);
    return new Notification({
      id: `not-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      userId: user.id,
      userName: user.name,
      channel: "email",
      announcementId: announcement.id,
      message
    });
  }
}

module.exports = EmailNotification;
