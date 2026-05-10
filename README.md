# Neumorphic Scientific Calculator 🧮

A sleek, modern mobile calculator application built with **React Native** and **Expo**. This project features a stunning **3D Neumorphic (Soft UI) design** that adapts seamlessly to Light and Dark modes, complete with scientific functions and a history log.

![App Screenshot](https://res.cloudinary.com/dtbytfxzs/image/upload/v1769876490/portfolio/1769876490477-Calculator.png)

## ✨ Features

* **🎨 Adaptive Neumorphic UI:** A soft, tactile 3D interface that looks beautiful in both Light and Dark system themes.
* **📐 Scientific Mode:** Toggle between basic arithmetic and advanced functions (sin, cos, tan, log, roots, etc.) with a single tap.
* **🕒 History Log:** Tracks your calculations. Tap the clock icon to view past equations and restore them.
* **📱 Responsive Layout:** Perfectly scaled UI that works on devices of all sizes.
* **🌗 Smart Theming:** Automatically detects your device's theme (Dark/Light) and adjusts colors instantly.
* **∡ Angle Modes:** Switch between Degrees (DEG) and Radians (RAD) for trigonometry.

## 🛠️ Tech Stack

* **Framework:** [React Native](https://reactnative.dev/) (via [Expo](https://expo.dev/))
* **Language:** JavaScript / React Hooks
* **Navigation:** Expo Router
* **State Management:** React Context / Local State
* **Build Tool:** EAS (Expo Application Services)

---

## 🚀 Getting Started

Follow these instructions to run the project locally on your machine.

### Prerequisites
Make sure you have the following installed:
* [Node.js](https://nodejs.org/) (LTS version recommended)
* [Git](https://git-scm.com/)
* **Expo Go App** on your physical phone (Android/iOS) OR an Android Emulator installed.

### Installation

1.  **Clone the repository:**
    ```bash
    git clone [https://github.com/YOUR_USERNAME/Neumorphic-Calculator.git](https://github.com/YOUR_USERNAME/Neumorphic-Calculator.git)
    cd Neumorphic-Calculator
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Start the development server:**
    ```bash
    npx expo start
    ```

4.  **Run on your device:**
    * **Physical Phone:** Open the **Expo Go** app and scan the QR code displayed in the terminal.
    * **Emulator:** Press `a` in the terminal to launch on Android Emulator, or `i` for iOS Simulator (Mac only).

---

## 📦 Building the APK (Android)

To generate a standalone `.apk` file that you can install on any Android device:

1.  **Install EAS CLI:**
    ```bash
    npm install -g eas-cli
    ```

2.  **Log in to Expo:**
    ```bash
    eas login
    ```

3.  **Configure the Build:**
    ```bash
    eas build:configure
    ```

4.  **Run the Build Command:**
    ```bash
    eas build -p android --profile preview
    ```

5.  **Download:**
    Once the build finishes, the terminal will provide a direct link to download your `.apk` file.

---

## 📂 Project Structure

```text
/
├── app/                  # Screens and Navigation (Expo Router)
│   ├── index.tsx         # Main Calculator Screen
│   └── _layout.tsx       # Root Layout
├── assets/               # Images, Icons, and Splash Screens
├── components/           # Reusable UI Components
│   └── ui/
│       ├── Button.js     # Neumorphic Button Component
│       ├── Display.js    # Calculator Screen Component
│       └── History.js    # History Modal Component
├── hooks/                # Custom Logic Hooks
│   └── useCalculator.js  # Core Calculation Engine
├── theme/                # Design Tokens
│   └── colors.js         # Light/Dark Color Palettes
├── utils/                # Helper Functions
│   └── logic.js          # Pure Math Logic
└── app.json              # Expo Configuration

```

## 🤝 Contributing
Contributions are welcome! If you have suggestions for new features or bug fixes:
* Fork the repo.
* Create a new branch (git checkout -b feature-name).
* Commit your changes.
* Push to the branch and open a Pull Request.

## 📄 License
This project is open-source and available under the MIT License.
