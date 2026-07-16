# ECE ExamCare Mobile

React Native rewrite of the original `ece_examcare_prototype.html` prototype for Android and iOS.

## Structure

- `App.js` wires the native navigation stack.
- `src/screens/` contains separated screens for login, account creation, dashboard, reports, missing mark submission, and settings.
- `src/components/` contains reusable mobile UI components.
- `src/data/mockData.js` keeps the prototype data in one place.
- `src/styles/theme.js` keeps shared colors, spacing, radius, and shadow tokens.

## Run

Install dependencies, then start Expo:

```bash
npm install
npm start
```

Use the Expo QR code for a device, or run:

```bash
npm run android
npm run ios
```

The iOS command requires macOS with Xcode or a connected iOS build target.
