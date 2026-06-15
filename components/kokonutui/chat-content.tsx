"use client"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Send, Search, Plus, MoreHorizontal, Phone, Video, Paperclip, Smile, Hash, Lock, Users } from "lucide-react"
import { useAppStore } from "@/lib/store"
import { toast } from "sonner"

const directMessages = [
  {
    id: "dm-1",
    name: "Sarah Johnson",
    avatar: "https://ferf1mheo22r9ira.public.blob.vercel-storage.com/avatar-02-albo9B0tWOSLXCVZh9rX9KFxXIVWMr.png",
    status: "online",
    unread: 2,
    lastMessage: "Can we review the design mockups?",
    time: "2m ago",
  },
  {
    id: "dm-2",
    name: "Mike Chen",
    avatar: "",
    status: "away",
    unread: 0,
    lastMessage: "Sure, I'll send the updated files",
    time: "1h ago",
  },
  {
    id: "dm-3",
    name: "Emily Davis",
    avatar: "",
    status: "offline",
    unread: 1,
    lastMessage: "The new feature looks great!",
    time: "3h ago",
  },
]

export default function ChatContent() {
  const [newMessage, setNewMessage] = useState("")
  const [searchTerm, setSearchTerm] = useState("")
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const {
    chatChannels,
    chatMessages,
    selectedChannel,
    addMessage,
    setSelectedChannel,
    markChannelAsRead,
    currentUser,
  } = useAppStore()

  const selectedChannelData = chatChannels.find((c) => c.id === selectedChannel)
  const channelMessages = chatMessages.filter((m) => m.channelId === selectedChannel)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [channelMessages])

  const handleSendMessage = () => {
    if (newMessage.trim() && currentUser) {
      const now = new Date()
      addMessage({
        sender: currentUser.name,
        avatar: currentUser.avatar,
        content: newMessage.trim(),
        time: now.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }),
        isOwn: true,
        channelId: selectedChannel,
      })
      setNewMessage("")

      // Simulate a response after a delay
      setTimeout(
        () => {
          const responses = [
            "Thanks for the update!",
            "Looks good to me 👍",
            "I'll review this shortly",
            "Great work on this!",
            "Can you share more details?",
            "Let's discuss this in our next meeting",
          ]
          const randomResponse = responses[Math.floor(Math.random() * responses.length)]

          addMessage({
            sender: "Sarah Johnson",
            avatar:
              "https://ferf1mheo22r9ira.public.blob.vercel-storage.com/avatar-02-albo9B0tWOSLXCVZh9rX9KFxXIVWMr.png",
            content: randomResponse,
            time: new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }),
            isOwn: false,
            channelId: selectedChannel,
          })
        },
        1000 + Math.random() * 2000,
      )
    }
  }

  const handleChannelSelect = (channelId: string) => {
    setSelectedChannel(channelId)
    markChannelAsRead(channelId)
  }

  const handleCreateChannel = () => {
    const channelName = prompt("Enter channel name:")
    if (channelName) {
      toast.success(`Channel #${channelName} created!`)
      // In a real app, this would add to the store
    }
  }

  const handleStartCall = () => {
    toast.success(`Starting voice call in #${selectedChannelData?.name}`)
  }

  const handleStartVideo = () => {
    toast.success(`Starting video call in #${selectedChannelData?.name}`)
  }

  const filteredChannels = chatChannels.filter((channel) =>
    channel.name.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  return (
    <div className="h-[calc(100vh-6rem)] flex">
      {/* Sidebar */}
      <div className="w-80 border-r border-gray-200 dark:border-gray-700 flex flex-col">
        <div className="p-4 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-xl font-bold text-gray-900 dark:text-white">Chat</h1>
            <Button size="sm" onClick={handleCreateChannel}>
              <Plus className="h-4 w-4" />
            </Button>
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Search conversations..."
              className="pl-10"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          {/* Channels */}
          <div className="p-4">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-semibold text-gray-900 dark:text-white uppercase tracking-wide">Channels</h2>
              <Button variant="ghost" size="sm" onClick={handleCreateChannel}>
                <Plus className="h-4 w-4" />
              </Button>
            </div>
            <div className="space-y-1">
              {filteredChannels.map((channel) => (
                <div
                  key={channel.id}
                  onClick={() => handleChannelSelect(channel.id)}
                  className={`flex items-center justify-between p-2 rounded-lg cursor-pointer transition-colors ${
                    selectedChannel === channel.id
                      ? "bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300"
                      : "hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300"
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    {channel.type === "private" ? <Lock className="h-4 w-4" /> : <Hash className="h-4 w-4" />}
                    <span className="text-sm font-medium">{channel.name}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-xs text-gray-500">{channel.members}</span>
                    {channel.unread > 0 && (
                      <Badge variant="destructive" className="text-xs">
                        {channel.unread}
                      </Badge>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Direct Messages */}
          <div className="p-4">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-semibold text-gray-900 dark:text-white uppercase tracking-wide">
                Direct Messages
              </h2>
              <Button variant="ghost" size="sm" onClick={() => toast.info("DM functionality coming soon")}>
                <Plus className="h-4 w-4" />
              </Button>
            </div>
            <div className="space-y-1">
              {directMessages.map((dm) => (
                <div
                  key={dm.id}
                  className="flex items-center justify-between p-2 rounded-lg cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                  onClick={() => toast.info("Direct messaging coming soon")}
                >
                  <div className="flex items-center space-x-3">
                    <div className="relative">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={dm.avatar || "/placeholder.svg"} alt={dm.name} />
                        <AvatarFallback className="text-xs">
                          {dm.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div
                        className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-white dark:border-gray-800 ${
                          dm.status === "online"
                            ? "bg-green-500"
                            : dm.status === "away"
                              ? "bg-yellow-500"
                              : "bg-gray-400"
                        }`}
                      ></div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{dm.name}</p>
                      <p className="text-xs text-gray-500 truncate">{dm.lastMessage}</p>
                    </div>
                  </div>
                  <div className="flex flex-col items-end space-y-1">
                    <span className="text-xs text-gray-500">{dm.time}</span>
                    {dm.unread > 0 && (
                      <Badge variant="destructive" className="text-xs">
                        {dm.unread}
                      </Badge>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col">
        {/* Chat Header */}
        <div className="p-4 border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              {selectedChannelData?.type === "private" ? (
                <Lock className="h-5 w-5 text-gray-500" />
              ) : (
                <Hash className="h-5 w-5 text-gray-500" />
              )}
              <div>
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">#{selectedChannelData?.name}</h2>
                <p className="text-sm text-gray-500">{selectedChannelData?.members} members</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Button variant="ghost" size="sm" onClick={handleStartCall}>
                <Phone className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm" onClick={handleStartVideo}>
                <Video className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm" onClick={() => toast.info("Member list coming soon")}>
                <Users className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm" onClick={() => toast.info("Channel settings coming soon")}>
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {channelMessages.length === 0 ? (
            <div className="flex items-center justify-center h-full">
              <div className="text-center">
                <Hash className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                  Welcome to #{selectedChannelData?.name}
                </h3>
                <p className="text-gray-500">This is the beginning of your conversation.</p>
              </div>
            </div>
          ) : (
            channelMessages.map((message) => (
              <div key={message.id} className={`flex ${message.isOwn ? "justify-end" : "justify-start"}`}>
                <div
                  className={`flex space-x-3 max-w-[70%] ${message.isOwn ? "flex-row-reverse space-x-reverse" : ""}`}
                >
                  {!message.isOwn && (
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={message.avatar || "/placeholder.svg"} alt={message.sender} />
                      <AvatarFallback className="text-xs">
                        {message.sender
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                  )}
                  <div>
                    <div
                      className={`flex items-center space-x-2 mb-1 ${message.isOwn ? "flex-row-reverse space-x-reverse" : ""}`}
                    >
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{message.sender}</span>
                      <span className="text-xs text-gray-500">{message.time}</span>
                    </div>
                    <div
                      className={`p-3 rounded-lg ${
                        message.isOwn
                          ? "bg-blue-500 text-white"
                          : "bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white"
                      }`}
                    >
                      <p className="text-sm">{message.content}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Message Input */}
        <div className="p-4 border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="sm" onClick={() => toast.info("File upload coming soon")}>
              <Paperclip className="h-4 w-4" />
            </Button>
            <div className="flex-1 relative">
              <Input
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                placeholder={`Message #${selectedChannelData?.name}`}
                onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                className="pr-10"
              />
              <Button
                variant="ghost"
                size="sm"
                className="absolute right-1 top-1/2 transform -translate-y-1/2"
                onClick={() => toast.info("Emoji picker coming soon")}
              >
                <Smile className="h-4 w-4" />
              </Button>
            </div>
            <Button onClick={handleSendMessage} disabled={!newMessage.trim()}>
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
