// Who may sign in to the admin panel.
//
// - Any email in ADMIN_EMAILS (comma-separated, e.g. "akram@gmail.com, team@gmail.com")
// - Any @mnagency.cv email, as before
const AGENCY_DOMAIN = '@mnagency.cv';

const adminList = () =>
  String(process.env.ADMIN_EMAILS || '')
    .split(',')
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);

const isAllowedAdminEmail = (email) => {
  const e = String(email || '').trim().toLowerCase();
  if (!e) return false;
  return e.endsWith(AGENCY_DOMAIN) || adminList().includes(e);
};

const notAllowedMessage = 'This email is not allowed to use the admin panel. Ask the owner to add it to ADMIN_EMAILS.';

module.exports = { isAllowedAdminEmail, notAllowedMessage };
