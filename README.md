# 2D0 Monorepo

A monorepo containing the desktop and mobile versions of the 2D0 todo calendar application.

## Project Structure

```
2D0/
├── apps/
│   ├── desktop/          # Tauri + Vue 3 desktop app
│   │   ├── src/          # Vue frontend
│   │   ├── src-tauri/    # Rust backend
│   │   └── package.json
│   └── mobile/           # Flutter mobile app
│       ├── lib/          # Dart source code
│       └── pubspec.yaml
├── packages/
│   ├── shared/           # Shared business logic, types, utilities
│   │   ├── src/
│   │   │   ├── types/    # TypeScript type definitions
│   │   │   └── utils/    # Utility functions (date, todo operations)
│   │   └── package.json
│   └── ui/               # Shared UI components (Vue components)
│       ├── src/
│       │   └── components/
│       └── package.json
├── calendars/            # Calendar data files (.ics)
└── package.json          # Root workspace configuration
```

## Getting Started

### Prerequisites

- Node.js and npm
- Rust (for desktop app)
- Flutter (for mobile app)

### Installation

1. Install dependencies from the root:
```bash
npm install
```

2. Build shared packages:
```bash
npm run build --workspace=packages/shared
npm run build --workspace=packages/ui
```

### Desktop App

The desktop app is built with Tauri (Rust) + Vue 3 + TypeScript.

```bash
# Development
npm run dev:desktop

# Build
npm run build:desktop

# Tauri commands
npm run tauri:desktop
```

### Mobile App

The mobile app is built with Flutter.

```bash
cd apps/mobile
flutter pub get
flutter run
```

## Shared Packages

### @2d0/shared

Contains shared business logic, types, and utilities that can be used by both desktop and mobile apps:

- **Types**: `Todo`, `Calendar`, `TaskFormData`
- **Date utilities**: Date formatting, parsing, validation
- **Todo utilities**: Sorting, filtering, grouping functions

### @2d0/ui

Contains shared Vue UI components that can be used by the desktop app. The mobile app will have its own Flutter widgets.

## Development Workflow

1. Make changes to shared packages
2. Build the shared packages: `npm run build --workspace=packages/shared`
3. Changes will be reflected in apps that depend on them

## Calendar Data

Calendar files (`.ics` format) are stored in the `calendars/` directory at the root level. Both desktop and mobile apps can access this shared data location.
