"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Plus, Edit, Trash2, Search } from "lucide-react"

interface User {
  id: string
  name: string
  email: string
  role: "Admin" | "Analyst" | "Reviewer" | "Viewer"
  status: "Active" | "Inactive" | "Pending"
  lastLogin: string
  department: string
}

const mockUsers: User[] = [
  {
    id: "1",
    name: "Sarah Chen",
    email: "sarah.chen@bnp.com",
    role: "Admin",
    status: "Active",
    lastLogin: "2024-01-15T14:30:00Z",
    department: "Risk Management",
  },
  {
    id: "2",
    name: "Michael Rodriguez",
    email: "michael.rodriguez@bnp.com",
    role: "Analyst",
    status: "Active",
    lastLogin: "2024-01-15T13:45:00Z",
    department: "Credit Analysis",
  },
  {
    id: "3",
    name: "Emily Watson",
    email: "emily.watson@bnp.com",
    role: "Reviewer",
    status: "Active",
    lastLogin: "2024-01-15T12:20:00Z",
    department: "Compliance",
  },
  {
    id: "4",
    name: "David Kim",
    email: "david.kim@bnp.com",
    role: "Viewer",
    status: "Inactive",
    lastLogin: "2024-01-10T09:15:00Z",
    department: "Operations",
  },
]

export function UserManagement() {
  const [users, setUsers] = useState<User[]>(mockUsers)
  const [searchTerm, setSearchTerm] = useState("")
  const [roleFilter, setRoleFilter] = useState("all")
  const [showAddUser, setShowAddUser] = useState(false)

  const getRoleBadgeColor = (role: string) => {
    switch (role) {
      case "Admin":
        return "bg-red-500/10 text-red-500 border-red-500/20"
      case "Analyst":
        return "bg-blue-500/10 text-blue-500 border-blue-500/20"
      case "Reviewer":
        return "bg-green-500/10 text-green-500 border-green-500/20"
      case "Viewer":
        return "bg-gray-500/10 text-gray-500 border-gray-500/20"
      default:
        return "bg-gray-500/10 text-gray-500 border-gray-500/20"
    }
  }

  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case "Active":
        return "bg-green-500/10 text-green-500 border-green-500/20"
      case "Inactive":
        return "bg-red-500/10 text-red-500 border-red-500/20"
      case "Pending":
        return "bg-yellow-500/10 text-yellow-500 border-yellow-500/20"
      default:
        return "bg-gray-500/10 text-gray-500 border-gray-500/20"
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesRole = roleFilter === "all" || user.role === roleFilter
    return matchesSearch && matchesRole
  })

  return (
    <div className="space-y-6">
      {/* User Statistics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="text-2xl font-bold text-foreground">12</div>
            <p className="text-sm text-muted-foreground">Total Users</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="text-2xl font-bold text-green-500">10</div>
            <p className="text-sm text-muted-foreground">Active Users</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="text-2xl font-bold text-red-500">2</div>
            <p className="text-sm text-muted-foreground">Inactive Users</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="text-2xl font-bold text-yellow-500">1</div>
            <p className="text-sm text-muted-foreground">Pending Approval</p>
          </CardContent>
        </Card>
      </div>

      {/* User Management */}
      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <CardTitle className="text-lg">User Management</CardTitle>
            <Button onClick={() => setShowAddUser(true)} className="w-full sm:w-auto">
              <Plus className="h-4 w-4 mr-2" />
              Add User
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {/* Filters */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-6">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search users..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={roleFilter} onValueChange={setRoleFilter}>
              <SelectTrigger className="w-full sm:w-40">
                <SelectValue placeholder="Filter by role" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Roles</SelectItem>
                <SelectItem value="Admin">Admin</SelectItem>
                <SelectItem value="Analyst">Analyst</SelectItem>
                <SelectItem value="Reviewer">Reviewer</SelectItem>
                <SelectItem value="Viewer">Viewer</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Users Table */}
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-2 text-sm font-medium text-muted-foreground">User</th>
                  <th className="text-left py-3 px-2 text-sm font-medium text-muted-foreground hidden sm:table-cell">
                    Role
                  </th>
                  <th className="text-left py-3 px-2 text-sm font-medium text-muted-foreground hidden md:table-cell">
                    Department
                  </th>
                  <th className="text-left py-3 px-2 text-sm font-medium text-muted-foreground hidden lg:table-cell">
                    Status
                  </th>
                  <th className="text-left py-3 px-2 text-sm font-medium text-muted-foreground hidden lg:table-cell">
                    Last Login
                  </th>
                  <th className="text-left py-3 px-2 text-sm font-medium text-muted-foreground">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.map((user) => (
                  <tr key={user.id} className="border-b border-border/50 hover:bg-muted/50">
                    <td className="py-3 px-2">
                      <div>
                        <p className="text-sm font-medium text-foreground">{user.name}</p>
                        <p className="text-xs text-muted-foreground">{user.email}</p>
                        <div className="flex gap-2 mt-1 sm:hidden">
                          <Badge className={getRoleBadgeColor(user.role)}>{user.role}</Badge>
                          <Badge className={getStatusBadgeColor(user.status)}>{user.status}</Badge>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-2 hidden sm:table-cell">
                      <Badge className={getRoleBadgeColor(user.role)}>{user.role}</Badge>
                    </td>
                    <td className="py-3 px-2 hidden md:table-cell">
                      <span className="text-sm text-foreground">{user.department}</span>
                    </td>
                    <td className="py-3 px-2 hidden lg:table-cell">
                      <Badge className={getStatusBadgeColor(user.status)}>{user.status}</Badge>
                    </td>
                    <td className="py-3 px-2 hidden lg:table-cell">
                      <span className="text-sm text-foreground">{formatDate(user.lastLogin)}</span>
                    </td>
                    <td className="py-3 px-2">
                      <div className="flex items-center gap-1">
                        <Button variant="ghost" size="sm">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Role Permissions */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Role Permissions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="grid grid-cols-5 gap-4 text-sm font-medium text-muted-foreground">
              <div>Permission</div>
              <div className="text-center">Admin</div>
              <div className="text-center">Analyst</div>
              <div className="text-center">Reviewer</div>
              <div className="text-center">Viewer</div>
            </div>
            {[
              "View Dashboard",
              "Upload Applications",
              "Evaluate Risk",
              "Approve Applications",
              "Manage Users",
              "System Settings",
              "Export Data",
              "View Analytics",
            ].map((permission, index) => (
              <div key={index} className="grid grid-cols-5 gap-4 items-center py-2 border-b border-border/50">
                <div className="text-sm text-foreground">{permission}</div>
                <div className="text-center">
                  <Switch checked={true} disabled />
                </div>
                <div className="text-center">
                  <Switch checked={index < 6} disabled />
                </div>
                <div className="text-center">
                  <Switch checked={index < 4} disabled />
                </div>
                <div className="text-center">
                  <Switch checked={index < 2} disabled />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
