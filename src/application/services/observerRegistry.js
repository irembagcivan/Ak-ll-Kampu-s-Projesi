const announcementPublisher = require("../publisher/AnnouncementPublisher");
const StudentObserver = require("../observers/StudentObserver");
const TeacherObserver = require("../observers/TeacherObserver");

function createObserverForUser(user) {
  if (user.role === "student") {
    return new StudentObserver(user);
  }

  if (user.role === "teacher") {
    return new TeacherObserver(user);
  }

  throw new Error("Gecersiz kullanici rolu.");
}

function rebuildObservers(users) {
  announcementPublisher.clear();
  users.forEach((user) => {
    announcementPublisher.subscribe(createObserverForUser(user));
  });
}

module.exports = {
  createObserverForUser,
  rebuildObservers
};
