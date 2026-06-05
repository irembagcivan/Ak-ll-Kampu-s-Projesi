const Logger = require("../services/Logger");

class AnnouncementPublisher {
  constructor() {
    this.observers = [];
  }

  subscribe(observer) {
    const alreadySubscribed = this.observers.some((item) => item.user.id === observer.user.id);
    if (!alreadySubscribed) {
      this.observers.push(observer);
      Logger.info(`${observer.user.name} duyuru yayincisina abone edildi.`);
    }
  }

  unsubscribe(userId) {
    this.observers = this.observers.filter((observer) => observer.user.id !== userId);
    Logger.info(`Kullanici abonelikten cikarildi: ${userId}`);
  }

  clear() {
    this.observers = [];
  }

  publish(announcement) {
    // Observer Pattern: Subject, tum observer'lari tek tek bilgilendirir.
    Logger.info(`Publisher yeni duyuruyu yayinladi: ${announcement.getCategoryLabel()} - ${announcement.title}`);
    const notifications = this.observers.flatMap((observer) => observer.update(announcement));
    Logger.info(`Publisher bildirimi tamamladi. Uretilen bildirim sayisi: ${notifications.length}`);
    return notifications;
  }
}

module.exports = new AnnouncementPublisher();
