class User {
  constructor({ id, name, role, preferences = ["push"] }) {
    this.id = id;
    this.name = name;
    this.role = role;
    this.preferences = preferences;
    this.createdAt = new Date().toISOString();
  }

  updatePreferences(preferences) {
    this.preferences = preferences;
  }
}

module.exports = User;
