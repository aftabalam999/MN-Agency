// Helpers for the app list stored in the "apps" content.

export const slugify = (s = '') =>
  String(s).toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

// Apps with a name, each with a usable link name.
export const appList = (items = []) =>
  items.filter((a) => a?.name).map((a) => ({ ...a, slug: slugify(a.slug || a.name) }));

export const appDownloads = (app) => [
  { type: 'apple', label: 'App Store', url: app.appStore },
  { type: 'google', label: 'Google Play', url: app.googlePlay },
  { type: 'apk', label: 'APK Download', url: app.apk },
];
