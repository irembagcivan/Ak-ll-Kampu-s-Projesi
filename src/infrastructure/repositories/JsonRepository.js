const fs = require("fs");
const path = require("path");
const Repository = require("../../domain/contracts/Repository");

class JsonRepository extends Repository {
  constructor(collectionName) {
    super();
    this.collectionName = collectionName;
    this.filePath = path.join(__dirname, "../../../data/db.json");
    this.ensureDatabase();
  }

  ensureDatabase() {
    const directory = path.dirname(this.filePath);

    if (!fs.existsSync(directory)) {
      fs.mkdirSync(directory, { recursive: true });
    }

    if (!fs.existsSync(this.filePath)) {
      fs.writeFileSync(
        this.filePath,
        JSON.stringify({ users: [], announcements: [], notifications: [] }, null, 2)
      );
    }
  }

  readDatabase() {
    const raw = fs.readFileSync(this.filePath, "utf-8");
    return JSON.parse(raw);
  }

  writeDatabase(database) {
    fs.writeFileSync(this.filePath, JSON.stringify(database, null, 2));
  }

  getAll() {
    const database = this.readDatabase();
    return database[this.collectionName] || [];
  }

  save(entity) {
    const database = this.readDatabase();
    database[this.collectionName] = [entity, ...(database[this.collectionName] || [])];
    this.writeDatabase(database);
    return database[this.collectionName];
  }

  update(id, changes) {
    const database = this.readDatabase();
    const collection = database[this.collectionName] || [];
    const index = collection.findIndex((item) => item.id === id);

    if (index === -1) {
      throw new Error("Kayit bulunamadi.");
    }

    collection[index] = { ...collection[index], ...changes };
    database[this.collectionName] = collection;
    this.writeDatabase(database);
    return collection[index];
  }

  replace(items) {
    const database = this.readDatabase();
    database[this.collectionName] = items;
    this.writeDatabase(database);
    return database[this.collectionName];
  }
}

module.exports = JsonRepository;
