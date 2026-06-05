const NotificationChannel = require("../../domain/contracts/NotificationChannel");
const Notification = require("../../domain/entities/Notification");
const Logger = require("../../application/services/Logger");

class SMSNotification extends NotificationChannel {
  send(user, announcement) {
    const message = `${user.name} icin SMS bildirimi: ${announcement.title}`;
    Logger.info(`NotificationFactory SMSNotification uzerinden gonderim yapti -> ${user.name}`);
    return new Notification({
      id: `not-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      userId: user.id,
      userName: user.name,
      channel: "sms",
      announcementId: announcement.id,
      message
    });
  }
}

module.exports = SMSNotification;
