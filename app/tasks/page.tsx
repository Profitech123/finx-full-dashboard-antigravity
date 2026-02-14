"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Plus, Search, Filter, MoreHorizontal, Calendar, CheckCircle2, Clock, AlertCircle } from "lucide-react"

// Mock data for tasks
const initialTasks = [
  {
    id: 1,
    title: "Follow up with Sarah Ahmed",
    description: "Schedule property viewing for villa in Dubai Marina",
    status: "To Do",
    priority: "High",
    assignee: "Ahmed Hassan",
    dueDate: "2024-01-15",
    category: "Follow-up",
  },
  {
    id: 2,
    title: "Prepare loan documentation",
    description: "Compile all required documents for Mohammed Ali's mortgage application",
    status: "In Progress",
    priority: "Medium",
    assignee: "Fatima Al-Zahra",
    dueDate: "2024-01-16",
    category: "Documentation",
  },
  {
    id: 3,
    title: "Bank meeting preparation",
    description: "Prepare presentation for ADCB partnership meeting",
    status: "To Do",
    priority: "High",
    assignee: "Omar Khalil",
    dueDate: "2024-01-17",
    category: "Meeting",
  },
  {
    id: 4,
    title: "Property valuation review",
    description: "Review valuation report for apartment in Business Bay",
    status: "Done",
    priority: "Low",
    assignee: "Layla Mohammed",
    dueDate: "2024-01-14",
    category: "Review",
  },
  {
    id: 5,
    title: "Client onboarding",
    description: "Complete KYC process for new client Khalid Abdullah",
    status: "In Progress",
    priority: "Medium",
    assignee: "Ahmed Hassan",
    dueDate: "2024-01-18",
    category: "Onboarding",
  },
  {
    id: 6,
    title: "Market research update",
    description: "Update Q1 2024 Dubai real estate market analysis",
    status: "To Do",
    priority: "Low",
    assignee: "Fatima Al-Zahra",
    dueDate: "2024-01-20",
    category: "Research",
  },
]

export default function TasksPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [tasks, setTasks] = useState(initialTasks)

  const filteredTasks = tasks.filter(task =>
    task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    task.assignee.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case "High":
        return <Badge variant="destructive" className="bg-red-100 text-red-700 hover:bg-red-200 border-red-200">High</Badge>
      case "Medium":
        return <Badge variant="secondary" className="bg-yellow-100 text-yellow-700 hover:bg-yellow-200 border-yellow-200">Medium</Badge>
      case "Low":
        return <Badge variant="outline" className="text-gray-600">Low</Badge>
      default:
        return <Badge variant="outline">{priority}</Badge>
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Done":
        return <CheckCircle2 className="h-4 w-4 text-green-500" />
      case "In Progress":
        return <Clock className="h-4 w-4 text-blue-500" />
      default:
        return <AlertCircle className="h-4 w-4 text-gray-400" />
    }
  }

  return (
    <div className="flex-1 space-y-8 p-8 pt-6">
      {/* Header */}
      <div className="flex items-center justify-between space-y-2">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Tasks</h1>
          <p className="text-muted-foreground">
            Track and manage your daily activities and follow-ups.
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline">
            <Filter className="mr-2 h-4 w-4" /> Filter
          </Button>
          <Button>
            <Plus className="mr-2 h-4 w-4" /> New Task
          </Button>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="relative w-64">
            <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search tasks..."
              className="pl-8"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* Tasks Table */}
      <Card className="shadow-sm">
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[400px]">Task</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Priority</TableHead>
                <TableHead>Due Date</TableHead>
                <TableHead>Assigned To</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredTasks.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="h-24 text-center">
                    No tasks found.
                  </TableCell>
                </TableRow>
              ) : (
                filteredTasks.map((task) => (
                  <TableRow key={task.id}>
                    <TableCell>
                      <div>
                        <div className="font-medium">{task.title}</div>
                        <div className="text-xs text-muted-foreground">{task.description}</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        {getStatusIcon(task.status)}
                        <span className="text-sm">{task.status}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      {getPriorityBadge(task.priority)}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center text-sm text-muted-foreground">
                        <Calendar className="mr-2 h-3 w-3" />
                        {task.dueDate}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <div className="h-6 w-6 rounded-full bg-gray-100 flex items-center justify-center text-xs font-medium">
                          {task.assignee.charAt(0)}
                        </div>
                        <span className="text-sm">{task.assignee}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" className="h-8 w-8 p-0">
                            <span className="sr-only">Open menu</span>
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>Mark as Done</DropdownMenuItem>
                          <DropdownMenuItem>Edit Task</DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem className="text-red-600">Delete</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <div className="flex items-center justify-end space-x-2 py-4">
        <div className="text-xs text-muted-foreground">
          Showing {filteredTasks.length} tasks
        </div>
      </div>
    </div>
  )
}
