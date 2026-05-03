const Setting = require('../models/Setting');

// Get all settings
const getSettings = async (req, res) => {
  try {
    const settings = await Setting.find();
    const settingsObj = settings.reduce((acc, curr) => {
      acc[curr.key] = curr.value;
      return acc;
    }, {});
    res.json(settingsObj);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update or create setting
const updateSetting = async (req, res) => {
  const { key, value } = req.body;
  try {
    const setting = await Setting.findOneAndUpdate(
      { key },
      { value },
      { new: true, upsert: true }
    );
    res.json(setting);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = {
  getSettings,
  updateSetting,
};
