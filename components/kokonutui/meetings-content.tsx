"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import {
  Calendar,
  Clock,
  Video,
  Users,
  Plus,
  Search,
  Filter,
  Play,
  Pause,
  PhoneCall,
  Settings,
  Link,
  Copy,
  Trash2,
  Edit,
} from "lucide-react"
import { useAppStore } from "@/lib/store"
import AddMeetingModal from "@/components/modals/add-meeting-modal"
import { toast } from "sonner"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

const getStatusColor = (status: string) => {
  switch (status) {
    case "upcoming":
      return "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400"
    case "in-progress":
      return "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400"
    case "completed":
      return "bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400"
    default:
      return "bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400"
  }
}

const getStatusIcon = (status: string) => {
  switch (status) {
    case "in-progress":
      return <Play className="h-4 w-4" />
    case "completed":
      return <Pause className="h-4 w-4" />
    default:
      return <Clock className="h-4 w-4" />
  }
}

const formatTime = (dateString: string) => {
  const date = new Date(dateString)
  return date.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  })
}

const formatDate = (dateString: string) => {
  const date = new Date(dateString)
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  })
}

export default function MeetingsContent() {
  const [searchTerm, setSearchTerm] = useState("")
  const [showAddModal, setShowAddModal] = useState(false)
  const [filterStatus, setFilterStatus] = useState<string>("")

  const { meetings, removeMeeting, startMeeting, endMeeting } = useAppStore()

  const filteredMeetings = meetings.filter((meeting) => {
    const matchesSearch =
      meeting.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      meeting.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFilter = !filterStatus || meeting.status === filterStatus
    return matchesSearch && matchesFilter
  })

  const upcomingMeetings = meetings.filter((m) => m.status === "upcoming").length
  const inProgressMeetings = meetings.filter((m) => m.status === "in-progress").length
  const totalMeetings = meetings.length
  const thisWeekMeetings = meetings.filter((m) => {
    const meetingDate = new Date(m.startTime)
    const now = new Date()
    const weekStart = new Date(now.setDate(now.getDate() - now.getDay()))
    const weekEnd = new Date(now.setDate(now.getDate() - now.getDay() + 6))
    return meetingDate >= weekStart && meetingDate <= weekEnd
  }).length

  const handleJoinMeeting = (id: string, title: string, link: string) => {
    startMeeting(id)
    window.open(link, "_blank")
    toast.success(`Joined "${title}"`)
  }

  const handleEndMeeting = (id: string, title: string) => {
    endMeeting(id)
    toast.success(`"${title}" has ended`)
  }

  const handleCopyLink = (link: string) => {
    navigator.clipboard.writeText(link)
    toast.success("Meeting link copied to clipboard")
  }

  const handleDeleteMeeting = (id: string, title: string) => {
    if (confirm(`Are you sure you want to delete "${title}"?`)) {
      removeMeeting(id)
      toast.success("Meeting deleted successfully")
    }
  }

  const handleStartInstantMeeting = () => {
    const instantMeetingLink = `https://meet.kokonutui.com/instant-${Date.now()}`
    window.open(instantMeetingLink, "_blank")
    toast.success("Instant meeting started")
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Meetings</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">Manage your meetings and video conferences</p>
        </div>
        <Button onClick={() => setShowAddModal(true)}>
          <Plus className="h-4 w-4 mr-2" />
          Schedule Meeting
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Meetings</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{totalMeetings}</p>
              </div>
              <Calendar className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Upcoming</p>
                <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">{upcomingMeetings}</p>
              </div>
              <Clock className="h-8 w-8 text-orange-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">In Progress</p>
                <p className="text-2xl font-bold text-green-600 dark:text-green-400">{inProgressMeetings}</p>
              </div>
              <Video className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">This Week</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{thisWeekMeetings}</p>
              </div>
              <Users className="h-8 w-8 text-purple-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Active Meeting */}
      {inProgressMeetings > 0 && (
        <Card className="border-green-200 dark:border-green-800 bg-green-50 dark:bg-green-900/10">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                <CardTitle className="text-green-800 dark:text-green-200">Meeting in Progress</CardTitle>
              </div>
              <Button
                variant="outline"
                className="bg-green-100 dark:bg-green-900/30"
                onClick={() => {
                  const activeMeeting = meetings.find((m) => m.status === "in-progress")
                  if (activeMeeting) {
                    handleJoinMeeting(activeMeeting.id, activeMeeting.title, activeMeeting.meetingLink)
                  }
                }}
              >
                <Video className="h-4 w-4 mr-2" />
                Join Meeting
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            {meetings
              .filter((m) => m.status === "in-progress")
              .map((meeting) => (
                <div key={meeting.id} className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold text-green-900 dark:text-green-100">{meeting.title}</h3>
                    <p className="text-sm text-green-700 dark:text-green-300">
                      Started at {formatTime(meeting.startTime)} • {meeting.attendees.length} participants
                    </p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="flex -space-x-2">
                      {meeting.attendees.slice(0, 3).map((attendee, index) => (
                        <Avatar key={index} className="h-8 w-8 border-2 border-white dark:border-gray-800">
                          <AvatarImage src={attendee.avatar || "/placeholder.svg"} />
                          <AvatarFallback>
                            {attendee.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                      ))}
                    </div>
                    <Button variant="outline" size="sm" onClick={() => handleEndMeeting(meeting.id, meeting.title)}>
                      End Meeting
                    </Button>
                  </div>
                </div>
              ))}
          </CardContent>
        </Card>
      )}

      {/* Meetings List */}
      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-2 sm:space-y-0">
            <div>
              <CardTitle>All Meetings ({filteredMeetings.length})</CardTitle>
              <CardDescription>Manage your scheduled meetings and conferences</CardDescription>
            </div>
            <div className="flex space-x-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search meetings..."
                  className="pl-10 w-64"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline">
                    <Filter className="h-4 w-4 mr-2" />
                    Filter {filterStatus && `(${filterStatus})`}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuItem onClick={() => setFilterStatus("")}>All Meetings</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setFilterStatus("upcoming")}>Upcoming</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setFilterStatus("in-progress")}>In Progress</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setFilterStatus("completed")}>Completed</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredMeetings.map((meeting) => (
              <div
                key={meeting.id}
                className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"
              >
                <div className="flex items-center space-x-4">
                  <div className="p-2 bg-gray-100 dark:bg-gray-800 rounded-lg">
                    <Video className="h-5 w-5 text-gray-600 dark:text-gray-300" />
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <h3 className="font-medium text-gray-900 dark:text-white">{meeting.title}</h3>
                      <Badge className={getStatusColor(meeting.status)}>
                        <div className="flex items-center space-x-1">
                          {getStatusIcon(meeting.status)}
                          <span>{meeting.status}</span>
                        </div>
                      </Badge>
                      {meeting.type === "recurring" && <Badge variant="outline">Recurring</Badge>}
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{meeting.description}</p>
                    <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-500 mt-1">
                      <div className="flex items-center space-x-1">
                        <Calendar className="h-3 w-3" />
                        <span>{formatDate(meeting.startTime)}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock className="h-3 w-3" />
                        <span>
                          {formatTime(meeting.startTime)} ({meeting.duration}min)
                        </span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Users className="h-3 w-3" />
                        <span>{meeting.attendees.length} attendees</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="flex -space-x-2">
                    {meeting.attendees.slice(0, 3).map((attendee, index) => (
                      <Avatar key={index} className="h-8 w-8 border-2 border-white dark:border-gray-800">
                        <AvatarImage src={attendee.avatar || "/placeholder.svg"} alt={attendee.name} />
                        <AvatarFallback className="text-xs">
                          {attendee.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                    ))}
                    {meeting.attendees.length > 3 && (
                      <div className="h-8 w-8 bg-gray-200 dark:bg-gray-700 rounded-full border-2 border-white dark:border-gray-800 flex items-center justify-center text-xs font-medium">
                        +{meeting.attendees.length - 3}
                      </div>
                    )}
                  </div>

                  <div className="flex space-x-2">
                    {meeting.status === "upcoming" && (
                      <>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => toast.info("Phone call feature coming soon")}
                        >
                          <PhoneCall className="h-4 w-4 mr-1" />
                          Call
                        </Button>
                        <Button
                          size="sm"
                          onClick={() => handleJoinMeeting(meeting.id, meeting.title, meeting.meetingLink)}
                        >
                          <Video className="h-4 w-4 mr-1" />
                          Join
                        </Button>
                      </>
                    )}
                    {meeting.status === "in-progress" && (
                      <Button
                        size="sm"
                        onClick={() => handleJoinMeeting(meeting.id, meeting.title, meeting.meetingLink)}
                      >
                        <Video className="h-4 w-4 mr-1" />
                        Join
                      </Button>
                    )}
                    {meeting.status === "completed" && (
                      <Button variant="outline" size="sm" onClick={() => toast.info("Recording feature coming soon")}>
                        <Play className="h-4 w-4 mr-1" />
                        Recording
                      </Button>
                    )}
                    <Button variant="ghost" size="sm" onClick={() => handleCopyLink(meeting.meetingLink)}>
                      <Copy className="h-4 w-4" />
                    </Button>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm">
                          <Settings className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => toast.info("Edit functionality coming soon")}>
                          <Edit className="h-4 w-4 mr-2" />
                          Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleCopyLink(meeting.meetingLink)}>
                          <Link className="h-4 w-4 mr-2" />
                          Copy Link
                        </DropdownMenuItem>
                        {meeting.status === "in-progress" && (
                          <DropdownMenuItem onClick={() => handleEndMeeting(meeting.id, meeting.title)}>
                            <Pause className="h-4 w-4 mr-2" />
                            End Meeting
                          </DropdownMenuItem>
                        )}
                        <DropdownMenuItem
                          className="text-red-600"
                          onClick={() => handleDeleteMeeting(meeting.id, meeting.title)}
                        >
                          <Trash2 className="h-4 w-4 mr-2" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>Common meeting tasks and tools</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div
              className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors cursor-pointer"
              onClick={handleStartInstantMeeting}
            >
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                  <Video className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <h3 className="font-medium text-gray-900 dark:text-white">Start Instant Meeting</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Begin a meeting right now</p>
                </div>
              </div>
            </div>

            <div
              className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors cursor-pointer"
              onClick={() => setShowAddModal(true)}
            >
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-green-100 dark:bg-green-900/30 rounded-lg">
                  <Calendar className="h-5 w-5 text-green-600 dark:text-green-400" />
                </div>
                <div>
                  <h3 className="font-medium text-gray-900 dark:text-white">Schedule Meeting</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Plan a future meeting</p>
                </div>
              </div>
            </div>

            <div
              className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors cursor-pointer"
              onClick={() => {
                const meetingId = prompt("Enter meeting ID:")
                if (meetingId) {
                  window.open(`https://meet.kokonutui.com/${meetingId}`, "_blank")
                  toast.success("Joining meeting...")
                }
              }}
            >
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
                  <Link className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                </div>
                <div>
                  <h3 className="font-medium text-gray-900 dark:text-white">Join by ID</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Enter meeting ID to join</p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <AddMeetingModal open={showAddModal} onOpenChange={setShowAddModal} />
    </div>
  )
}
