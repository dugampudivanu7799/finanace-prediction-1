"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Shield, Users, Eye, Edit, Trash2, Plus, Settings, Database, UserCheck } from "lucide-react"

const roles = [
  {
    id: 1,
    name: "Admin",
    description: "Full access to all features and settings",
    members: 2,
    permissions: {
      read: true,
      write: true,
      delete: true,
      admin: true,
    },
    color: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400",
  },
  {
    id: 2,
    name: "Manager",
    description: "Manage teams and projects",
    members: 3,
    permissions: {
      read: true,
      write: true,
      delete: true,
      admin: false,
    },
    color: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400",
  },
  {
    id: 3,
    name: "Developer",
    description: "Access to development resources",
    members: 8,
    permissions: {
      read: true,
      write: true,
      delete: false,
      admin: false,
    },
    color: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400",
  },
  {
    id: 4,
    name: "Designer",
    description: "Access to design tools and assets",
    members: 4,
    permissions: {
      read: true,
      write: true,
      delete: false,
      admin: false,
    },
    color: "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400",
  },
  {
    id: 5,
    name: "Viewer",
    description: "Read-only access to projects",
    members: 12,
    permissions: {
      read: true,
      write: false,
      delete: false,
      admin: false,
    },
    color: "bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400",
  },
]

const permissionCategories = [
  {
    name: "Projects",
    permissions: [
      { name: "View Projects", key: "projects_view" },
      { name: "Create Projects", key: "projects_create" },
      { name: "Edit Projects", key: "projects_edit" },
      { name: "Delete Projects", key: "projects_delete" },
    ],
  },
  {
    name: "Users",
    permissions: [
      { name: "View Users", key: "users_view" },
      { name: "Invite Users", key: "users_invite" },
      { name: "Edit Users", key: "users_edit" },
      { name: "Remove Users", key: "users_remove" },
    ],
  },
  {
    name: "Finance",
    permissions: [
      { name: "View Transactions", key: "finance_view" },
      { name: "Create Invoices", key: "finance_create" },
      { name: "Edit Payments", key: "finance_edit" },
      { name: "Export Data", key: "finance_export" },
    ],
  },
  {
    name: "Settings",
    permissions: [
      { name: "View Settings", key: "settings_view" },
      { name: "Edit Organization", key: "settings_org" },
      { name: "Manage Integrations", key: "settings_integrations" },
      { name: "Admin Panel", key: "settings_admin" },
    ],
  },
]

export default function PermissionsContent() {
  const totalMembers = roles.reduce((sum, role) => sum + role.members, 0)

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Permissions</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">Manage roles and permissions for your team</p>
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Create Role
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Roles</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{roles.length}</p>
              </div>
              <Shield className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Members</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{totalMembers}</p>
              </div>
              <Users className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Permission Groups</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{permissionCategories.length}</p>
              </div>
              <Settings className="h-8 w-8 text-purple-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Active Policies</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">24</p>
              </div>
              <UserCheck className="h-8 w-8 text-orange-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Roles */}
      <Card>
        <CardHeader>
          <CardTitle>Roles & Access Levels</CardTitle>
          <CardDescription>Manage different permission levels for your team</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {roles.map((role) => (
              <div
                key={role.id}
                className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"
              >
                <div className="flex items-center justify-between mb-3">
                  <Badge className={role.color}>{role.name}</Badge>
                  <div className="flex items-center space-x-1">
                    <Users className="h-4 w-4 text-gray-500" />
                    <span className="text-sm text-gray-600 dark:text-gray-400">{role.members}</span>
                  </div>
                </div>

                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">{role.description}</p>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Eye className="h-4 w-4 text-gray-500" />
                      <span className="text-sm">Read</span>
                    </div>
                    <div
                      className={`w-2 h-2 rounded-full ${role.permissions.read ? "bg-green-500" : "bg-gray-300"}`}
                    ></div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Edit className="h-4 w-4 text-gray-500" />
                      <span className="text-sm">Write</span>
                    </div>
                    <div
                      className={`w-2 h-2 rounded-full ${role.permissions.write ? "bg-green-500" : "bg-gray-300"}`}
                    ></div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Trash2 className="h-4 w-4 text-gray-500" />
                      <span className="text-sm">Delete</span>
                    </div>
                    <div
                      className={`w-2 h-2 rounded-full ${role.permissions.delete ? "bg-green-500" : "bg-gray-300"}`}
                    ></div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Shield className="h-4 w-4 text-gray-500" />
                      <span className="text-sm">Admin</span>
                    </div>
                    <div
                      className={`w-2 h-2 rounded-full ${role.permissions.admin ? "bg-green-500" : "bg-gray-300"}`}
                    ></div>
                  </div>
                </div>

                <div className="flex space-x-2 mt-4">
                  <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                    <Edit className="h-4 w-4 mr-1" />
                    Edit
                  </Button>
                  <Button variant="outline" size="sm">
                    <Users className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Detailed Permissions */}
      <Card>
        <CardHeader>
          <CardTitle>Detailed Permissions</CardTitle>
          <CardDescription>Configure specific permissions for each category</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {permissionCategories.map((category) => (
              <div key={category.name}>
                <div className="flex items-center space-x-2 mb-4">
                  <Database className="h-5 w-5 text-gray-600 dark:text-gray-300" />
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{category.name}</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {category.permissions.map((permission) => (
                    <div
                      key={permission.key}
                      className="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-700 rounded-lg"
                    >
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{permission.name}</span>
                      <Switch defaultChecked={Math.random() > 0.3} />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
