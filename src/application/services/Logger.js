class Logger {
  constructor() {
    if (Logger.instance) {
      return Logger.instance;
    }

    this.logs = [];
    Logger.instance = this;
  }

  // Singleton Pattern: uygulama boyunca tum loglar tek merkezi instance uzerinden tutulur.
  info(message) {
    const log = {
      id: `log-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      level: "INFO",
      message,
      createdAt: new Date().toISOString()
    };

    this.logs.unshift(log);
    this.logs = this.logs.slice(0, 120);
    return log;
  }

  error(message) {
    const log = {
      id: `log-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      level: "ERROR",
      message,
      createdAt: new Date().toISOString()
    };

    this.logs.unshift(log);
    this.logs = this.logs.slice(0, 120);
    return log;
  }

  getLogs() {
    return this.logs;
  }

  clear() {
    this.logs = [];
  }
}

module.exports = new Logger();
