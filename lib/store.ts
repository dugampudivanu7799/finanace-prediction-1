import { create } from "zustand"
import { persist } from "zustand/middleware"

interface User {
  id: string
  name: string
  email: string
  role: string
  department: string
  status: "active" | "inactive"
  joinDate: string
  avatar?: string
  phone?: string
  location?: string
}

interface Transaction {
  id: string
  description: string
  amount: number
  type: "income" | "expense"
  category: string
  date: string
  time: string
  status: "completed" | "pending" | "failed"
  account: string
}

interface Project {
  id: string
  name: string
  description: string
  status: "active" | "completed" | "on-hold"
  progress: number
  startDate: string
  endDate?: string
  team: string[]
  priority: "low" | "medium" | "high"
  starred: boolean
}

interface Meeting {
  id: string
  title: string
  description: string
  startTime: string
  duration: number
  status: "upcoming" | "in-progress" | "completed"
  type: "one-time" | "recurring"
  attendees: Array<{ name: string; avatar?: string }>
  meetingLink: string
}

interface ChatChannel {
  id: string
  name: string
  type: "public" | "private"
  unread: number
  members: number
}

interface ChatMessage {
  id: string
  sender: string
  avatar?: string
  content: string
  time: string
  isOwn: boolean
  channelId: string
}

interface Settings {
  notifications: {
    email: boolean
    push: boolean
    marketing: boolean
    security: boolean
  }
  compactMode: boolean
}

interface AppState {
  // Users
  users: User[]
  currentUser: User | null
  addUser: (user: Omit<User, "id">) => void
  updateUser: (id: string, updates: Partial<User>) => void
  removeUser: (id: string) => void
  setCurrentUser: (user: User) => void

  // Transactions
  transactions: Transaction[]
  addTransaction: (transaction: Omit<Transaction, "id">) => void
  updateTransaction: (id: string, updates: Partial<Transaction>) => void
  removeTransaction: (id: string) => void

  // Projects
  projects: Project[]
  addProject: (project: Omit<Project, "id">) => void
  updateProject: (id: string, updates: Partial<Project>) => void
  removeProject: (id: string) => void
  toggleProjectStar: (id: string) => void

  // Meetings
  meetings: Meeting[]
  addMeeting: (meeting: Omit<Meeting, "id">) => void
  updateMeeting: (id: string, updates: Partial<Meeting>) => void
  removeMeeting: (id: string) => void
  startMeeting: (id: string) => void
  endMeeting: (id: string) => void

  // Chat
  chatChannels: ChatChannel[]
  chatMessages: ChatMessage[]
  selectedChannel: string
  addMessage: (message: Omit<ChatMessage, "id">) => void
  setSelectedChannel: (channelId: string) => void
  markChannelAsRead: (channelId: string) => void

  // Settings
  settings: Settings
  updateSettings: (updates: Partial<Settings>) => void
}

const initialUsers: User[] = [
  {
    id: "1",
    name: "Eugene An",
    email: "eugene@finservai.com",
    role: "Admin",
    department: "Engineering",
    status: "active",
    joinDate: "2023-01-15",
    avatar: "https://ferf1mheo22r9ira.public.blob.vercel-storage.com/avatar-01-n0x8HFv8EUetf9z6ht0wScJKoTHqf8.png",
    phone: "+1 (555) 123-4567",
    location: "San Francisco, CA",
  },
  {
    id: "2",
    name: "Sarah Johnson",
    email: "sarah@finservai.com",
    role: "Manager",
    department: "Engineering",
    status: "active",
    joinDate: "2023-02-20",
    avatar: "https://ferf1mheo22r9ira.public.blob.vercel-storage.com/avatar-02-albo9B0tWOSLXCVZh9rX9KFxXIVWMr.png",
    phone: "+1 (555) 234-5678",
    location: "New York, NY",
  },
  {
    id: "3",
    name: "Mike Chen",
    email: "mike@finservai.com",
    role: "Developer",
    department: "Engineering",
    status: "active",
    joinDate: "2023-03-10",
    avatar: "",
    phone: "+1 (555) 345-6789",
    location: "Austin, TX",
  },
  {
    id: "4",
    name: "Emily Davis",
    email: "emily@finservai.com",
    role: "Designer",
    department: "Design",
    status: "active",
    joinDate: "2023-04-05",
    avatar: "",
    phone: "+1 (555) 456-7890",
    location: "Los Angeles, CA",
  },
  {
    id: "5",
    name: "David Wilson",
    email: "david@finservai.com",
    role: "Developer",
    department: "Engineering",
    status: "inactive",
    joinDate: "2023-05-12",
    avatar: "",
    phone: "+1 (555) 567-8901",
    location: "Seattle, WA",
  },
]

const initialTransactions: Transaction[] = [
  {
    id: "TXN001",
    description: "Apple Store Purchase",
    amount: -999.0,
    type: "expense",
    category: "Shopping",
    date: "2024-01-15",
    time: "2:45 PM",
    status: "completed",
    account: "Credit Card ****1234",
  },
  {
    id: "TXN002",
    description: "Salary Deposit",
    amount: 4500.0,
    type: "income",
    category: "Salary",
    date: "2024-01-15",
    time: "9:00 AM",
    status: "completed",
    account: "Checking Account",
  },
  {
    id: "TXN003",
    description: "Netflix Subscription",
    amount: -15.99,
    type: "expense",
    category: "Entertainment",
    date: "2024-01-14",
    time: "11:30 PM",
    status: "completed",
    account: "Credit Card ****1234",
  },
  {
    id: "TXN004",
    description: "Starbucks Coffee",
    amount: -5.75,
    type: "expense",
    category: "Food & Drink",
    date: "2024-01-14",
    time: "8:15 AM",
    status: "completed",
    account: "Debit Card ****5678",
  },
  {
    id: "TXN005",
    description: "Gas Station",
    amount: -45.2,
    type: "expense",
    category: "Transportation",
    date: "2024-01-13",
    time: "6:30 PM",
    status: "completed",
    account: "Credit Card ****1234",
  },
  {
    id: "TXN006",
    description: "Rent Payment",
    amount: -1200.0,
    type: "expense",
    category: "Housing",
    date: "2024-01-01",
    time: "12:00 PM",
    status: "completed",
    account: "Checking Account",
  },
  {
    id: "TXN007",
    description: "Freelance Payment",
    amount: 750.0,
    type: "income",
    category: "Freelance",
    date: "2024-01-12",
    time: "3:20 PM",
    status: "pending",
    account: "Checking Account",
  },
]

const initialProjects: Project[] = [
  {
    id: "1",
    name: "Finserv AI Dashboard",
    description: "Complete redesign of the main dashboard interface",
    status: "active",
    progress: 75,
    startDate: "2024-01-01",
    endDate: "2024-03-01",
    team: ["Eugene An", "Sarah Johnson", "Mike Chen"],
    priority: "high",
    starred: true,
  },
  {
    id: "2",
    name: "Mobile App Development",
    description: "Native mobile application for iOS and Android",
    status: "active",
    progress: 45,
    startDate: "2024-01-15",
    endDate: "2024-06-01",
    team: ["Emily Davis", "David Wilson"],
    priority: "high",
    starred: false,
  },
  {
    id: "3",
    name: "API Documentation",
    description: "Comprehensive API documentation and examples",
    status: "completed",
    progress: 100,
    startDate: "2023-12-01",
    endDate: "2024-01-10",
    team: ["Mike Chen"],
    priority: "medium",
    starred: false,
  },
  {
    id: "4",
    name: "User Authentication System",
    description: "Enhanced security and authentication features",
    status: "on-hold",
    progress: 30,
    startDate: "2024-01-20",
    team: ["Sarah Johnson", "David Wilson"],
    priority: "medium",
    starred: true,
  },
]

const initialMeetings: Meeting[] = [
  {
    id: "1",
    title: "Daily Standup",
    description: "Team synchronization and progress updates",
    startTime: "2024-01-15T09:00:00",
    duration: 30,
    status: "upcoming",
    type: "recurring",
    attendees: [
      {
        name: "Sarah Johnson",
        avatar: "https://ferf1mheo22r9ira.public.blob.vercel-storage.com/avatar-02-albo9B0tWOSLXCVZh9rX9KFxXIVWMr.png",
      },
      { name: "Mike Chen", avatar: "" },
      { name: "Emily Davis", avatar: "" },
      { name: "David Wilson", avatar: "" },
    ],
    meetingLink: "https://meet.finservai.com/daily-standup",
  },
  {
    id: "2",
    title: "Product Review",
    description: "Quarterly product roadmap and feature planning",
    startTime: "2024-01-15T14:00:00",
    duration: 60,
    status: "in-progress",
    type: "one-time",
    attendees: [
      {
        name: "Sarah Johnson",
        avatar: "https://ferf1mheo22r9ira.public.blob.vercel-storage.com/avatar-02-albo9B0tWOSLXCVZh9rX9KFxXIVWMr.png",
      },
      {
        name: "Eugene An",
        avatar: "https://ferf1mheo22r9ira.public.blob.vercel-storage.com/avatar-01-n0x8HFv8EUetf9z6ht0wScJKoTHqf8.png",
      },
    ],
    meetingLink: "https://meet.finservai.com/product-review-q1",
  },
  {
    id: "3",
    title: "Client Presentation",
    description: "Present final designs to Acme Corporation",
    startTime: "2024-01-16T10:00:00",
    duration: 45,
    status: "upcoming",
    type: "one-time",
    attendees: [
      { name: "Emily Davis", avatar: "" },
      {
        name: "Sarah Johnson",
        avatar: "https://ferf1mheo22r9ira.public.blob.vercel-storage.com/avatar-02-albo9B0tWOSLXCVZh9rX9KFxXIVWMr.png",
      },
    ],
    meetingLink: "https://meet.finservai.com/acme-presentation",
  },
  {
    id: "4",
    title: "Team Retrospective",
    description: "Reflect on sprint performance and improvements",
    startTime: "2024-01-12T15:30:00",
    duration: 90,
    status: "completed",
    type: "recurring",
    attendees: [
      {
        name: "Sarah Johnson",
        avatar: "https://ferf1mheo22r9ira.public.blob.vercel-storage.com/avatar-02-albo9B0tWOSLXCVZh9rX9KFxXIVWMr.png",
      },
      { name: "Mike Chen", avatar: "" },
      { name: "Emily Davis", avatar: "" },
      { name: "David Wilson", avatar: "" },
      {
        name: "Eugene An",
        avatar: "https://ferf1mheo22r9ira.public.blob.vercel-storage.com/avatar-01-n0x8HFv8EUetf9z6ht0wScJKoTHqf8.png",
      },
    ],
    meetingLink: "https://meet.finservai.com/retrospective",
  },
]

const initialChatChannels: ChatChannel[] = [
  { id: "general", name: "general", type: "public", unread: 0, members: 24 },
  { id: "engineering", name: "engineering", type: "private", unread: 3, members: 12 },
  { id: "design", name: "design", type: "public", unread: 1, members: 8 },
  { id: "marketing", name: "marketing", type: "private", unread: 0, members: 6 },
  { id: "random", name: "random", type: "public", unread: 2, members: 20 },
]

const initialChatMessages: ChatMessage[] = [
  {
    id: "1",
    sender: "Sarah Johnson",
    avatar: "https://ferf1mheo22r9ira.public.blob.vercel-storage.com/avatar-02-albo9B0tWOSLXCVZh9rX9KFxXIVWMr.png",
    content: "Good morning everyone! Ready for today's standup?",
    time: "9:00 AM",
    isOwn: false,
    channelId: "general",
  },
  {
    id: "2",
    sender: "Mike Chen",
    avatar: "",
    content: "Great work! I've also finished the API integration. Should we start the meeting?",
    time: "9:03 AM",
    isOwn: false,
    channelId: "general",
  },
  {
    id: "3",
    sender: "Emily Davis",
    avatar: "",
    content: "I'll join in 2 minutes, just finishing up the wireframes",
    time: "9:04 AM",
    isOwn: false,
    channelId: "general",
  },
]

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      // Users
      users: initialUsers,
      currentUser: initialUsers[0], // Default to Eugene An
      addUser: (user) =>
        set((state) => ({
          users: [...state.users, { ...user, id: Date.now().toString() }],
        })),
      updateUser: (id, updates) =>
        set((state) => ({
          users: state.users.map((user) => (user.id === id ? { ...user, ...updates } : user)),
          currentUser: state.currentUser?.id === id ? { ...state.currentUser, ...updates } : state.currentUser,
        })),
      removeUser: (id) =>
        set((state) => ({
          users: state.users.filter((user) => user.id !== id),
        })),
      setCurrentUser: (user) => set({ currentUser: user }),

      // Transactions
      transactions: initialTransactions,
      addTransaction: (transaction) =>
        set((state) => ({
          transactions: [...state.transactions, { ...transaction, id: `TXN${Date.now()}` }],
        })),
      updateTransaction: (id, updates) =>
        set((state) => ({
          transactions: state.transactions.map((transaction) =>
            transaction.id === id ? { ...transaction, ...updates } : transaction,
          ),
        })),
      removeTransaction: (id) =>
        set((state) => ({
          transactions: state.transactions.filter((transaction) => transaction.id !== id),
        })),

      // Projects
      projects: initialProjects,
      addProject: (project) =>
        set((state) => ({
          projects: [...state.projects, { ...project, id: Date.now().toString() }],
        })),
      updateProject: (id, updates) =>
        set((state) => ({
          projects: state.projects.map((project) => (project.id === id ? { ...project, ...updates } : project)),
        })),
      removeProject: (id) =>
        set((state) => ({
          projects: state.projects.filter((project) => project.id !== id),
        })),
      toggleProjectStar: (id) =>
        set((state) => ({
          projects: state.projects.map((project) =>
            project.id === id ? { ...project, starred: !project.starred } : project,
          ),
        })),

      // Meetings
      meetings: initialMeetings,
      addMeeting: (meeting) =>
        set((state) => ({
          meetings: [...state.meetings, { ...meeting, id: Date.now().toString() }],
        })),
      updateMeeting: (id, updates) =>
        set((state) => ({
          meetings: state.meetings.map((meeting) => (meeting.id === id ? { ...meeting, ...updates } : meeting)),
        })),
      removeMeeting: (id) =>
        set((state) => ({
          meetings: state.meetings.filter((meeting) => meeting.id !== id),
        })),
      startMeeting: (id) =>
        set((state) => ({
          meetings: state.meetings.map((meeting) =>
            meeting.id === id ? { ...meeting, status: "in-progress" as const } : meeting,
          ),
        })),
      endMeeting: (id) =>
        set((state) => ({
          meetings: state.meetings.map((meeting) =>
            meeting.id === id ? { ...meeting, status: "completed" as const } : meeting,
          ),
        })),

      // Chat
      chatChannels: initialChatChannels,
      chatMessages: initialChatMessages,
      selectedChannel: "general",
      addMessage: (message) =>
        set((state) => ({
          chatMessages: [...state.chatMessages, { ...message, id: Date.now().toString() }],
        })),
      setSelectedChannel: (channelId) => set({ selectedChannel: channelId }),
      markChannelAsRead: (channelId) =>
        set((state) => ({
          chatChannels: state.chatChannels.map((channel) =>
            channel.id === channelId ? { ...channel, unread: 0 } : channel,
          ),
        })),

      // Settings
      settings: {
        notifications: {
          email: true,
          push: false,
          marketing: true,
          security: true,
        },
        compactMode: false,
      },
      updateSettings: (updates) =>
        set((state) => ({
          settings: { ...state.settings, ...updates },
        })),
    }),
    {
      name: "finserv-ai-dashboard-storage",
    },
  ),
)
