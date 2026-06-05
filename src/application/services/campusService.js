const User = require("../../domain/entities/User");
const AnnouncementFactory = require("../factories/AnnouncementFactory");
const announcementPublisher = require("../publisher/AnnouncementPublisher");
const Logger = require("./Logger");
const { createObserverForUser, rebuildObservers } = require("./observerRegistry");

class CampusService {
  constructor({ userRepository, announcementRepository, notificationRepository }) {
    this.userRepository = userRepository;
    this.announcementRepository = announcementRepository;
    this.notificationRepository = notificationRepository;
  }

  getState() {
    return {
      users: this.userRepository.getAll(),
      announcements: this.announcementRepository.getAll(),
      notifications: this.notificationRepository.getAll(),
      logs: Logger.getLogs()
    };
  }

  addUser({ name, role, preferences }) {
    const user = new User({
      id: `usr-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      name,
      role,
      preferences
    });

    const users = this.userRepository.save(user);
    announcementPublisher.subscribe(createObserverForUser(user));
    Logger.info(`Yeni kullanici eklendi: ${user.name} (${role === "student" ? "Ogrenci" : "Ogretmen"})`);
    return { user, users };
  }

  updatePreferences(userId, preferences) {
    const user = this.userRepository.update(userId, { preferences });
    rebuildObservers(this.userRepository.getAll());
    Logger.info(`${user.name} bildirim tercihlerini guncelledi: ${preferences.join(", ")}`);
    return user;
  }

  createAnnouncement({ type, title, content, priority }) {
    const announcement = AnnouncementFactory.createAnnouncement({ type, title, content, priority });
    this.announcementRepository.save(announcement);
    Logger.info(`AnnouncementFactory duyuru nesnesi uretildi: ${announcement.getCategoryLabel()}`);

    const notifications = announcementPublisher.publish(announcement);
    notifications.forEach((notification) => this.notificationRepository.save(notification));

    return {
      announcement,
      notifications,
      logs: Logger.getLogs()
    };
  }

  resetDemo() {
    this.userRepository.replace([]);
    this.announcementRepository.replace([]);
    this.notificationRepository.replace([]);
    Logger.clear();
    rebuildObservers([]);
    Logger.info("Demo verileri temizlendi.");
    return this.getState();
  }
}

module.exports = CampusService;
