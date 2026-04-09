# Poetry Companion

Poetry Companion is a React Native iPhone app that recommends classical Chinese poems based on a user’s mood, place, weather, season, time of day, and other context. I chose this idea because it feels personal, useful, and naturally fits a mobile workflow.

## Screens

- **Context Input** — lets the user enter emotion, location, environment, weather, season, time of day, and optional date/lunar context. The screen can also use the current device location when available.
- **Match Result** — shows the recommended poem, match reason, modern explanation, confidence/popularity, and alternatives. The user can save the poem from this screen.
- **Saved Poems** — shows poems saved locally and lets the user delete them.
- **Settings** — lets the user configure the backend URL and optional OpenAI-compatible AI settings.

## Features

- Multiple screens with bottom-tab navigation and a stack flow for results.
- Meaningful user input through text fields, toggles, and a location helper.
- Local persistence for saved poems and app settings.
- Backend matching with fallback to local offline matching.
- Optional OpenAI-compatible AI mode.
- iPhone / simulator support from the Xcode workspace in `ios/`.

## How to Run

### Prerequisites

- Node.js 18+
- Xcode (for iPhone simulator or device builds on macOS)
- CocoaPods installed through the iOS workspace setup

### Install

```bash
npm install
cd ios
pod install
```

### Run in Xcode

Open `ios/PoetryCompanion.xcworkspace` in Xcode and run the `PoetryCompanion` scheme on a simulator or a connected iPhone.

### Run from the terminal

```bash
npm run bundle:ios
npm run ios
```

### Backend

The app can use the deployed backend URL in Settings:
- Backend Base URL: `https://poetry-companion-backend.onrender.com`

You can also run the backend locally:

```bash
npm run backend
```

### Optional AI setup

If you want AI recommendations, turn on AI in Settings and provide:
- AI Provider Name: `OpenAI-compatible`
- AI Base URL: `https://api.openai.com/v1`
- Model Name: `gpt-4.1-mini` or `gpt-4.1`
- API Key: a valid OpenAI API key

## Data Persistence

- Saved poems are stored locally with AsyncStorage.
- The API key is stored securely with Keychain.
- App settings persist across app restarts.

## My Reflection

For this part, the phone app development actually surprised me; the simulator and the actual app give me different results. I was talking with my professor, who gave me really good feedback on that.

When I was on the simulator, the location service was not ideal and the time service was also not working. However, as I put it on my phone, the location service works. At the same time, I spent less time than I imagined connecting my OpenAI APIs to get it to work. I thought it was going to take a longer time, but it is quite easy.

## Notes

- This project is intentionally iOS-first and was built to run from Xcode.
- If AI fails or is rate-limited, the app falls back to backend matching, then offline local matching.
