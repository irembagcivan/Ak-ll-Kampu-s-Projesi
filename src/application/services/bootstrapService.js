const JsonRepository = require("../../infrastructure/repositories/JsonRepository");
const CampusService = require("./campusService");
const { rebuildObservers } = require("./observerRegistry");
const Logger = require("./Logger");

const userRepository = new JsonRepository("users");
const announcementRepository = new JsonRepository("announcements");
const notificationRepository = new JsonRepository("notifications");

const campusService = new CampusService({
  userRepository,
  announcementRepository,
  notificationRepository
});

function seedApplication() {
  const users = userRepository.getAll();
  rebuildObservers(users);

  if (Logger.getLogs().length === 0) {
    Logger.info("Akilli Kampus Duyuru ve Bildirim Yonetim Sistemi baslatildi.");
    Logger.info(`${users.length} kullanici observer olarak hazirlandi.`);
  }
}

module.exports = {
  campusService,
  seedApplication
};
