# Finserv AI Dashboard

A comprehensive, state-of-the-art financial services AI dashboard built with Next.js 15, React 19, Tailwind CSS, and TypeScript. It provides a beautiful, premium, and fully responsive user interface to manage financial accounts, track transactions, schedule meetings, manage team projects, and communicate in real-time.

---

## 🌟 Key Features

- **Interactive Financial Analytics**: Stunning charts using Recharts for monitoring monthly revenue, user growth, and device usage breakdowns.
- **Account Management**: Overview of balances across Savings, Checking, Investment, and Debt accounts.
- **Transaction History**: Real-time tracking and categorization of incoming and outgoing transactions.
- **Project Board**: Track ongoing projects, team members, deadlines, priority levels, and completion progress.
- **Meeting Scheduler**: Schedule, manage, and join video/text meetings with integrated calendar views.
- **Real-time Chat**: Connect with team members through public and private chat channels.
- **Administrative Tools**: Manage user permissions, active members, invoices, and payments.
- **Dynamic Theming**: Support for dark and light modes, automatically synced with your system preferences.
- **Global State Management**: Utilizes Zustand with persistent storage for authorization state, settings, and local database records.

---

## 🛠️ Technology Stack

- **Core**: [Next.js 15](https://nextjs.org/) (App Router), [React 19](https://react.dev/), [TypeScript](https://www.typescriptlang.org/)
- **State Management**: [Zustand](https://github.com/pmndrs/zustand)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/), [Lucide React Icons](https://lucide.dev/)
- **UI Components**: [Radix UI Primitives](https://www.radix-ui.com/), [Shadcn UI](https://ui.shadcn.com/)
- **Forms & Validation**: [React Hook Form](https://react-hook-form.com/), [Zod](https://zod.dev/)
- **Charts**: [Recharts](https://recharts.org/)
- **Notifications**: [Sonner](https://github.com/emilkowalski/sonner)

---

## 🚀 How to Setup and Run Locally

### Prerequisites

- Ensure you have **Node.js** (version `>= 18.0.0`) installed.
- Ensure you have **npm** or **pnpm** installed.

### 1. Install Dependencies
Navigate to the project root directory and install dependencies:

```bash
npm install --legacy-peer-deps
# or
pnpm install
```

### 2. Run the Development Server
Start the local development server:

```bash
npm run dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

### 3. Build for Production
To build the project for optimal production performance:

```bash
npm run build
# or
pnpm build
```

To run the production build locally:

```bash
npm run start
# or
pnpm start
```

---

## 📝 License

This project is licensed under the MIT License.
