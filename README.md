# Zestly

**Discover Sri Lankan recipes. Save favourites. Make every dish yours with notes and photos.**

Built for **IN3210 Mobile Applications Development — Assignment 2: Build Your Own Discovery App** (Index: `234190`, evolved from the initial CookNote proposal).

- **Domain (last digit `0`)**: Food & Recipes — authentic Sri Lankan dishes & Sri Lankan desserts (`Rice & Curry`, `Kottu & Roti`, `Hoppers & Breakfast`, `Desserts & Sweets`) plus a `Chinese` favourites category
- **Twist (second-last digit `9`)**: Personal notes & dish photos (camera or gallery) attached to any favourite recipe, persisted across restarts, editable/removable, with full permission handling (granted, denied, blocked, unavailable)
- **Bonus (+5)**: Dark mode toggle in Profile, remembered across restarts
- **Authentication**: [DummyJSON](https://dummyjson.com/docs/auth) (`POST /auth/login`, `GET /auth/me`, simulated `POST /users/add`)

> **Authentication note:** Use the DummyJSON demo account **`emilys` / `emilyspass`** to log in via `POST /auth/login` + `GET /auth/me`, or create a new account on the **Register** screen (`POST /users/add` simulated API + secure local credential storage in `expo-secure-store`) and sign in immediately with your newly created credentials.

---

## API Choice & Sri Lankan Recipes Justification

As allowed by the assignment (*"You may use a different free API in the same domain if you justify it in your README"*), **Zestly** features 51 authentic **Sri Lankan recipes & Sri Lankan desserts** (such as *Chicken & Mutton Kottu Roti*, *Polos Curry*, *Jaffna Mutton Curry*, *Cashew Curry*, *Beetroot Curry*, *Wambatu Moju*, *Crab Curry*, *Devilled Chicken*, *Roast Paan & Seeni Sambol*, *Isso Wade*, *Kiribath*, *Pittu*, *Thosai*, *Egg Hoppers*, *Kola Kenda*, *Watalappan*, *Kalu Dodol*, *Konda Kevum*, *Aluwa*, *Kiri Toffee*, *Bibikkan*, *Thala Guli*, *Aasmi*, *Pani Pol Pancakes*, and *Kokis*) alongside 8 **Chinese** favourites (*Chicken Fried Rice*, *Sweet and Sour Chicken*, *Beef and Broccoli Stir-Fry*, *Beef Lo Mein*, *Kung Po Prawns*, *Orange Chicken*, *Egg Drop Soup*, *Spring Rolls*).

TheMealDB's free API (`filter.php?a=Sri Lankan` / `search.php?s=kottu`) currently returns `meals: null` for Sri Lankan dishes, so we provide a structured Sri Lankan JSON dataset in [`api/sri-lankan-recipes.json`](api/sri-lankan-recipes.json) (with bundled dish thumbnails in `assets/meals/`).

- **Default (Zero-config Expo Go)**: Uses the local Sri Lankan dataset via RTK Query (`mealApi.ts`).
- **Live Public HTTP API Mode (Configured via `.env`)**: Fetches Sri Lankan recipes from this repository's public GitHub raw endpoint:

```bash
EXPO_PUBLIC_RECIPES_API_URL=https://raw.githubusercontent.com/imalwic/Zestly_MobileApp/main/api/sri-lankan-recipes.json
```

When `EXPO_PUBLIC_RECIPES_API_URL` is set, RTK Query fetches recipes over HTTPS via `fetchBaseQuery`, exercising live network loading skeletons, offline error states with **Retry**, and empty states.

---

## Running in Expo Go

This project uses **Expo SDK 58** with Expo Go-compatible modules so it runs directly on Android/iOS via **Expo Go**.

### Prerequisites

- Node.js 18+ (tested with Node v22)
- **Expo Go** installed on Android or iOS

### Setup & Launch

```bash
# 1. Install dependencies
npm install

# 2. Start the Expo dev server
npx expo start
```

Scan the QR code in the terminal using **Expo Go** (Android) or the Camera app (iOS).

### Standalone Android APK Build & Download

- **Download Prebuilt APK (v1.0.0):**
  - [Zestly v1.0.0 Android APK (EAS Artifact)](https://expo.dev/artifacts/eas/XAG2jx2U5qkTTcIFXKkgQG-kTGCf7unSpUOGxpHBd_s.apk)
  - [GitHub Releases (`v1.0.0`)](https://github.com/imalwic/Zestly_MobileApp/releases/tag/v1.0.0)

```bash
npx eas-cli@latest login
npx eas-cli@latest build --platform android --profile preview
```

### Quality & Test Commands

```bash
npm test            # Run Jest unit tests (11 suites, 34 tests)
npm run typecheck   # TypeScript strict check (npx tsc --noEmit)
npm run lint        # ESLint check (0 errors)
```

---

## Architecture Overview

Zestly separates UI, state, and native/storage services into distinct layers:

1. **UI Layer (`src/features/*/screens`, `src/features/*/components`, `src/shared/ui`)**: Presentational screens and reusable theme-aware components (`BrandLogo`, `Button`, `TextField`, `Card`, `Chip`, `MealCard`, `EmptyState`, `ErrorState`, `Skeleton`, `UserAvatar`, `Icon`). Screens never call `fetch`, `AsyncStorage`, or `SecureStore` directly.
2. **Hooks & Selectors (`src/features/*/hooks`, `selectors.ts`)**: Custom hooks (`useAuthSession`, `useLoginForm`, `useRegisterForm`, `useMealsByCategory`, `useMealDetails`, `useToggleFavourite`, `useNotePhoto`, `useEditProfileForm`) connect screens to Redux state and services.
3. **Redux Toolkit Store (`src/app/store.ts`)**:
   - **RTK Query** (`authApi`, `mealApi`) for server data, caching, loading/error flags, and `refetch` retries.
   - **Slices** (`authSlice`, `favouritesSlice`, `notesSlice`, `settingsSlice`) for client-owned state.
   - **Listener Middleware** (`photoCleanupListener`) for automatic deletion of unreferenced dish photo files.
4. **Services (`src/shared/services`, `src/features/notes/photo.service.ts`, `permissions.ts`, `src/features/profile/profilePhoto.service.ts`)**:
   - `keychain.ts`: Wraps `expo-secure-store` (Android Keystore / iOS Keychain) for the auth token only.
   - `storage.ts`: Wraps `@react-native-async-storage/async-storage` for `redux-persist`.
   - `photo.service.ts` & `profilePhoto.service.ts`: Copy picked photos into app documents (`note-photos/` and `profile-photos/`) via `expo-file-system` and sweep orphaned files on startup.

### Folder Structure

```text
api/                  sri-lankan-recipes.json (public JSON dataset)
assets/meals/         Optimized Sri Lankan dish & dessert photos
src/
  app/                store.ts, rootReducer.ts, hooks.ts, __tests__/
  navigation/         RootNavigator, OpeningSplash, AuthStack, MainTabs, HomeStack, FavouritesStack, types.ts
  features/
    auth/             screens/, hooks/, api/authApi.ts, authSlice.ts, selectors.ts, schemas.ts, __tests__/
    recipes/          data/sriLankanMeals.ts, screens/, hooks/, api/mealApi.ts, mappers.ts, mealThumbnails.ts, types.ts, __tests__/
    favourites/       screens/, hooks/, favouritesSlice.ts, selectors.ts, __tests__/
    notes/            screens/, components/, hooks/, notesSlice.ts, photo.service.ts, permissions.ts, noteSchema.ts, __tests__/
    profile/          screens/, components/, hooks/, settingsSlice.ts, profilePhoto.service.ts, profileSchema.ts, __tests__/
  shared/
    theme/            tokens.ts, ThemeProvider.tsx, useTheme.ts
    ui/               BrandLogo, Button, TextField, Card, Chip, MealCard, EmptyState, ErrorState, Skeleton, UserAvatar, Icon
    services/         keychain.ts, storage.ts
e2e/                  Maestro flows (login.yaml, favourite-note.yaml)
```

---

## State Management Choice

Server data (`login`, `getMe`, `register`, `categories`, `mealsByCategory`, `mealById`) is managed by **RTK Query**, which eliminates boilerplate thunks and provides built-in caching, `isLoading` / `isError` states, and `refetch()` for retry buttons. Client-owned state (`auth`, `favourites`, `notes`, `settings`) lives in pure **Redux Toolkit** slices that are straightforward to unit-test.

Only `['favourites', 'notes', 'settings']` are persisted via an explicit `redux-persist` whitelist. The auth session (`auth`) and RTK Query caches are never persisted to AsyncStorage.

---

## Key Decisions

1. **Expo Go-compatible native abstractions**: Running directly in **Expo Go** requires Expo SDK modules rather than custom native CLI packages (`react-native-keychain`, `react-native-mmkv`, `react-native-image-picker`, `react-native-fs`, `react-native-permissions`). We wrapped Expo SDK equivalents behind clean service boundaries (`expo-secure-store` for hardware-backed token storage, `AsyncStorage` for persisted Redux slices, `expo-image-picker` + `Linking.openSettings()` for camera/gallery and permissions, `expo-file-system` for copying photos into app documents, and `@expo/vector-icons/Feather` for Feather icons) without sacrificing any requirement or layer boundary.
2. **Token isolation (`expo-secure-store` vs `AsyncStorage`)**: The DummyJSON `accessToken` is stored exclusively in `expo-secure-store` (Android Keystore / iOS Keychain) and injected in RTK Query's `prepareHeaders`. Favourites, personal notes, dark mode, and custom profile edits (`profileOverride`) are persisted via `redux-persist` with an allow-list (`whitelist: ['favourites', 'notes', 'settings']`). Logging out clears the SecureStore token and resets `authSlice` + RTK Query caches while preserving saved favourites and notes on device.
3. **`mealId`-only navigation & orphan photo cleanup**: `Details` accepts only `{ mealId: string }` and fetches its own detail data via `useGetMealByIdQuery(mealId)`, handling loading, error-with-retry, and `null` recipe states gracefully. When a favourite with a note or photo is removed (after confirmation), `notesSlice` clears `byMealId[mealId]` on `removeFavourite`, and `photoCleanupListener` plus `PersistGate.onBeforeLift` (`sweepOrphanPhotos`) ensure no unreferenced image files remain on disk.
4. **Sri Lankan recipes & desserts dataset**: Since TheMealDB lacks Sri Lankan dishes, Zestly serves an authentic Sri Lankan catalog (`Rice & Curry`, `Kottu & Roti`, `Hoppers & Breakfast`, `Desserts & Sweets`) structured in [`api/sri-lankan-recipes.json`](api/sri-lankan-recipes.json) with optional `EXPO_PUBLIC_RECIPES_API_URL` remote loading via RTK Query.

---

## Screenshots

| Login | Register | Home | Details (Twist: Note & Photo) |
| :---: | :---: | :---: | :---: |
| <img src="docs/screenshots/login.jpg" width="210" alt="Login Screen" /> | <img src="docs/screenshots/register.jpg" width="210" alt="Register Screen" /> | <img src="docs/screenshots/home.jpg" width="210" alt="Home Screen" /> | <img src="docs/screenshots/details.jpg" width="210" alt="Details Screen with Note and Photo" /> |

| Note & Photo Editor (Twist) | Favourites | Profile & Dark Mode | Edit Profile |
| :---: | :---: | :---: | :---: |
| <img src="docs/screenshots/note-editor.jpg" width="210" alt="Note and Photo Editor" /> | <img src="docs/screenshots/favourites.jpg" width="210" alt="Favourites Screen" /> | <img src="docs/screenshots/profile.jpg" width="210" alt="Profile Screen" /> | <img src="docs/screenshots/edit-profile.jpg" width="210" alt="Edit Profile Modal" /> |
