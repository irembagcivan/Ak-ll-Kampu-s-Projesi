const express = require("express");
const { campusService } = require("../../application/services/bootstrapService");
const Logger = require("../../application/services/Logger");

const router = express.Router();

function handleError(res, error) {
  Logger.error(error.message);
  res.status(400).json({ error: error.message, logs: Logger.getLogs() });
}

router.get("/state", (req, res) => {
  res.json(campusService.getState());
});

router.post("/users", (req, res) => {
  try {
    const { name, role, preferences } = req.body;

    if (!name || !role || !Array.isArray(preferences) || preferences.length === 0) {
      throw new Error("Ad, rol ve en az bir bildirim tercihi zorunludur.");
    }

    const result = campusService.addUser({ name, role, preferences });
    res.status(201).json({ ...result, state: campusService.getState() });
  } catch (error) {
    handleError(res, error);
  }
});

router.patch("/users/:id/preferences", (req, res) => {
  try {
    const { preferences } = req.body;

    if (!Array.isArray(preferences) || preferences.length === 0) {
      throw new Error("En az bir bildirim tercihi secilmelidir.");
    }

    const user = campusService.updatePreferences(req.params.id, preferences);
    res.json({ user, state: campusService.getState() });
  } catch (error) {
    handleError(res, error);
  }
});

router.post("/announcements", (req, res) => {
  try {
    const { type, title, content, priority } = req.body;

    if (!type || !title || !content) {
      throw new Error("Duyuru tipi, baslik ve icerik zorunludur.");
    }

    const result = campusService.createAnnouncement({ type, title, content, priority });
    res.status(201).json({ ...result, state: campusService.getState() });
  } catch (error) {
    handleError(res, error);
  }
});

router.post("/reset", (req, res) => {
  res.json(campusService.resetDemo());
});

module.exports = router;
