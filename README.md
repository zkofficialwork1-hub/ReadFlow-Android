# ReadFlow

Professional free Android PDF, DOCX and text document reader with offline reading, bookmarks, topic navigation, and Android Text-to-Speech.

## Stack

- React Native + Expo + TypeScript
- Expo Router
- Expo Document Picker and File System
- Expo SQLite for local progress, bookmarks, history, and preferences
- Android Text-to-Speech through `expo-speech`
- `react-native-pdf` for native PDF rendering in an Expo development build
- `mammoth` for DOCX text extraction

## Development

```bash
npm install
npx expo start
```

For an Android development build, use `npx expo prebuild -p android` followed by a configured Android SDK/Java environment. PDF rendering uses the native `react-native-pdf` module and is not supported by Expo Go.

## Privacy

ReadFlow stores document metadata, local URIs, reading progress, bookmarks, and preferences on-device. Documents are not uploaded to a server. OCR is intentionally reported as unavailable unless a native OCR module is added to the development build; the app never fabricates OCR text.
