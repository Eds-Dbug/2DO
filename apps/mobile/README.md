# 2D0 Mobile App

Flutter mobile application for the 2D0 todo calendar app.

## Setup

1. Make sure Flutter is installed: `flutter --version`
2. Get dependencies: `flutter pub get`
3. Run the app: `flutter run`

## Project Structure

```
apps/mobile/
├── lib/
│   ├── main.dart
│   ├── models/          # Shared types from @2d0/shared
│   ├── screens/         # App screens
│   ├── widgets/         # Reusable UI components
│   └── services/       # Business logic
└── pubspec.yaml
```

## Shared Code

This app will share business logic and types with the desktop app through the `@2d0/shared` package. The shared package contains:
- Type definitions (Todo, Calendar, etc.)
- Utility functions (date formatting, todo sorting, etc.)

UI components will be platform-specific (Flutter widgets vs Vue components).

