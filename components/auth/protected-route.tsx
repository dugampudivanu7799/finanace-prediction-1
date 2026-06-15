"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useAppStore } from "@/lib/store"

interface ProtectedRouteProps {
  children: React.ReactNode
}

export default function ProtectedRoute({ children }: ProtectedRouteProps) {
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()
  const { setCurrentUser } = useAppStore()

  useEffect(() => {
    const checkAuth = () => {
      const isAuthenticated = localStorage.getItem("isAuthenticated")
      const userData = localStorage.getItem("user")

      if (!isAuthenticated || !userData) {
        router.push("/login")
        return
      }

      try {
        const user = JSON.parse(userData)
        setCurrentUser(user)
        setIsLoading(false)
      } catch (error) {
        console.error("Error parsing user data:", error)
        localStorage.removeItem("isAuthenticated")
        localStorage.removeItem("user")
        router.push("/login")
      }
    }

    checkAuth()
  }, [router, setCurrentUser])

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold">F</span>
          </div>
          <div className="text-lg font-semibold text-gray-900 dark:text-white">Loading Finserv AI...</div>
        </div>
      </div>
    )
  }

  return <>{children}</>
}
