# AI Usage Log

This document records how AI tools were used while building **Zestly** and concrete cases where AI-generated code or plans were reviewed and corrected.

## Areas Where AI Was Used

- Bootstrapping the Expo SDK 58 TypeScript workspace, ESLint 9 flat config, Prettier, and Jest (`jest-expo`) setup.
- Implementing the theme token system, reusable UI primitives (`src/shared/ui/`), animated opening splash screen, and feature-based slices/RTK Query APIs.
- Building the personal notes/photos twist, permission handling, editable user profile with avatar persistence, and Sri Lankan recipe & dessert catalog.
- Writing 11 Jest test suites (34 unit tests) covering Zod schemas, Redux slices, permission mapping, photo cleanup, recipe mappers, Sri Lankan recipes, registered auth persistence, profile editing, and `redux-persist` configuration.

## Real Cases Where AI Output Was Corrected

1. **Login password rule vs. DummyJSON demo credentials (`emilyspass`)**:
   - *Initial issue*: A uniform password rule requiring both a letter and a digit on both Login and Register schemas would have rejected the DummyJSON demo password `emilyspass` (which contains no digit) on the Login screen.
   - *Correction*: Kept the letter + digit requirement on `registerSchema` (and unit-tested it in `schemas.test.ts`), while validating `loginSchema` with a minimum length of 6 characters so `emilys / emilyspass` logs in cleanly.

2. **Expo SDK 58 `expo-file-system`, `expo-image-picker`, and `expo-splash-screen` API changes**:
   - *Initial assumption*: Older tutorials use `FileSystem.documentDirectory`, `ImagePicker.MediaTypeOptions.Images`, and a top-level `splash` key in `app.json`, all of which are deprecated or disallowed in Expo SDK 58 (`expo-doctor` caught the `splash` schema error).
   - *Correction*: Inspected the installed TypeScript definitions in `node_modules/` and implemented `photo.service.ts` / `profilePhoto.service.ts` with `Paths.document`, `Directory`, and `File`, used `mediaTypes: ['images']` for `expo-image-picker`, and configured the `expo-splash-screen` plugin in `app.json` so `expo-doctor` passes 20/20 checks.

3. **React 19 ESLint hooks rules (`react-hooks/set-state-in-effect` and `react-hooks/refs`)**:
   - *Initial code*: Using `useEffect` to reset `selectedCategory` in `useMealsByCategory`, and accessing `useRef(new Animated.Value(0)).current` during render in `OpeningSplash.tsx`, triggered React 19 ESLint errors.
   - *Correction*: Replaced the category reset effect with a derived `useMemo` value (`activeCategory`) and switched `OpeningSplash.tsx` animated values to lazy `useState(() => new Animated.Value(...))`, bringing ESLint to 0 errors.

4. **Android Fabric `<Image>` sizing in `DetailsScreen.tsx`**:
   - *Initial code*: Used `width: '100%'` with `aspectRatio: 16 / 10` inside a `ScrollView` without explicit pixel height, which risked layout clipping/over-cropping portrait and square dish photos on Android.
   - *Correction*: Computed explicit numeric `width` and `height` (`4:3`, capped at `360px`) from `useWindowDimensions()`, keyed `<Image>` by `meal.id`, and wired hero image press to the full-size `contain` preview modal.
