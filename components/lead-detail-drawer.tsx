"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import {
  Phone,
  Mail,
  MapPin,
  Calendar,
  DollarSign,
  FileText,
  MessageSquare,
  Edit,
  Save,
  X,
  Plus,
  Clock,
} from "lucide-react"

interface Lead {
  id: number
  name: string
  email: string
  phone: string
  status: string
  source: string
  assignedTo: string
  createdAt: string
  lastContact: string
  loanAmount: string
  propertyType: string
  location: string
  progress: number
  notes: string[]
  documents: string[]
  activities: Array<{
    id: number
    type: string
    description: string
    timestamp: string
    user: string
  }>
}

interface LeadDetailDrawerProps {
  lead: Lead
  onClose: () => void
  onUpdate: (lead: Lead) => void
}

export function LeadDetailDrawer({ lead, onClose, onUpdate }: LeadDetailDrawerProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [editedLead, setEditedLead] = useState(lead)
  const [newNote, setNewNote] = useState("")

  const handleSave = () => {
    onUpdate(editedLead)
    setIsEditing(false)
  }

  const handleAddNote = () => {
    if (newNote.trim()) {
      const updatedLead = {
        ...editedLead,
        notes: [...editedLead.notes, newNote.trim()],
      }
      setEditedLead(updatedLead)
      setNewNote("")
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "New":
        return "bg-blue-100 text-blue-800 hover:bg-blue-100"
      case "In Progress":
        return "bg-yellow-100 text-yellow-800 hover:bg-yellow-100"
      case "Qualified":
        return "bg-green-100 text-green-800 hover:bg-green-100"
      case "Closed":
        return "bg-gray-100 text-gray-800 hover:bg-gray-100"
      default:
        return "bg-gray-100 text-gray-800 hover:bg-gray-100"
    }
  }

  const getActivityIcon = (type: string) => {
    switch (type) {
      case "call":
        return <Phone className="h-4 w-4 text-blue-600" />
      case "email":
        return <Mail className="h-4 w-4 text-green-600" />
      case "meeting":
        return <Calendar className="h-4 w-4 text-purple-600" />
      case "note":
        return <MessageSquare className="h-4 w-4 text-orange-600" />
      case "document":
        return <FileText className="h-4 w-4 text-red-600" />
      default:
        return <Clock className="h-4 w-4 text-gray-600" />
    }
  }

  return (
    <div className="fixed inset-0 z-50 lg:inset-y-0 lg:right-0 lg:left-auto lg:w-96 bg-white shadow-xl border-l overflow-hidden">
      <div className="flex flex-col h-full">
        {/* Header - Mobile Optimized */}
        <div className="flex items-center justify-between p-3 md:p-4 border-b bg-white">
          <h2 className="text-lg font-semibold">Lead Details</h2>
          <div className="flex items-center gap-2">
            {isEditing ? (
              <>
                <Button size="sm" onClick={handleSave} className="text-xs">
                  <Save className="h-4 w-4 mr-1" />
                  Save
                </Button>
                <Button size="sm" variant="outline" onClick={() => setIsEditing(false)} className="text-xs">
                  Cancel
                </Button>
              </>
            ) : (
              <Button size="sm" variant="outline" onClick={() => setIsEditing(true)} className="text-xs">
                <Edit className="h-4 w-4 mr-1" />
                Edit
              </Button>
            )}
            <Button size="sm" variant="ghost" onClick={onClose}>
              <X className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Content - Mobile Scrollable */}
        <div className="flex-1 overflow-auto">
          <div className="p-3 md:p-4 space-y-4 md:space-y-6">
            {/* Basic Info - Mobile Optimized */}
            <div className="space-y-3 md:space-y-4">
              <div className="flex items-center gap-3">
                <Avatar className="h-10 w-10 md:h-12 md:w-12 flex-shrink-0">
                  <AvatarImage src="/placeholder.svg?height=48&width=48" />
                  <AvatarFallback>
                    {lead.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  {isEditing ? (
                    <Input
                      value={editedLead.name}
                      onChange={(e) => setEditedLead({ ...editedLead, name: e.target.value })}
                      className="font-semibold text-base md:text-lg"
                    />
                  ) : (
                    <h3 className="font-semibold text-base md:text-lg truncate">{lead.name}</h3>
                  )}
                  <Badge variant="secondary" className={`${getStatusColor(lead.status)} mt-1`}>
                    {lead.status}
                  </Badge>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm">
                  <Mail className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                  {isEditing ? (
                    <Input
                      value={editedLead.email}
                      onChange={(e) => setEditedLead({ ...editedLead, email: e.target.value })}
                      type="email"
                      className="text-sm"
                    />
                  ) : (
                    <span className="truncate">{lead.email}</span>
                  )}
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Phone className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                  {isEditing ? (
                    <Input
                      value={editedLead.phone}
                      onChange={(e) => setEditedLead({ ...editedLead, phone: e.target.value })}
                      type="tel"
                      className="text-sm"
                    />
                  ) : (
                    <span>{lead.phone}</span>
                  )}
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <MapPin className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                  {isEditing ? (
                    <Input
                      value={editedLead.location}
                      onChange={(e) => setEditedLead({ ...editedLead, location: e.target.value })}
                      className="text-sm"
                    />
                  ) : (
                    <span className="truncate">{lead.location}</span>
                  )}
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <DollarSign className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                  {isEditing ? (
                    <Input
                      value={editedLead.loanAmount}
                      onChange={(e) => setEditedLead({ ...editedLead, loanAmount: e.target.value })}
                      className="text-sm"
                    />
                  ) : (
                    <span className="truncate">{lead.loanAmount}</span>
                  )}
                </div>
              </div>

              {/* Progress - Mobile Optimized */}
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Progress</span>
                  <span>{lead.progress}%</span>
                </div>
                <Progress value={lead.progress} className="h-2" />
              </div>
            </div>

            {/* Tabs - Mobile Optimized */}
            <Tabs defaultValue="activity" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="activity" className="text-xs md:text-sm">
                  Activity
                </TabsTrigger>
                <TabsTrigger value="notes" className="text-xs md:text-sm">
                  Notes
                </TabsTrigger>
                <TabsTrigger value="documents" className="text-xs md:text-sm">
                  Documents
                </TabsTrigger>
              </TabsList>

              <TabsContent value="activity" className="space-y-3 md:space-y-4 mt-3 md:mt-4">
                <div className="space-y-3">
                  {lead.activities.map((activity) => (
                    <div key={activity.id} className="flex items-start gap-3 p-3 bg-muted/50 rounded-lg">
                      <div className="flex-shrink-0 mt-0.5">{getActivityIcon(activity.type)}</div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm">{activity.description}</p>
                        <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
                          <span className="truncate">{activity.user}</span>
                          <span>•</span>
                          <span>{activity.timestamp}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="notes" className="space-y-3 md:space-y-4 mt-3 md:mt-4">
                <div className="space-y-3">
                  <div className="flex flex-col sm:flex-row gap-2">
                    <Textarea
                      placeholder="Add a note..."
                      value={newNote}
                      onChange={(e) => setNewNote(e.target.value)}
                      className="flex-1 min-h-[80px] text-sm"
                    />
                    <Button size="sm" onClick={handleAddNote} className="sm:self-start">
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                  {editedLead.notes.map((note, index) => (
                    <div key={index} className="p-3 bg-muted/50 rounded-lg">
                      <p className="text-sm">{note}</p>
                    </div>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="documents" className="space-y-3 md:space-y-4 mt-3 md:mt-4">
                <div className="space-y-3">
                  {lead.documents.map((doc, index) => (
                    <div key={index} className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                      <FileText className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                      <span className="text-sm flex-1 truncate">{doc}</span>
                      <Button size="sm" variant="ghost" className="text-xs">
                        View
                      </Button>
                    </div>
                  ))}
                  <Button variant="outline" className="w-full bg-transparent">
                    <Plus className="h-4 w-4 mr-2" />
                    Upload Document
                  </Button>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>

        {/* Footer Actions - Mobile Optimized */}
        <div className="p-3 md:p-4 border-t bg-muted/20">
          <div className="flex gap-2">
            <Button className="flex-1 h-10">
              <Phone className="h-4 w-4 mr-2" />
              Call
            </Button>
            <Button variant="outline" className="flex-1 h-10 bg-transparent">
              <Mail className="h-4 w-4 mr-2" />
              Email
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
