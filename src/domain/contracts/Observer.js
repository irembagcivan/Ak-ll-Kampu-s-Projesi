class Observer {
  // Observer Pattern sozlesmesi: Subject yeni duyuru yayinladiginda her observer update alir.
  update() {
    throw new Error("Observer.update metodu uygulanmali.");
  }
}

module.exports = Observer;
