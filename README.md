# React Native Wallet Manager Test App

A comprehensive test application for the `@theoremus/react-native-wallet-manager` library, built with Expo and expo-router.

## Features

This app provides test screens for all wallet manager functionality:

### Tab 1: Add Pass
- **Device capability check** - Test if the device supports wallet passes
- **Add pass from URL** - Add .pkpass files from URLs (iOS & Android)
- **Google Wallet integration** - Add passes via JWT token (Android only)

### Tab 2: Manage Passes
- **Check pass existence** - Verify if a pass is in the wallet (iOS only)
- **View in wallet** - Open a specific pass in the Wallet app (iOS only)
- **Remove pass** - Delete a pass from the wallet (iOS only)
- **Show pass controller** - Display a pass from a local file (iOS only)

## Setup

### Prerequisites
- Node.js and npm installed
- Xcode (for iOS development)
- Android Studio (for Android development)

### Installation

1. Clone the repository and install dependencies:
```bash
npm install
```

2. Generate native folders (required for native modules):
```bash
npx expo prebuild
```

This creates the `ios/` and `android/` folders and installs CocoaPods.

### Running the App

**Important**: This app uses native modules and cannot run on Expo Go. You must use development builds or run the native apps directly.

#### iOS
```bash
npm run ios
```

#### Android
```bash
npm run android
```

## iOS Wallet Capability Setup

To test wallet functionality on iOS, you need to:

1. Open `ios/testreactnativewalletmanager.xcworkspace` in Xcode
2. Select your project in the navigator
3. Go to "Signing & Capabilities" tab
4. Click "+ Capability" and add "Wallet"
5. Rebuild the app

## Testing the Library

### Testing on iOS

1. **Get a test .pkpass file**: You can create one at https://www.passslot.com or use a sample from Apple
2. **Add from URL**: Enter the URL to your .pkpass file in Tab 1
3. **Manage passes**: Use Tab 2 to check, view, or remove passes
   - Use the pass type identifier (e.g., `pass.com.example.ticket`)
   - Optionally add the serial number for specific passes

### Testing on Android

1. **Google Wallet JWT**: Get a JWT token from Google Wallet API
2. **Add pass**: Enter the JWT in Tab 1 and tap "Add to Google Wallet"
3. **Add from URL**: You can also add passes from URLs (opens Google Wallet)

### Sample Pass Identifiers

Common pass type identifier format:
- `pass.com.yourcompany.passname`
- Example: `pass.family.dev.walletManager`

## Library API Reference

| Method | Platform | Description |
|--------|----------|-------------|
| `canAddPasses()` | iOS & Android | Check if device supports wallet passes |
| `addPassFromUrl(url)` | iOS & Android | Add pass from a URL |
| `addPassToGoogleWallet(jwt)` | Android only | Add pass via Google Wallet API |
| `hasPass(id, serial?)` | iOS only | Check if pass exists in wallet |
| `viewInWallet(id, serial?)` | iOS only | Open pass in Wallet app |
| `removePass(id, serial?)` | iOS only | Remove pass from wallet |
| `showAddPassControllerFromFile(path)` | iOS only | Display pass from local file |

## Project Structure

```
app/
  ├── (tabs)/
  │   ├── index.tsx        # Tab 1: Add Pass screen
  │   ├── two.tsx          # Tab 2: Manage Passes screen
  │   └── _layout.tsx      # Tab navigation layout
  └── _layout.tsx          # Root layout with theme provider
components/
  └── Themed.tsx           # Theme-aware components
constants/
  └── Colors.ts            # Theme color definitions
```

## Troubleshooting

### Native module not loaded error

If you see "Native module not loaded":

**iOS:**
```bash
cd ios && pod install && cd ..
npx expo run:ios
```

**Android:**
```bash
npx expo run:android
```

### Changes not reflected

After modifying native code or adding new native modules:
```bash
npx expo prebuild --clean
```

### Build errors

Make sure you've added the Wallet capability in Xcode (iOS) or the appropriate permissions in AndroidManifest.xml (Android).

## License

MIT
