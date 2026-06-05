# Akilli Kampus Duyuru ve Bildirim Yonetim Sistemi

React, Node.js ve Express ile hazirlanmis katmanli mimari ornegidir. Veri kalici olarak `data/db.json` dosyasinda tutulur.

## Calistirma

```bash
npm install
npm start
```

Alternatif:

```bash
node server.js
```

Uygulama varsayilan olarak `http://localhost:3000` adresinde calisir.

## Mimari

- Domain Layer: `src/domain`
- Application Layer: `src/application`
- Infrastructure Layer: `src/infrastructure`
- Presentation Layer: `src/presentation` ve `public`

## Tasarim Desenleri

- Observer Pattern: `AnnouncementPublisher`, `StudentObserver`, `TeacherObserver`
- Factory Pattern: `AnnouncementFactory`, `NotificationFactory`
- Singleton Pattern: `Logger`
