import { useState, useEffect } from 'react';
import api from '../services/api';

// Module-level cache: persists across renders & page navigations
let _settingsCache = null;
let _settingsPromise = null;

const fetchSettingsOnce = () => {
  if (_settingsPromise) return _settingsPromise;
  _settingsPromise = api.get('/settings')
    .then(({ data }) => {
      _settingsCache = data;
      return data;
    })
    .catch(() => {
      _settingsPromise = null; // Allow retry on error
      return {};
    });
  return _settingsPromise;
};

const useSettings = () => {
  const [settings, setSettings] = useState(_settingsCache || {});
  const [loading, setLoading] = useState(!_settingsCache);

  useEffect(() => {
    if (_settingsCache) return; // Already cached, skip fetch
    fetchSettingsOnce().then(data => {
      setSettings(data);
      setLoading(false);
    });
  }, []);

  return { settings, loading };
};

export default useSettings;
