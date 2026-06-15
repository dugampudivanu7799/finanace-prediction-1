"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  Search,
  MessageCircle,
  Book,
  Video,
  Mail,
  Phone,
  ChevronRight,
  HelpCircle,
  FileText,
  Users,
  Zap,
} from "lucide-react"

const faqItems = [
  {
    question: "How do I reset my password?",
    answer: "You can reset your password by clicking the 'Forgot Password' link on the login page.",
    category: "Account",
  },
  {
    question: "How do I add team members?",
    answer: "Go to the Members section in your dashboard and click 'Invite Member'.",
    category: "Team",
  },
  {
    question: "What payment methods do you accept?",
    answer: "We accept all major credit cards, PayPal, and bank transfers.",
    category: "Billing",
  },
  {
    question: "How do I export my data?",
    answer: "You can export your data from the Settings > Data & Privacy section.",
    category: "Data",
  },
]

const resources = [
  {
    title: "Getting Started Guide",
    description: "Learn the basics of using Finserv AI Dashboard",
    icon: Book,
    type: "Documentation",
    link: "#",
  },
  {
    title: "Video Tutorials",
    description: "Watch step-by-step video guides",
    icon: Video,
    type: "Video",
    link: "#",
  },
  {
    title: "API Documentation",
    description: "Complete API reference and examples",
    icon: FileText,
    type: "Documentation",
    link: "#",
  },
  {
    title: "Community Forum",
    description: "Connect with other users and get help",
    icon: Users,
    type: "Community",
    link: "#",
  },
]

export default function HelpContent() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Help & Support</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-2">Find answers to your questions and get support</p>
      </div>

      {/* Search */}
      <Card>
        <CardContent className="p-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <Input placeholder="Search for help articles, guides, and more..." className="pl-12 h-12 text-lg" />
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="hover:shadow-md transition-shadow cursor-pointer">
          <CardContent className="p-6 text-center">
            <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-full w-fit mx-auto mb-4">
              <MessageCircle className="h-8 w-8 text-blue-600 dark:text-blue-400" />
            </div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Live Chat</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">Get instant help from our support team</p>
            <Button className="w-full">Start Chat</Button>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow cursor-pointer">
          <CardContent className="p-6 text-center">
            <div className="p-3 bg-green-100 dark:bg-green-900/30 rounded-full w-fit mx-auto mb-4">
              <Mail className="h-8 w-8 text-green-600 dark:text-green-400" />
            </div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Email Support</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">Send us an email and we'll get back to you</p>
            <Button variant="outline" className="w-full bg-transparent">
              Send Email
            </Button>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow cursor-pointer">
          <CardContent className="p-6 text-center">
            <div className="p-3 bg-purple-100 dark:bg-purple-900/30 rounded-full w-fit mx-auto mb-4">
              <Phone className="h-8 w-8 text-purple-600 dark:text-purple-400" />
            </div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Phone Support</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">Call us for urgent issues</p>
            <Button variant="outline" className="w-full bg-transparent">
              Call Now
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Resources */}
      <Card>
        <CardHeader>
          <CardTitle>Resources</CardTitle>
          <CardDescription>Helpful guides and documentation</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {resources.map((resource, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors cursor-pointer"
              >
                <div className="flex items-center space-x-4">
                  <div className="p-2 bg-gray-100 dark:bg-gray-800 rounded-lg">
                    <resource.icon className="h-5 w-5 text-gray-600 dark:text-gray-300" />
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900 dark:text-white">{resource.title}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{resource.description}</p>
                    <Badge variant="secondary" className="mt-1">
                      {resource.type}
                    </Badge>
                  </div>
                </div>
                <ChevronRight className="h-5 w-5 text-gray-400" />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* FAQ */}
      <Card>
        <CardHeader>
          <CardTitle>Frequently Asked Questions</CardTitle>
          <CardDescription>Quick answers to common questions</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {faqItems.map((item, index) => (
              <div key={index} className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <HelpCircle className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                      <h3 className="font-medium text-gray-900 dark:text-white">{item.question}</h3>
                      <Badge variant="outline">{item.category}</Badge>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 ml-6">{item.answer}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Contact Info */}
      <Card>
        <CardHeader>
          <CardTitle>Contact Information</CardTitle>
          <CardDescription>Other ways to reach us</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <h3 className="font-medium text-gray-900 dark:text-white mb-2">Business Hours</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">Monday - Friday: 9:00 AM - 6:00 PM PST</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Saturday - Sunday: 10:00 AM - 4:00 PM PST</p>
              </div>
              <div>
                <h3 className="font-medium text-gray-900 dark:text-white mb-2">Response Times</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">Live Chat: Immediate</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Email: Within 24 hours</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Phone: Within 4 hours</p>
              </div>
            </div>
            <div className="space-y-4">
              <div>
                <h3 className="font-medium text-gray-900 dark:text-white mb-2">Emergency Support</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">For critical issues affecting your business</p>
                <Button variant="outline" className="mt-2 bg-transparent">
                  <Zap className="h-4 w-4 mr-2" />
                  Emergency Contact
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
