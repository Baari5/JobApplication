# Job Application Tracker

A native Expo app for recording job applications, tracking their status, and keeping a local copy on the device.

## Run the app

1. Install Node.js and the Expo Go app, or set up an iOS Simulator / Android emulator.
2. In this project folder, run `npm install`.
3. Run `npx expo start` and follow the Expo CLI instructions to open it on a device or simulator.

The project uses the Expo Router file-based navigation with TypeScript. Application data is stored as JSON in AsyncStorage; no account, server, or remote database is used.

## Project structure

- `src/app/` — list and application form routes
- `src/components/` — reusable presentation components
- `src/constants/` — shared colors and styles
- `src/context/` — shared list state and create, update, and delete actions
- `src/schemas/` — Zod form schema and cross-field rules
- `src/storage/` — AsyncStorage JSON persistence
- `src/types/` — application and form types

## Validation behavior

The form shows actionable field messages and blocks saving until the Zod schema passes. It checks the applied date against today, salary order, interview-date requirements and order, offer amount requirements, email format, whole-number fields, and note length. Interview date and offer amount are only shown for their matching status.

## Design rationale

See `../Design-Rationale.pdf` for the one-page design rationale. An editable copy is also provided as `../Design-Rationale.docx`.

## Submission items to complete on a device

Use a real phone or simulator to capture the labeled screenshots and record the required one-take walkthrough. Follow `DEVICE-SUBMISSION-CHECKLIST.md` to cover every required screenshot and video step. Native delete confirmation uses `Alert.alert`, so demonstrate that flow on iOS or Android rather than in the web preview. Push this project to your GitHub repository and submit its link with the rationale and video.
