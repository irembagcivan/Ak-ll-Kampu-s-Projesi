class NotificationChannel {
  // Factory tarafindan uretilen somut bildirim kanallari bu sozlesmeyi uygular.
  send() {
    throw new Error("NotificationChannel.send metodu uygulanmali.");
  }
}

module.exports = NotificationChannel;
