const Observer = require("../../domain/contracts/Observer");
const NotificationFactory = require("../factories/NotificationFactory");
const Logger = require("../services/Logger");

class StudentObserver extends Observer {
  constructor(user) {
    super();
    this.user = user;
  }

  update(announcement) {
    Logger.info(`StudentObserver ${this.user.name} icin duyuruyu yakaladi.`);
    return this.user.preferences.map((preference) => {
      const channel = NotificationFactory.createNotification(preference);
      return channel.send(this.user, announcement);
    });
  }
}

module.exports = StudentObserver;
