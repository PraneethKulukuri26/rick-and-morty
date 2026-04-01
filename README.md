# Rick and Morty Explorer - React Native (CLI)

A premium, production-ready mobile application built for the **Rick and Morty Internship Task**. This app demonstrates advanced React Native capabilities, including state persistence, infinite scrolling, offline handling, and smooth UI performance.

## 📱 Visuals

| Home Screen | Character Details | Favorites Screen |
| :---: | :---: | :---: |
| ![Home](assets/screenshots/home.png) | ![Details](assets/screenshots/details.png) | ![Favorites](assets/screenshots/favorites.png) |

---

## 🚀 Key Features

### 🔍 Advanced Search
- **Debounced Interaction**: Implemented a custom `useDebounce` hook to delay API calls while typing, reducing network traffic and ensuring a smooth user experience.
- **Live Filtering**: State-driven character filtering using Redux Toolkit.

### 📜 Infinite Scroll Pagination
- **On-Demand Fetching**: Uses the `onEndReached` callback in `FlatList` to automatically fetch the next page of characters as the user scrolls.
- **Efficient Recycling**: Configured with `getItemLayout` and `windowSize={21}` to maintain a stable 60fps frame rate even as the list grows to hundreds of items.

### ❤️ Favorites & Persistence
- **One-Tap Save**: Users can toggle characters in/out of their favorites list from the details screen or the main list.
- **Redux Persist**: Integrated with `AsyncStorage` to ensure that favorites and the character list are restored instantly when the app is restarted.

### 📡 Offline & Lifecycle Handling
- **Network Awareness**: Uses `@react-native-community/netinfo` to show a "No Internet" banner, indicating that the user is browsing cached data.
- **Smart Refresh**: Detects when the app foregrounds after being in the background for more than 5 minutes and suggests a data refresh.

---

## 🛠️ Tech Stack

- **Core**: React Native CLI (No Expo)
- **Language**: TypeScript (Full type safety)
- **State Management**: Redux Toolkit (Slices & Thunks)
- **Persistence**: Redux Persist + AsyncStorage
- **Navigation**: React Navigation v7 (Nested Stack/Tab Navigators)
- **Icons**: React Native Vector Icons (Ionicons)
- **API**: Axios with custom client configuration

---

## 📂 File Structure

```
src/
├── api/             # Axios API client and endpoints
├── components/      # Reusable UI components (CharacterCard, SearchBar, etc.)
├── hooks/           # Custom React hooks (useDebounce, useAppState)
├── navigation/      # Navigation config and TypeScript route definitions
├── screens/         # Main application screens (Home, Favorites, Profile)
├── store/           # Redux store configuration and slices
└── types/           # TypeScript interfaces for API models and State
```

---

## ⚙️ Environment Setup

### Prerequisites
1. **Node.js** (v18 or newer recommended)
2. **JDK 17** (Required for React Native 0.73+)
3. **Android Studio**:
   - Install Android SDK, Android SDK Platform, and Android Virtual Device.
   - Set up `ANDROID_HOME` environment variables.

### 📱 Emulator Setup
1. Open Android Studio → **Device Manager**.
2. Create a Virtual Device (e.g., Pixel 7) with **System Image: API 34+**.
3. Launch the emulator before running the build command.

---

## 🏃 Building the App

Follow these steps to get the project running locally:

1. **Clone the project**:
   ```bash
   git clone <repository-url>
   cd ReactNativeTask
   ```

2. **Install Dependencies**:
   ```bash
   npm install
   ```

3. **Start Metro Bundler**:
   ```bash
   npm start
   ```

4. **Run on Android**:
   (In a new terminal window)
   ```bash
   npm run android
   ```

---

## 👨‍💻 Developer Profile - K. Praneeth

- **Email**: praneethkulukuri@gmail.com
- **LinkedIn**: [praneeth-kulukuri](https://www.linkedin.com/in/praneeth-kulukuri/)
- **GitHub**: [PraneethKulukuri26](https://github.com/PraneethKulukuri26)

---
*Developed as part of an Internship Technical Assessment.*
