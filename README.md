# HealthMate – Personal Health & Wellness Tracker

HealthMate is a cross-platform mobile application developed using React Native and TypeScript. It allows users to record, manage, search, and review their daily health activities, including steps walked, calories burned, and water intake.

## Features

- View today's health activity summary
- Add daily health records
- View previous health records
- Edit existing records
- Delete health records
- Search records by date
- Form validation and error handling
- Local SQLite database storage
- Persistent data across application restarts
- Preloaded dummy health records for initial testing
- Responsive mobile user interface

## Technology Stack

| Technology | Purpose |
|---|---|
| React Native 0.88 | Cross-platform mobile application development |
| TypeScript | Type-safe application development |
| React Navigation | Screen navigation |
| React Context API | Application state management |
| @op-engineering/op-sqlite | Local SQLite database integration |
| Android Studio | Android development and testing |
| Android Emulator | Mobile application testing |
| Git | Version control |

## Application Architecture

HealthMate follows a feature-oriented architecture with an MVVM-inspired separation of responsibilities.

The main application data flow is:

```text
UI Screens
    ↓
React Context API
    ↓
Health Record Service
    ↓
SQLite Database
    ↓
health_records table
```

### Main Layers

```text
src/
├── components/        # Reusable UI components
├── screens/           # Application screens
├── theme/             # Colours, spacing and typography
├── database/          # Database setup and seed data
├── models/            # TypeScript data models
├── services/          # Database and business operations
├── context/           # Global application state
├── hooks/             # Reusable state-management hooks
└── navigation/        # Application navigation
```

## Database

HealthMate uses a local SQLite database named `HealthMate.db`.

The main table is:

```text
health_records
```

| Field | Type | Description |
|---|---|---|
| id | INTEGER | Primary key |
| date | TEXT | Health record date |
| steps | INTEGER | Number of steps walked |
| calories | INTEGER | Calories burned |
| water | INTEGER | Water intake in millilitres |

The application supports complete CRUD operations:

- **Create** – Add a health record
- **Read** – Retrieve saved health records
- **Update** – Edit an existing record
- **Delete** – Remove a health record

## Validation

The application validates health record input before saving.

Validation includes:

- Required field validation
- Numeric value validation
- Integer validation
- Negative value prevention
- Future date prevention
- Maximum value validation
- Safe integer validation

## Screens
### Dashboard

The dashboard provides a quick overview of the user's current-day health activity, including:

- Steps
- Calories
- Water intake
- Progress towards daily targets
- Recent health records

<img src="screenshots/dashboard.png" alt="HealthMate Dashboard" width="300"/>

### Health Records

The Health Records screen allows users to:

- View saved records
- Search records by date
- Edit records
- Delete records
- Add new records

<img src="screenshots/health-records.png" alt="HealthMate Health Records" width="300"/>

### Add / Edit Record

The Add/Edit screen allows users to enter:

- Date
- Steps
- Calories burned
- Water intake

The same screen is reused for both creating and editing records.

<img src="screenshots/add-record.png" alt="HealthMate Add Record" width="300"/>

<img src="screenshots/edit-record.png" alt="HealthMate Edit Record" width="300"/>

## Installation

Clone the repository:

```bash
git clone https://github.com/neharapeiris/HealthMate.git
```

Navigate into the project:

```bash
cd HealthMate
```

Install dependencies:

```bash
npm install
```

Start Metro:

```bash
npx react-native start
```

Run the Android application:

```bash
npx react-native run-android
```

## Release APK

The final release APK is available through the coursework submission Google Drive link.

[Download HealthMate Release APK](https://drive.google.com/file/d/11IHSXr2iQsI232g8i_PDJXFlj2YDugOj/view?usp=sharing)

## Testing

The application was manually tested on an Android Pixel 7 emulator using the release APK.

The following functionality was verified:

- Adding valid health records
- Required field validation
- Invalid and negative value validation
- Future date validation
- Maximum value validation
- Editing existing records
- Deleting records
- Searching records by date
- Dashboard summary updates
- Data persistence after application restart

## Version Control

Git was used throughout development to track source-code changes and maintain the project history.

The complete public source-code repository is available at:

[HealthMate GitHub Repository](https://github.com/neharapeiris/HealthMate)


## Author

**Nehara Peiris**

Developed as part of the CI6330 Mobile Application Development coursework.

**Application:** HealthMate – Personal Health & Wellness Tracker

**Platform:** Android

**Framework:** React Native

**Language:** TypeScript
