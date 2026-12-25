# Target

A financial goals app in React Native: create a goal, record what you saved, and follow your progress. Everything stays on the device.

[Português](README.md) · **English**

![React Native](https://img.shields.io/badge/React_Native-20232A?logo=react&logoColor=61DAFB)
![Expo](https://img.shields.io/badge/Expo-000020?logo=expo&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![SQLite](https://img.shields.io/badge/SQLite-003B57?logo=sqlite&logoColor=white)

| Home | Goal | New transaction |
|:---:|:---:|:---:|
| <img src="docs/screenshots/inicio.png" width="230" alt="Home screen with the total saved and the list of goals"> | <img src="docs/screenshots/meta.png" width="230" alt="A travel goal at 58%, with its transactions"> | <img src="docs/screenshots/transacao.png" width="230" alt="Form to deposit or withdraw an amount"> |

> **Status:** finished study project, based on a Rocketseat project. The interface is in Portuguese. The images show the app open in the browser, with sample data.

## What it does

- **Goals:** a name and a target amount, which you can edit or remove.
- **Deposit and withdraw:** each transaction goes into the goal, with an optional note.
- **Progress:** how much was saved, the target amount, and the percentage.
- **Overall summary:** total, deposits, and withdrawals across all goals.
- **No account and no internet:** the data lives in a SQLite database on the device.

## Technical decisions

### The balance isn't stored, it's computed

Each goal's current amount and percentage come from a query that adds up its transactions. There is no balance field to go stale.

**The trade-off:** the sum runs again every time the screen opens. In return, deleting a transaction corrects the progress on its own.

### A withdrawal is a negative transaction

Deposits and withdrawals share the same table, and only the sign of the amount changes. The summary splits them in a single query.

**The trade-off:** two tables would make the type explicit, but every sum would have to join them.

### The database deletes the goal's transactions

The link between the tables uses `ON DELETE CASCADE`, so removing a goal removes its history.

**The trade-off:** in SQLite, this rule is off by default. So the app turns it on when it opens the database.

## Getting started

### Prerequisites

- [Node.js](https://nodejs.org/en/) 20.19 or higher
- [Android Studio](https://developer.android.com/studio) or [Xcode](https://developer.apple.com/xcode/) (iOS on macOS only)

### Installing and running

```bash
git clone https://github.com/EnzoFelyx/target.git
cd target
npm install
npm run android   # builds and opens the app on Android
npm run ios       # the same, on iOS
npm start         # development server (with the app already installed)
```

## Stack and structure

| Technology | Role in the project |
|---|---|
| React Native, Expo, and TypeScript | App foundation |
| Expo Router | File-based routes |
| expo-sqlite | Local database |
| react-native-currency-input | Amount field in reais |
| Day.js | Transaction dates |

```
src/
├── app/          # Screens: home, goal, progress, and new transaction
├── components/   # Reusable components
├── database/     # Table creation, and goal and transaction queries
├── theme/        # Colors and fonts
└── utils/        # Currency formatting and transaction types
```

## Known limits

- Transaction times are shown in UTC, not in the device's time zone.
- The form warns when the amount is zero, but still saves the transaction.
- There are no automated tests.

## Credits

Based on a [Rocketseat](https://www.rocketseat.com.br/) project.

## Author

**Enzo Felix**, software engineer focused on AI

[Portfolio](https://enzofelyx-dev.vercel.app) · [GitHub](https://github.com/EnzoFelyx) · [LinkedIn](https://www.linkedin.com/in/enzofelyx/) · [enzofelyx@gmail.com](mailto:enzofelyx@gmail.com)
