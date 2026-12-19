import useSettings from './useSettings';
import defaults from '../content/defaults';

// Blend saved content over the defaults:
// - empty text falls back to the default text
// - a saved list (even an empty one) replaces the default list
// - true/false switches are kept as saved
export const mergeContent = (base, saved) => {
  if (Array.isArray(base)) return Array.isArray(saved) ? saved : base;
  if (base && typeof base === 'object') {
    const out = { ...base };
    if (saved && typeof saved === 'object' && !Array.isArray(saved)) {
      for (const k of Object.keys(saved)) out[k] = k in base ? mergeContent(base[k], saved[k]) : saved[k];
    }
    return out;
  }
  if (typeof base === 'boolean') return typeof saved === 'boolean' ? saved : base;
  return saved === undefined || saved === null || saved === '' ? base : saved;
};

// Digits only, for wa.me links.
export const waNumber = (n) => String(n || '').replace(/\D/g, '');

export const waLink = (number, text) => {
  const n = waNumber(number);
  if (!n) return null;
  return `https://wa.me/${n}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
};

// useContent('page_home') → { content, global, loading }
const useContent = (key) => {
  const { settings, loading } = useSettings();
  return {
    content: key ? mergeContent(defaults[key] || {}, settings[key]) : {},
    global: mergeContent(defaults.global, settings.global),
    settings,
    loading,
  };
};

export default useContent;
