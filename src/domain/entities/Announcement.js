class Announcement {
  constructor({ id, type, title, content, priority = "normal" }) {
    this.id = id;
    this.type = type;
    this.title = title;
    this.content = content;
    this.priority = priority;
    this.createdAt = new Date().toISOString();
  }

  getCategoryLabel() {
    return "Genel Duyuru";
  }
}

class ExamAnnouncement extends Announcement {
  getCategoryLabel() {
    return "Sinav Duyurusu";
  }
}

class EventAnnouncement extends Announcement {
  getCategoryLabel() {
    return "Etkinlik Duyurusu";
  }
}

class FoodMenuAnnouncement extends Announcement {
  getCategoryLabel() {
    return "Yemekhane Menusu";
  }
}

class LibraryAnnouncement extends Announcement {
  getCategoryLabel() {
    return "Kutuphane Duyurusu";
  }
}

module.exports = {
  Announcement,
  ExamAnnouncement,
  EventAnnouncement,
  FoodMenuAnnouncement,
  LibraryAnnouncement
};
