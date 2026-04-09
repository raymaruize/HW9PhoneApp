# HW9 Review

## 1. Core navigation and multiple screens — [PASS]
The app has more than two screens and uses navigation correctly. `AppNavigator` defines a bottom tab navigator plus a stack flow from `ContextInput` to `MatchResult` in [src/navigation/AppNavigator.tsx](src/navigation/AppNavigator.tsx#L1). The tabs include Input, Saved Poems, and Settings, satisfying the assignment’s multi-screen requirement.

## 2. Meaningful user input — [PASS]
The input screen accepts several useful fields: emotion, location, environment, weather, season, time of day, and optional date/lunar context in [src/screens/ContextInputScreen.tsx](src/screens/ContextInputScreen.tsx#L1). The screen validates required fields before requesting a recommendation and also supports using the current location.

## 3. Local persistence — [PASS]
Saved poems and settings persist locally. `AppStateProvider` loads and saves poems/settings through AsyncStorage and Keychain in [src/state/AppStateContext.tsx](src/state/AppStateContext.tsx#L1) and [src/storage/index.ts](src/storage/index.ts#L1). The saved poem object includes a full context snapshot, which is useful for review later.

## 4. Recommendation flow and fallback behavior — [PASS]
The recommendation flow tries AI first, then backend, then local matching in [src/services/recommendation.ts](src/services/recommendation.ts#L1). The backend request validates the response shape in [src/services/api.ts](src/services/api.ts#L1), and the result screen shows the source plus a fallback warning when needed in [src/screens/MatchResultScreen.tsx](src/screens/MatchResultScreen.tsx#L1).

## 5. UI polish and intentional design — [PASS]
The screens use consistent spacing, readable text, card layouts, and a shared color palette. The app also wraps the root with `GestureHandlerRootView` and `SafeAreaProvider` in [App.tsx](App.tsx#L1), which helps the app behave like a real mobile app instead of a web page.

## 6. Device / simulator demo readiness — [PASS]
The iOS workspace is present under `ios/`, and the project includes scripts for bundling and building in [package.json](package.json#L1). The app was also verified to run in the iPhone simulator and on a physical iPhone during development.

## 7. AI / backend error handling — [PASS]
The app handles AI and backend failures gracefully by falling back to backend matching and then local offline matching in [src/services/recommendation.ts](src/services/recommendation.ts#L1). Settings also allow the backend URL and AI credentials to be updated without exposing the API key in AsyncStorage in [src/storage/index.ts](src/storage/index.ts#L1).

## 8. Notable improvement opportunity — [WARN]
The assignment asks for a personal reflection in the README, and the current README should be finalized with the student’s own sentence about what surprised them in mobile development. See [README.md](README.md).

## 9. Submission completeness — [WARN]
The repo now includes `SPEC.md`, `REVIEW.md`, and `prompt_log.md`, but the final submission still needs the required video, portfolio link, and Google Form entry from the assignment page.
