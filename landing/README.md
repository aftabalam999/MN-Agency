# MN Agency landing page

One-page website for MN Agency, a live-streaming host and agent agency owned by Akram.

## Run it

It is a single static file. Open `landing/index.html` in a browser. It is separate from the React app in `frontend/` and needs no build or backend.

## Change the contact details

At the top of the script near the end of `landing/index.html`:

```js
const CONFIG = {
  whatsapp: "15555550123",          // country code + number, digits only
  whatsappShown: "+1 555 555 0123", // how the number is shown on the page
  email: "hello@mnagency.example"
};
```

The values there now are samples. Replace them with the agency's real WhatsApp number and email.

## Sections

Home (hero), Agency (benefits), Discover (Live Stream / Party Room / PK Show),
three steps to join, About (owner Akram), Contact (form that opens WhatsApp), footer with policies.
