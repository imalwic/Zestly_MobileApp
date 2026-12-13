# AI Usage Log

This project (**Zestly**, IN3210 Assignment 2, Index `234190`) was designed, implemented, and tested on a physical Android device by me (~80% own engineering, design, and testing). AI coding tools were used only in a limited supporting role (~20%) as a reference assistant for minor boilerplate, Expo SDK syntax checks, and lint/test troubleshooting.

## My Core Design & Implementation Work (~80%)

- **Architecture, Navigation & Brand Identity (`src/navigation/`, `src/app/`, `app.json`)**: Planned and structured the layered feature-based architecture (UI → custom hooks/selectors → Redux Toolkit store → storage/device services), typed React Navigation stacks (`AuthStack`, `MainTabs`, `HomeStack`, `FavouritesStack`), `mealId`-only detail routing, animated `OpeningSplash`, and the Zestly adaptive app icon/branding.
- **Authentication & Secure Persistence (`src/features/auth/`, `src/shared/services/keychain.ts`)**: Built Login and Register flows with `react-hook-form` + Zod validation, DummyJSON endpoints (`/auth/login`, `/auth/me`, `/users/add`), `expo-secure-store` token and registered-user storage, session restoration, and clean logout state resets.
- **Sri Lankan & Chinese Recipe Catalog (`api/sri-lankan-recipes.json`, `assets/meals/`, `src/features/recipes/`)**: Curated 59 recipes across 5 categories (51 Sri Lankan dishes and traditional desserts plus 8 Chinese dishes), audited and replaced mismatched dish images, configured the live public HTTPS feed via `EXPO_PUBLIC_RECIPES_API_URL`, and implemented RTK Query loading skeletons, Retry error states, and empty states.
- **Personal Notes & Photos Twist (`src/features/notes/`)**: Implemented trimmed note validation (`1–200` characters), `NoteEditorScreen`, persistent camera/gallery image saving into `note-photos/` with orphan file cleanup (`photoCleanupListener` and startup sweep), and full permission handling (`granted`, `denied`, `blocked` modal with `Open settings` and gallery fallback, `unavailable`).
- **Dark Mode Bonus, Editable Profile & Device Verification (`src/features/profile/`, `src/shared/theme/`, `eas.json`)**: Built light/dark theme tokens (`tokens.ts`), persisted Dark Mode toggle, editable user profile and avatar picker (`EditProfileModal`), standalone Android `.apk` builds via EAS, physical phone testing, and real device screenshots in `README.md`.

## Limited Areas Where AI Was Consulted (~20%)

- Checking Expo SDK 58 module syntax (`expo-secure-store`, `expo-file-system`, `expo-image-picker`) when adapting the libraries in my proposal to run in Expo Go and EAS builds.
- Helping troubleshoot ESLint v9 / React 19 hook warnings and drafting initial templates for a few repetitive Zod/Redux unit tests, which I expanded and verified locally.
- Proof-checking `README.md` formatting after completing and testing the application features.

## Cases Where I Rejected or Corrected AI Suggestions

1. **Login vs. Register password validation (`src/features/auth/schemas.ts`)**:
   - *AI suggestion*: Applied a single strict password rule (letter + digit required) across both login and registration schemas.
   - *My change*: Testing against DummyJSON (`emilys / emilyspass`) failed on login because `emilyspass` has no digits. I kept the letter + digit rule on `registerSchema`, updated `loginSchema` to require a minimum of 6 characters, and added unit tests in `schemas.test.ts`.

2. **Deprecated Expo FileSystem and ImagePicker APIs (`src/features/notes/photo.service.ts`)**:
   - *AI suggestion*: Suggested older `FileSystem.documentDirectory` and `ImagePicker.MediaTypeOptions.Images` calls that are deprecated in Expo SDK 58.
   - *My change*: Inspected the installed SDK 58 TypeScript definitions and implemented `photo.service.ts` with `Paths.document`, `Directory`, and `File`, and `mediaTypes: ['images']`, passing `npx expo-doctor` (20/20 checks).

3. **Android Detail screen image sizing (`src/features/recipes/screens/DetailsScreen.tsx`)**:
   - *AI suggestion*: Styled the recipe hero image using `width: '100%'` with `aspectRatio: 16 / 10` and no explicit height, which cropped portrait/square dish photos awkwardly on Android.
   - *My change*: Switched to explicit `4:3` pixel dimensions calculated with `useWindowDimensions()` (capped at `360px`) and made the dish photo tappable to open the full-size `contain` preview modal.
