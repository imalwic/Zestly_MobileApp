# AI Usage Log

This document records how AI coding assistants were used alongside my own design, implementation, and device testing while building **Zestly** (IN3210 Assignment 2, Index `234190`), as well as concrete cases where I changed or corrected AI-generated suggestions.

## How AI Was Used (Assistant Tasks)

I designed the app architecture, navigation flow, state/persistence boundaries, theme tokens, and 12 UI screens in my initial project proposal, and built/tested the application on an Android device. I used AI tools strictly as a coding assistant for:

- Drafting repetitive TypeScript boilerplate for Redux Toolkit slices, RTK Query endpoint definitions, and Zod schemas based on my planned data models.
- Looking up Expo SDK 58 module syntax (`expo-secure-store`, `expo-file-system`, `expo-image-picker`) when adapting bare React Native CLI libraries to run smoothly in Expo Go and EAS builds.
- Assisting with starter Jest unit test structure (`11 suites, 34 tests`) and resolving React 19 / ESLint strict hook warnings.

## Real Cases Where I Reviewed and Corrected AI Output

1. **Login password validation breaking DummyJSON demo credentials (`schemas.ts`)**:
   - *AI suggestion*: Reused one strict password validation rule (requiring at least one letter and one digit) for both registration and login forms.
   - *My correction*: When testing against DummyJSON (`emilys / emilyspass`), `emilyspass` was rejected on the Login screen because it contains no digits. I split the schemas so `registerSchema` enforces letter + digit while `loginSchema` checks a minimum of 6 characters, and verified both in `src/features/auth/__tests__/schemas.test.ts`.

2. **Deprecated Expo FileSystem / ImagePicker / Splash APIs (`photo.service.ts`, `app.json`)**:
   - *AI suggestion*: Initially produced older `FileSystem.documentDirectory`, `ImagePicker.MediaTypeOptions.Images`, and a top-level `splash` field in `app.json`, which triggered warnings in `npx expo-doctor`.
   - *My correction*: Checked the installed SDK 58 `.d.ts` definitions in `node_modules/`, updated `photo.service.ts` and `profilePhoto.service.ts` to use `Paths.document`, `Directory`, and `File`, switched to `mediaTypes: ['images']`, and moved splash configuration into the `expo-splash-screen` plugin so `expo-doctor` passes 20/20 checks.

3. **Supporting real login for newly registered users & cleaning auth UI (`useLoginForm.ts`, `LoginScreen.tsx`)**:
   - *AI suggestion*: Initially treated registration purely as a one-way mock with a permanent `"Demo user: emilys / emilyspass"` footer banner on the Login screen.
   - *My correction*: To make the user flow feel complete and avoid hardcoded mock hints on screen, I removed the demo helper banners/placeholders from the Login and Register screens and added secure local credential persistence in `expo-secure-store` (`keychain.ts`) so newly registered users can immediately sign in and restore their session.

4. **Replacing mismatched recipe thumbnails & fixing Android Detail image sizing (`sriLankanMeals.ts`, `DetailsScreen.tsx`)**:
   - *AI suggestion*: Reused generic/mismatched dish thumbnails across several Sri Lankan recipes and styled the `DetailsScreen` hero `<Image>` using `width: '100%'` with `aspectRatio: 16 / 10` and no explicit height.
   - *My correction*: After auditing every dish photo and testing the installed APK on my Android phone, I replaced mismatched photos with accurate Sri Lankan dish images, updated `DetailsScreen` to compute explicit pixel `width` and `height` (`4:3`, capped at `360px`) via `useWindowDimensions()`, and made the hero dish image tappable for a full-screen `contain` preview.
