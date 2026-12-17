# GLICO Attendance App

Attendance, location-restricted sign-in with selfies, field records and team management for GLICO staff.

## Files (upload all of these, except firestore.rules, to GitHub Pages)

| File | Purpose |
|---|---|
| index.html | The whole app |
| manifest.json | Makes the app installable (name, colours, icons) |
| sw.js | Lets the app open offline and install properly |
| logo.png | GLICO logo shown in the header |
| icon-192.png, icon-512.png | Install icons |
| icon-maskable-192.png, icon-maskable-512.png | Android round/adaptive install icons |
| apple-touch-icon.png | iPhone home-screen icon |
| 404.html | Sends wrong links back to the app |
| .nojekyll | Tells GitHub Pages to serve the files as they are |
| firestore.rules | Database security rules (paste into Firebase, do not upload to GitHub) |

## One-time setup

1. **GitHub Pages:** put the files above in a repository, then Settings → Pages → deploy from the main branch (root). Your link will look like `https://yourname.github.io/repo-name/`.
2. **Firebase → Authentication:** Get started, then enable the **Email/Password** sign-in method. Under Settings → Authorized domains, add `yourname.github.io`.
3. **Firebase → Firestore Database:** Create database. Open the **Rules** tab, paste the contents of `firestore.rules`, and click Publish. Before publishing, change `CHANGE-THIS-SETUP-KEY` to a secret of your own.
4. **Platform owner:** open the app, tap "Platform owner setup", and create the owner account with the same setup key.
5. **Add a GLICO BRANCH:** in the Admin tab, add your first GLICO BRANCH and note its code. Share the code with staff so they can register.
6. **Add work locations** (Admin → Allowed locations), then approve Supervisors and Super Supervisors in the staff table.

## Installing on a phone or computer

Send staff the app link, then they follow the steps for their device. The app also has an **Install** button.

- **Android (Chrome):** tap **Install the app** on the login screen, or menu ⋮ → Install app.
- **iPhone / iPad:** open the link in **Safari**, tap Share → **Add to Home Screen** → Add. Open GLICO from the Home Screen and register or log in there only. Each account is tied to one phone, and Safari and the Home Screen app count as different phones.
- **Computer:** in Chrome or Edge, click the install icon in the address bar.

## Updating the app

Replace the files in GitHub. Edit `const V='atds-v28'` in `sw.js` to a new number (for example v29) so phones pick up the update.
