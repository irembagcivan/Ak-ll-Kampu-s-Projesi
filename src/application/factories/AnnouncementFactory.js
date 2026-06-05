const {
  ExamAnnouncement,
  EventAnnouncement,
  FoodMenuAnnouncement,
  LibraryAnnouncement
} = require("../../domain/entities/Announcement");

class AnnouncementFactory {
  // Factory Pattern: UI/API sadece duyuru tipini yollar, dogru domain nesnesi burada uretilir.
  static createAnnouncement({ type, title, content, priority }) {
    const payload = {
      id: `ann-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      type,
      title,
      content,
      priority
    };

    switch (type) {
      case "exam":
        return new ExamAnnouncement(payload);
      case "event":
        return new EventAnnouncement(payload);
      case "food":
        return new FoodMenuAnnouncement(payload);
      case "library":
        return new LibraryAnnouncement(payload);
      default:
        throw new Error("Gecersiz duyuru tipi.");
    }
  }
}

module.exports = AnnouncementFactory;
