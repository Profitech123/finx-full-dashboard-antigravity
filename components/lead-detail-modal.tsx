"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Phone,
  Mail,
  DollarSign,
  FileText,
  MessageSquare,
  Edit,
  Save,
  X,
  Plus,
  Clock,
  Building2,
  User,
  CheckCircle,
  AlertCircle,
  Download,
} from "lucide-react"

interface Lead {
  id: number
  name: string
  email: string
  phone: string
  nationality: string
  visaStatus: string
  loanType: string
  loanAmount: string
  bankPreference: string
  progress: number
  stage: string
  stageBadge: string
  company: string
  companyCategory: string
  salary: string
  location: string
  propertyType: string
  createdAt: string
  lastContact: string
  avatar: string
}

interface LeadDetailModalProps {
  lead: Lead
  onClose: () => void
  onUpdate: (lead: Lead) => void
}

const progressStages = [
  { name: "Initial Review", progress: 20, color: "bg-gray-400" },
  { name: "Documentation", progress: 40, color: "bg-blue-500" },
  { name: "Bank Review", progress: 60, color: "bg-yellow-500" },
  { name: "Bank Approval", progress: 80, color: "bg-green-500" },
  { name: "Final Approval", progress: 100, color: "bg-green-600" },
]

const documents = [
  { name: "Emirates ID", status: "uploaded", uploadedAt: "2024-01-15" },
  { name: "Salary Certificate", status: "uploaded", uploadedAt: "2024-01-15" },
  { name: "Bank Statements", status: "pending", uploadedAt: null },
  { name: "Property Valuation", status: "pending", uploadedAt: null },
  { name: "NOC from Employer", status: "uploaded", uploadedAt: "2024-01-16" },
]

const activities = [
  {
    id: 1,
    type: "call",
    description: "Initial consultation call completed",
    timestamp: "2024-01-15 10:30 AM",
    user: "Ahmed Hassan",
  },
  {
    id: 2,
    type: "email",
    description: "Welcome email sent with document checklist",
    timestamp: "2024-01-15 11:00 AM",
    user: "System",
  },
  {
    id: 3,
    type: "document",
    description: "Emirates ID and Salary Certificate uploaded",
    timestamp: "2024-01-15 02:30 PM",
    user: "Sarah Al-Mansouri",
  },
  {
    id: 4,
    type: "note",
    description: "Client prefers Islamic banking products",
    timestamp: "2024-01-15 03:15 PM",
    user: "Ahmed Hassan",
  },
]

const notes = [
  "Client is a first-time buyer looking for a villa in Dubai Marina",
  "Prefers Islamic banking products - interested in Murabaha",
  "Has stable employment with ADNOC for 5+ years",
  "Budget is flexible, can increase down payment if needed",
]

export function LeadDetailModal({ lead, onClose, onUpdate }: LeadDetailModalProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [editedLead, setEditedLead] = useState(lead)
  const [newNote, setNewNote] = useState("")

  const handleSave = () => {
    onUpdate(editedLead)
    setIsEditing(false)
  }

  const handleAddNote = () => {
    if (newNote.trim()) {
      // In a real app, this would add to the notes array
      setNewNote("")
    }
  }

  const getActivityIcon = (type: string) => {
    switch (type) {
      case "call":
        return <Phone className="h-4 w-4 text-blue-600" />
      case "email":
        return <Mail className="h-4 w-4 text-green-600" />
      case "document":
        return <FileText className="h-4 w-4 text-purple-600" />
      case "note":
        return <MessageSquare className="h-4 w-4 text-orange-600" />
      default:
        return <Clock className="h-4 w-4 text-gray-600" />
    }
  }

  const getDocumentStatus = (status: string) => {
    switch (status) {
      case "uploaded":
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case "pending":
        return <AlertCircle className="h-4 w-4 text-yellow-600" />
      case "rejected":
        return <X className="h-4 w-4 text-red-600" />
      default:
        return <Clock className="h-4 w-4 text-gray-600" />
    }
  }

  const currentStageIndex = progressStages.findIndex((stage) => stage.name === lead.stage)

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-hidden">
        <DialogHeader>
          <DialogTitle className="flex items-center justify-between">
            <span>Lead Details</span>
            <div className="flex items-center gap-2">
              {isEditing ? (
                <>
                  <Button size="sm" onClick={handleSave}>
                    <Save className="h-4 w-4 mr-1" />
                    Save
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => setIsEditing(false)}>
                    Cancel
                  </Button>
                </>
              ) : (
                <Button size="sm" variant="outline" onClick={() => setIsEditing(true)}>
                  <Edit className="h-4 w-4 mr-1" />
                  Edit
                </Button>
              )}
            </div>
          </DialogTitle>
        </DialogHeader>

        <div className="overflow-auto">
          <div className="space-y-6">
            {/* Lead Profile */}
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-start gap-6">
                  <Avatar className="h-16 w-16">
                    <AvatarImage src={lead.avatar || "/placeholder.svg"} />
                    <AvatarFallback className="text-lg">
                      {lead.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>

                  <div className="flex-1 space-y-4">
                    <div className="flex items-start justify-between">
                      <div>
                        <h2 className="text-2xl font-bold">{lead.name}</h2>
                        <p className="text-muted-foreground">{lead.nationality}</p>
                        {lead.visaStatus !== "N/A" && (
                          <p className="text-sm text-muted-foreground">{lead.visaStatus}</p>
                        )}
                      </div>
                      <Badge variant="secondary" className={lead.stageBadge}>
                        {lead.stage}
                      </Badge>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div className="flex items-center gap-2">
                        <Mail className="h-4 w-4 text-muted-foreground" />
                        <span>{lead.email}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Phone className="h-4 w-4 text-muted-foreground" />
                        <span>{lead.phone}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Building2 className="h-4 w-4 text-muted-foreground" />
                        <span>{lead.company}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <DollarSign className="h-4 w-4 text-muted-foreground" />
                        <span>{lead.salary}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <Button>
                        <Phone className="h-4 w-4 mr-2" />
                        Call
                      </Button>
                      <Button variant="outline">
                        <Mail className="h-4 w-4 mr-2" />
                        Email
                      </Button>
                      <Button variant="outline">
                        <MessageSquare className="h-4 w-4 mr-2" />
                        WhatsApp
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Progress Tracker */}
            <Card>
              <CardHeader>
                <CardTitle>Application Progress</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between text-sm">
                    <span>Overall Progress</span>
                    <span>{lead.progress}%</span>
                  </div>
                  <Progress value={lead.progress} className="h-3" />

                  <div className="flex justify-between items-center">
                    {progressStages.map((stage, index) => (
                      <div key={stage.name} className="flex flex-col items-center text-center">
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-sm ${
                            index <= currentStageIndex ? stage.color : "bg-gray-300"
                          }`}
                        >
                          {index <= currentStageIndex ? <CheckCircle className="h-4 w-4" /> : <span>{index + 1}</span>}
                        </div>
                        <span className="text-xs mt-1 max-w-16">{stage.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Loan Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Loan Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Loan Type:</span>
                    <span className="font-medium">{lead.loanType}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Loan Amount:</span>
                    <span className="font-medium">{lead.loanAmount}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Bank Preference:</span>
                    <Badge variant="outline">{lead.bankPreference}</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Property Type:</span>
                    <span className="font-medium">{lead.propertyType}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Location:</span>
                    <span className="font-medium">{lead.location}</span>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Employment Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Company:</span>
                    <span className="font-medium">{lead.company}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Category:</span>
                    <Badge variant="outline">{lead.companyCategory}</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Monthly Salary:</span>
                    <span className="font-medium">{lead.salary}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Created:</span>
                    <span className="font-medium">{lead.createdAt}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Last Contact:</span>
                    <span className="font-medium">{lead.lastContact}</span>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Tabs for detailed information */}
            <Tabs defaultValue="documents" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="documents">Documents</TabsTrigger>
                <TabsTrigger value="activity">Activity</TabsTrigger>
                <TabsTrigger value="notes">Notes</TabsTrigger>
              </TabsList>

              <TabsContent value="documents" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      Document Checklist
                      <Button size="sm">
                        <Plus className="h-4 w-4 mr-1" />
                        Upload
                      </Button>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {documents.map((doc, index) => (
                        <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                          <div className="flex items-center gap-3">
                            {getDocumentStatus(doc.status)}
                            <div>
                              <span className="font-medium">{doc.name}</span>
                              {doc.uploadedAt && (
                                <p className="text-sm text-muted-foreground">Uploaded: {doc.uploadedAt}</p>
                              )}
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge variant={doc.status === "uploaded" ? "default" : "secondary"}>{doc.status}</Badge>
                            {doc.status === "uploaded" && (
                              <Button variant="ghost" size="sm">
                                <Download className="h-4 w-4" />
                              </Button>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="activity" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Activity Timeline</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {activities.map((activity) => (
                        <div key={activity.id} className="flex items-start gap-4 p-3 border-l-2 border-muted">
                          <div className="flex-shrink-0 mt-0.5">{getActivityIcon(activity.type)}</div>
                          <div className="flex-1">
                            <p className="font-medium">{activity.description}</p>
                            <div className="flex items-center gap-2 mt-1 text-sm text-muted-foreground">
                              <Clock className="h-3 w-3" />
                              <span>{activity.timestamp}</span>
                              <span>•</span>
                              <span>{activity.user}</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="notes" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Notes</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex gap-2">
                      <Textarea
                        placeholder="Add a note..."
                        value={newNote}
                        onChange={(e) => setNewNote(e.target.value)}
                        className="flex-1"
                      />
                      <Button onClick={handleAddNote}>
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>

                    <div className="space-y-3">
                      {notes.map((note, index) => (
                        <div key={index} className="p-3 bg-muted/50 rounded-lg">
                          <p className="text-sm">{note}</p>
                          <div className="flex items-center gap-2 mt-2 text-xs text-muted-foreground">
                            <User className="h-3 w-3" />
                            <span>Ahmed Hassan</span>
                            <span>•</span>
                            <span>2 hours ago</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
