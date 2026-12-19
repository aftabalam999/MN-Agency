// Jump to a part of the home page, leaving room for the sticky header.
export const scrollToSection = (id, smooth = true) => {
  const el = document.getElementById(id);
  if (!el) return false;
  const top = el.getBoundingClientRect().top + window.scrollY - 72;
  window.scrollTo({ top, behavior: smooth ? 'smooth' : 'auto' });
  return true;
};

// "/#agency" → "agency"; anything else → null
export const sectionOf = (path = '') => {
  const m = /^\/?#([\w-]+)$/.exec(String(path).trim());
  return m ? m[1] : null;
};
