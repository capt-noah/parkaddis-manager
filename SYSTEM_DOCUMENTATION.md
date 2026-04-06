# ParkAddis Manager - System Documentation

## 1. System Overview
**ParkAddis Manager** is a high-fidelity mobile application built with **React Native** and **Expo**, designed for terminal administrators to manage parking operations efficiently. The system provides real-time tracking of parking occupancy, automated QR-based check-ins/check-outs, and comprehensive facility management tools.

---

## 2. Technology Stack
- **Framework:** [Expo](https://expo.dev/) (React Native)
- **Navigation:** [Expo Router](https://docs.expo.dev/router/introduction/) (File-based routing)
- **Styling:** [NativeWind](https://www.nativewind.dev/) (Tailwind CSS for React Native)
- **Icons:** [Lucide React Native](https://lucide.dev/guide/packages/lucide-react-native)
- **Animations:** [React Native Reanimated](https://docs.swmansion.com/react-native-reanimated/)
- **Safe Area Management:** [React Native Safe Area Context](https://github.com/th3rdwave/react-native-safe-area-context)

---

## 3. Directory Structure
The project follows a modern Expo Router structure, with all application code residing in the `app/` directory.

```text
/app
├── _components/       # Shared UI components (ignored by router)
├── _lib/              # Utility functions and helpers
├── settings/          # Nested routes for facility settings
├── _layout.tsx        # Root layout with navigation providers
├── dashboard.tsx      # Main operational overview
├── scanner.tsx        # QR code scanner interface
├── sessions.tsx       # Live parking session management
├── profile.tsx        # User account and shift stats
└── ...                # Other application screens
```

---

## 4. Core Screens (Routes)

### 4.1. Authentication
- **`index.tsx`**: The entry point, currently redirecting to the login screen.
- **`login.tsx`**: Secure entry for terminal administrators.
- **`register.tsx`**: Account creation for new staff members.

### 4.2. Operations
- **`dashboard.tsx`**: The central hub. Displays live occupancy (84%), daily revenue (ETB 12.4K), and a feed of recent check-ins. Provides quick access to the scanner and manual checkout.
- **`scanner.tsx`**: A native QR code scanner interface with animated viewfinders. Used for rapid vehicle check-in and ticket verification.
- **`sessions.tsx`**: A detailed list of all active and historical parking sessions. Includes search functionality and filtering by status (Active, Completed, Overdue).
- **`manual-reservation.tsx`**: A fallback form for manual vehicle entry when QR scanning is not possible.

### 4.3. Feedback & Results
- **`success.tsx`**: Animated confirmation screen after a successful vehicle check-in, featuring a digital ticket.
- **`checkout-success.tsx`**: Confirmation screen after a vehicle check-out, displaying the final fee and payment receipt.

### 4.4. User & Settings
- **`profile.tsx`**: Displays the administrator's profile, current shift statistics, and quick links to terminal settings.
- **`settings/index.tsx`**: The main settings menu, categorized into Facility, Notifications, Staff, and Security.

---

## 5. Shared Components (`app/_components/`)

- **`TopBar.tsx`**: A consistent header component displaying the ParkAddis branding and contextual notifications.
- **`BottomNav.tsx`**: The primary navigation bar with backdrop blur effects and active state animations.
- **`TicketCard.tsx`**: A specialized card component for parking sessions, designed with a "ticket" aesthetic and status indicators.
- **`BottomSheet.tsx`**: A high-performance, animated modal component built with Reanimated for contextual actions like "Manual Checkout".
- **`Skeleton.tsx`**: Shimmering loading placeholders for all major screens to ensure a smooth user experience during data fetching.

---

## 6. Utilities & Configuration

- **`app/_lib/utils.ts`**: Contains the `cn` helper for conditionally merging Tailwind classes with NativeWind.
- **`app/global.css`**: The entry point for Tailwind CSS styles and custom theme variables.
- **`tailwind.config.js`**: Defines the application's design system, including the primary blue color (`#0066FF`), custom fonts (Plus Jakarta Sans), and spacing.
- **`metro.config.js`**: Configured to support NativeWind's CSS-to-Native transformation.
- **`app.json`**: The Expo configuration file defining the app name, slug, and native permissions (Camera).

---

## 7. Key Features
1. **Real-time Occupancy:** Visual tracking of terminal capacity.
2. **Native QR Scanning:** High-speed scanning for operational efficiency.
3. **Animated Transitions:** Fluid UI interactions using Reanimated.
4. **Responsive Design:** Mobile-first layout that adapts to various screen sizes.
5. **Staff Management:** Tools for managing terminal personnel and roles.
