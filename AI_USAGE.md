# AI Usage Log

This project (**Zestly**, IN3210 Assignment 2, Index `234190`) was designed, implemented, and tested on a physical Android device by me (~80% own work). AI coding tools were used only in a limited supporting role (~20%) as a quick reference for minor boilerplate, Expo SDK syntax checks, and lint/test troubleshooting.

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
