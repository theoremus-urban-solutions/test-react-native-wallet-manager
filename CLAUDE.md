# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a React Native test application built with Expo and expo-router for file-based routing. The project tests the integration of `@theoremus/react-native-wallet-manager` package. It uses React Native's New Architecture (enabled via `newArchEnabled: true` in app.json).

## Development Commands

### Initial Setup
After cloning or when native modules change:
```bash
npx expo prebuild --platform ios
npx expo prebuild --platform android
```
This generates the native `ios/` and `android/` folders required for native modules like `@theoremus/react-native-wallet-manager`.

### Starting the App
- `npm start` - Start Expo development server
- `npm run android` - Start on Android emulator/device
- `npm run ios` - Start on iOS simulator/device
- `npm run web` - Start web version

### Rebuilding Native Modules
If you add/update native modules, run:
```bash
npx expo prebuild --clean
```

### Platform Notes
- iOS requires Xcode and iOS Simulator or physical device
- Android requires Android Studio and an emulator or physical device
- Web runs in browser using react-native-web
- **Important**: This project uses native modules, so Expo Go is NOT supported. Must use development builds or prebuild.

## Architecture

### Routing (expo-router)
The app uses file-based routing with expo-router:
- `app/_layout.tsx` - Root layout with theme provider and font loading
- `app/(tabs)/_layout.tsx` - Tab navigation layout
- `app/(tabs)/index.tsx` - First tab screen
- `app/(tabs)/two.tsx` - Second tab screen
- `app/modal.tsx` - Modal screen
- `app/+not-found.tsx` - 404 screen
- `app/+html.tsx` - Custom HTML template for web

Routes are automatically generated based on file structure in the `app/` directory. Typed routes are enabled via `experiments.typedRoutes` in app.json.

### Theming
The app supports automatic light/dark mode switching:
- Theme provider in `app/_layout.tsx` uses `@react-navigation/native` themes
- `useColorScheme` hook (in `components/`) detects system theme
- `constants/Colors.ts` defines color schemes for both modes
- `components/Themed.tsx` provides theme-aware Text and View components

### Path Aliases
TypeScript is configured with the `@/*` alias that maps to the project root:
```typescript
import { Text } from '@/components/Themed';
import Colors from '@/constants/Colors';
```

### Component Structure
- `components/Themed.tsx` - Theme-aware wrapper components
- `components/useColorScheme.ts` - Theme detection hook (with web variant)
- `components/useClientOnlyValue.ts` - Client-side only value hook (with web variant)
- Platform-specific implementations use `.web.ts` suffix for web platform

### Dependencies
Key packages:
- `@theoremus/react-native-wallet-manager` (v1.2.0) - Main package being tested
- `expo-router` - File-based routing
- `react-native-reanimated` - Animations
- `react-native-worklets` - Performance optimization

## TypeScript Configuration
- Strict mode enabled
- Extends `expo/tsconfig.base`
- Path alias `@/*` configured for root imports
