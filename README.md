<p align="center">
  <img src="assets/logo.png" alt="Little Lemon" width="320" />
</p>

<p align="center">
  A food ordering app for <b>Little Lemon</b>, a family-owned Mediterranean bistro in Sydney 🇦🇺.<br/>
  Browse the menu, search and filter dishes, and manage your profile.
</p>

<p align="center">
  <img alt="Expo SDK 58" src="https://img.shields.io/badge/Expo-SDK%2058-000020?logo=expo&logoColor=white" />
  <img alt="React Native 0.88" src="https://img.shields.io/badge/React%20Native-0.88-61DAFB?logo=react&logoColor=black" />
  <img alt="Platforms" src="https://img.shields.io/badge/platform-iOS%20%7C%20Android-495E57" />
  <img alt="Language" src="https://img.shields.io/badge/language-JavaScript-F4CE14?logo=javascript&logoColor=black" />
</p>

---

## Table of contents

- [About](#about)
- [Screenshots](#screenshots)
- [Features](#features)
- [Tech stack](#tech-stack)
- [Getting started](#getting-started)
- [Project structure](#project-structure)
- [Architecture](#architecture)
- [Design system](#design-system)
- [Known limitations](#known-limitations)
- [Credits](#credits)
- [License](#license)

## About

Little Lemon is a charming neighbourhood bistro that serves simple food and classic cocktails in a lively but casual environment. This app lets customers explore the menu and order for delivery.

The menu is downloaded once from a remote JSON API, stored in a local SQLite database, and served from the database on every launch after that, so the app also works offline.

## Screenshots

<table>
  <tr>
    <td align="center"><img src="docs/screenshots/splash.jpg" alt="Splash screen" width="240" /><br /><sub><b>Splash</b></sub></td>
    <td align="center"><img src="docs/screenshots/login.png" alt="Log in screen" width="240" /><br /><sub><b>Log in</b></sub></td>
    <td align="center"><img src="docs/screenshots/signup.png" alt="Sign up screen with live password checklist" width="240" /><br /><sub><b>Sign up</b></sub></td>
  </tr>
  <tr>
    <td align="center"><img src="docs/screenshots/home.png" alt="Home screen with menu" width="240" /><br /><sub><b>Home</b></sub></td>
    <td align="center"><img src="docs/screenshots/profile.png" alt="Profile screen" width="240" /><br /><sub><b>Profile</b></sub></td>
    <td></td>
  </tr>
</table>

## Features

**Onboarding and account**
- Animated splash screen that checks the saved session and opens Login or Home
- Sign up (first name, last name, email, password, confirm password) and log in with email and password
- Live form validation with a password-rules checklist and show/hide password toggle
- Profile page: upload, change or remove a profile photo (initials are shown when there is no photo), edit name and phone number, email notification preferences, and Save / Discard changes. The email address cannot be changed.

**Menu**
- Hero banner with an auto-playing, swipeable, infinitely looping carousel of dish photos
- Search dishes by name (debounced) and filter by one or more categories
- Dish details page with a large photo, category, description and price
- Menu stored in SQLite (`little_lemon` database, `menu` table); network is only used when the database is empty
- Images cached on the device (memory and disk) and prefetched in the background

**Appearance**
- Light, Dark and System themes; System follows the phone's setting live
- Brand typography and colors from the Little Lemon style guide

## Tech stack

| Area | Library |
|---|---|
| Framework | [Expo](https://expo.dev) SDK 58, React Native 0.88, React 19 |
| Navigation | [Expo Router](https://docs.expo.dev/router/introduction/) (file-based, protected routes) |
| Local database | [expo-sqlite](https://docs.expo.dev/versions/latest/sdk/sqlite/) |
| Secure storage | [expo-secure-store](https://docs.expo.dev/versions/latest/sdk/securestore/) |
| Images | [expo-image](https://docs.expo.dev/versions/latest/sdk/image/) (caching), [expo-image-picker](https://docs.expo.dev/versions/latest/sdk/imagepicker/), [expo-file-system](https://docs.expo.dev/versions/latest/sdk/filesystem/) |
| Fonts and icons | [expo-font](https://docs.expo.dev/versions/latest/sdk/font/), [@expo/vector-icons](https://icons.expo.fyi) (Ionicons) |
| Splash | [expo-splash-screen](https://docs.expo.dev/versions/latest/sdk/splash-screen/) |

## Getting started

### Prerequisites

- [Node.js](https://nodejs.org) (current LTS release) and npm
- One of the following to run the app:
  - **[Expo Go](https://expo.dev/go)** on your phone (quickest way to try the app)
  - **Xcode** (macOS) for the iOS Simulator, or **Android Studio** for the Android Emulator

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/tahsinjawad/little-lemon.git
cd little-lemon

# 2. Install dependencies
npm install

# 3. Start the development server
npx expo start
```

Then scan the QR code with Expo Go (Android) or the Camera app (iOS), or press `i` / `a` to open a simulator.

### Development build (optional)

Expo Go shows its own splash screen. To see the custom native splash screen and app icon, run a development build:

```bash
npx expo run:ios       # requires Xcode
npx expo run:android   # requires Android Studio
```

### First run

There are no demo accounts. Tap **Sign up** to create an account; it is stored on your device only. After that you can log out and log in again with the same email and password.

### Useful commands

| Command | Description |
|---|---|
| `npx expo start` | Start the development server |
| `npx expo start -c` | Start with a cleared cache (use after changing fonts, assets or `app.json`) |
| `npx expo install --check` | Check that installed packages match Expo SDK 58 |
| `npx expo-doctor` | Diagnose project configuration issues |

## Project structure

```
little-lemon/
├── app.json                      # Expo config: name, icons, splash, plugins
├── package.json
├── assets/
│   ├── fonts/                    # Karla and Markazi Text (all weights used)
│   ├── logo.png                  # Horizontal logo (headers)
│   ├── logo-vertical.png         # Stacked logo (splash)
│   ├── splash-bg.png             # Splash background photo
│   └── icon.png, android-icon-*  # App icons
├── docs/
│   └── screenshots/              # Images used in this README
└── src/
    ├── app/                      # Screens (Expo Router: every file is a route)
    │   ├── _layout.js            # Providers, fonts, animated splash, auth guard
    │   ├── (auth)/               # Shown only when logged out
    │   │   ├── login.js
    │   │   └── signup.js
    │   └── (app)/                # Shown only when logged in
    │       ├── _layout.js        # Opens the SQLite database
    │       ├── index.js          # Home: hero, categories, menu list
    │       ├── profile.js        # Profile, notifications, theme, log out
    │       └── menu/[id].js      # Dish details
    ├── api/
    │   └── menuApi.js            # Menu download, image URLs, image prefetch
    ├── database/
    │   └── menuDatabase.js       # SQLite: create table, save, search and filter
    ├── components/               # Reusable UI
    │   ├── Button.js, TextField.js, Checkbox.js, Avatar.js
    │   ├── BrandHeader.js, PasswordChecklist.js
    │   └── menu/                 # HeroBanner, HeroCarousel, CategoryFilters, MenuItem
    ├── context/
    │   ├── AuthContext.js        # Session, sign up, log in, profile updates
    │   └── ThemeContext.js       # Light / Dark / System, useThemedStyles()
    ├── hooks/
    │   ├── useMenu.js            # Load menu (database or network), search, filter
    │   ├── useFormValidation.js  # Live validation, dirty state, reset
    │   └── useDebounce.js
    ├── storage/                  # Device storage: session, theme, profile photo
    ├── theme/                    # colors.js, typography.js
    └── utils/
        └── validation.js         # Email, password, phone and form rules
```

## Architecture

```
Screen (src/app)  ──►  Hook (useMenu)  ──►  API (menuApi)        remote JSON
                                       └─►  Database (menuDatabase)  SQLite
```

- **Screens** only compose components and call hooks; they never call `fetch` or SQL directly.
- **Menu loading:** on start, `useMenu` counts the rows in the `menu` table. If it is empty, the menu is fetched from the API and saved in one transaction; otherwise the database is used and no network request is made. Search and category filters are SQL queries.
- **Routing:** `Stack.Protected` in `src/app/_layout.js` shows `(auth)` or `(app)` depending on the session, so login, sign up and log out redirect automatically.
- **Theming:** every component builds its styles with `useThemedStyles(createStyles)`, so all screens support light and dark mode.

## Design system

Colors and typography follow the Little Lemon style guide; sizes were measured from the home page design.

| Color | Hex | Use |
|---|---|---|
| Green | `#495E57` | Primary, hero, links |
| Yellow | `#F4CE14` | Primary, buttons, titles |
| Salmon | `#EE9972` | Secondary |
| Peach | `#FBDABB` | Secondary |
| Light gray | `#EDEFEE` | Highlight, inputs, chips |
| Dark gray | `#333333` | Highlight, body text |

| Style | Font | Size |
|---|---|---|
| Display title | Markazi Text Medium | 64 |
| Sub-title | Markazi Text Regular | 40 |
| Lead text | Karla Medium | 18 |
| Section title | Karla ExtraBold, uppercase | 20 |
| Categories / buttons | Karla Bold | 16 to 18 |
| Card title | Karla Bold | 18 |
| Paragraph | Karla Regular | 16 |
| Highlight (price) | Karla Medium | 18 |

## Known limitations

- **Local-only accounts:** sign up and log in are stored on the device with `expo-secure-store`; there is no backend yet. Only one account is kept per device. `src/storage/authStorage.js` is the single place to replace with real API calls.
- **Menu updates:** the menu is downloaded only once. To load a newer menu while testing, delete the app (or its data) and open it again.
- **Missing image:** the API lists `lemonDessert.jpg`, which does not exist on the image server, so that dish shows an "image not available" placeholder until the backend fixes the file name.
- **Grilled Fish image:** `grilledFish.jpg` on the image server is an all-black image, so that dish appears black until the backend replaces the file.
- **Web:** the app targets iOS and Android only.

## Credits

- Menu data and images: [Meta Mobile Developer course – Working With Data API](https://github.com/Meta-Mobile-Developer-PC/Working-With-Data-API)
- Brand, logo and style guide: Little Lemon style guide (Meta Mobile Developer capstone)
- Fonts: [Karla](https://fonts.google.com/specimen/Karla) and [Markazi Text](https://fonts.google.com/specimen/Markazi+Text), SIL Open Font License

## License

Released under the MIT License. See [LICENSE](LICENSE).
