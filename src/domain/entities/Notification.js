class Notification {
  constructor({ id, userId, userName, channel, announcementId, message, status = "sent" }) {
    this.id = id;
    this.userId = userId;
    this.userName = userName;
    this.channel = channel;
    this.announcementId = announcementId;
    this.message = message;
    this.status = status;
    this.createdAt = new Date().toISOString();
  }
}

module.exports = Notification;
