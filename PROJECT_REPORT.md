# Finserv AI Dashboard - Project Report

## 1. Project Explanation

The Finserv AI Dashboard is a comprehensive financial services AI dashboard built using Next.js and React. It provides users with a modern, responsive interface to manage financial accounts, track transactions, monitor upcoming financial events, and collaborate through chat and meetings. The dashboard supports authentication, theming, and real-time updates, aiming to streamline financial management for individuals and teams.

## 2. Models Explanation

### Account
- Represents different types of financial accounts such as savings, checking, investment, and debt.
- Fields: `id`, `title`, `description`, `balance`, `type` (savings, checking, investment, debt).
- Used to display account balances and manage financial assets.

### Transaction
- Represents financial transactions linked to accounts.
- Fields: `id`, `title`, `amount`, `type` (incoming/outgoing), `category`, `icon`, `timestamp`, `status` (completed, pending, failed).
- Used to track recent transactions and financial activity.

### Event (Upcoming Events)
- Represents financial goals or events with progress tracking.
- Fields: `id`, `title`, `subtitle`, `icon`, `iconStyle`, `date`, `time`, `amount`, `status` (pending, in-progress, completed), `progress`.
- Used to monitor financial targets like emergency funds, investments, and debt repayment.

### User
- Represents users of the dashboard.
- Fields: `id`, `name`, `email`, `role`, `department`, `status` (active/inactive), `joinDate`, `avatar`, `phone`, `location`.
- Used for authentication, authorization, and collaboration.

### Project
- Represents projects managed within the dashboard.
- Fields: `id`, `name`, `description`, `status` (active, completed, on-hold), `progress`, `startDate`, `endDate`, `team`, `priority`, `starred`.
- Used to track project progress and team collaboration.

### Meeting
- Represents meetings scheduled within the dashboard.
- Fields: `id`, `title`, `description`, `startTime`, `duration`, `status` (upcoming, in-progress, completed), `type` (one-time, recurring), `attendees`, `meetingLink`.
- Used for scheduling and managing team meetings.

### Chat
- Represents chat channels and messages.
- Channels have `id`, `name`, `type` (public/private), `unread` count, and `members`.
- Messages have `id`, `sender`, `avatar`, `content`, `time`, `isOwn`, and `channelId`.
- Used for team communication.

### Settings
- User settings including notification preferences and UI compact mode.

## 3. Modules Explanation

- **Dashboard**: Main interface displaying accounts, recent transactions, and upcoming events.
- **Login**: Authentication module redirecting users based on login status.
- **Chat**: Real-time messaging module with channels and messages.
- **Meetings**: Scheduling and managing meetings.
- **Projects**: Managing projects, progress, and team collaboration.
- **Permissions**: Managing user roles and access control.
- **Payments, Invoices, Transactions**: Financial management modules.
- **Help, Settings, Organization, Members**: Support and administrative modules.

## 4. Tools Explanation

- **Next.js**: React framework for server-side rendering and routing.
- **React**: UI library for building components.
- **TypeScript**: Typed superset of JavaScript for safer code.
- **Tailwind CSS**: Utility-first CSS framework for styling.
- **Radix UI**: Accessible UI primitives for React.
- **Zustand**: State management library with persistence.
- **React Hook Form & Zod**: Form handling and validation.
- **Sonner**: Toast notifications.
- **Lucide React**: Icon library.
- **Immer**: Immutable state management.
- **Date-fns**: Date utility functions.
- **Embra Carousel**: Carousel UI component.
- **Next Themes**: Theme management.
- **Vaul**: (Used, details not specified in code).
- **Other utilities**: clsx, tailwind-merge for class name management.

## 5. How to Setup

1. Ensure you have Node.js installed (recommended version >= 16).
2. Clone the repository.
3. Navigate to the project directory.
4. Install dependencies using your preferred package manager:

```bash
npm install
# or
pnpm install
```

## 6. How to Run

- To start the development server:

```bash
npm run dev
# or
pnpm dev
```

- To build the project for production:

```bash
npm run build
# or
pnpm build
```

- To start the production server:

```bash
npm start
# or
pnpm start
```

## Additional Notes

- The project uses a relaxed build configuration ignoring ESLint and TypeScript errors during build.
- The app supports dark and light themes with system preference detection.
- Authentication is handled via localStorage and protected routes.
- State is managed globally using Zustand with persistence.
- UI components are built with Radix UI and styled with Tailwind CSS.

---

This report provides a comprehensive overview of the Finserv AI Dashboard project, its data models, modules, tools, and setup instructions.
