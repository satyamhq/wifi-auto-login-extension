# WiFi Auto Login Extension

A minimal browser extension that automatically logs you in to captive WiFi portals. Save your credentials once — the extension fills and submits the login form whenever a portal page loads.

## Features

- **Auto-fill & submit** — detects login fields and submits credentials automatically
- **Secure local storage** — credentials stay in your browser's local storage
- **Zero config** — works out of the box with common captive portal layouts
- **Lightweight** — no background network requests, no analytics, no tracking

---

## Setup

### Chrome / Edge / Brave (Chromium-based browsers)

1. **Download** — clone or download this repository:
   ```
   git clone https://github.com/satyamhq/wifi-auto-login-extension.git
   ```
2. **Open extensions page**
   - Chrome: go to `chrome://extensions`
   - Edge: go to `edge://extensions`
   - Brave: go to `brave://extensions`
3. **Enable Developer Mode** — toggle the switch in the top-right corner
4. **Load the extension** — click **Load unpacked** and select the downloaded `wifi-auto-login-extension` folder
5. **Set credentials** — click the extension icon in the toolbar, enter your User ID and Password, then click **Save & Connect**
6. **Done** — the next time your browser opens a captive WiFi portal, the extension will log you in automatically

---

## How It Works

1. The content script watches for known captive portal URLs
2. When a portal is detected, it retrieves your saved credentials
3. It fills in the username/password fields, checks any "I Agree" checkbox, and submits the form

---

## ⭐ Support

If you find this useful, please consider giving it a star:

**→ [Star this repo on GitHub](https://github.com/satyamhq/wifi-auto-login-extension)**

---

## License

MIT