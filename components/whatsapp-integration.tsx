"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { MessageSquare, Send, Phone, FileText, ImageIcon, CheckCircle, Clock, User } from "lucide-react"

const messageTemplates = [
  {
    id: 1,
    name: "Welcome Message",
    category: "greeting",
    language: "en",
    content: "Welcome to FinX Mortgages! 🏠 I'm here to help you with your mortgage needs. How can I assist you today?",
    variables: [],
  },
  {
    id: 2,
    name: "Document Request",
    category: "documents",
    language: "en",
    content:
      "Hi {{client_name}}, we need the following documents for your mortgage application: {{document_list}}. Please upload them at your earliest convenience.",
    variables: ["client_name", "document_list"],
  },
  {
    id: 3,
    name: "Application Status Update",
    category: "status",
    language: "en",
    content: "Great news {{client_name}}! Your mortgage application has been {{status}}. Next steps: {{next_steps}}",
    variables: ["client_name", "status", "next_steps"],
  },
  {
    id: 4,
    name: "Meeting Reminder",
    category: "appointment",
    language: "en",
    content:
      "Reminder: You have a meeting scheduled with {{advisor_name}} on {{date}} at {{time}}. Location: {{location}}",
    variables: ["advisor_name", "date", "time", "location"],
  },
  {
    id: 5,
    name: "Arabic Welcome",
    category: "greeting",
    language: "ar",
    content:
      "أهلاً وسهلاً بك في فينكس للرهن العقاري! 🏠 أنا هنا لمساعدتك في احتياجاتك للرهن العقاري. كيف يمكنني مساعدتك اليوم؟",
    variables: [],
  },
]

const recentMessages = [
  {
    id: 1,
    clientName: "Ahmed Al-Mansouri",
    clientPhone: "+971501234567",
    lastMessage: "Thank you for the update. When can we schedule the property viewing?",
    timestamp: "2 minutes ago",
    status: "unread",
    type: "incoming",
  },
  {
    id: 2,
    clientName: "Sarah Johnson",
    clientPhone: "+971551234567",
    lastMessage: "Documents uploaded successfully ✅",
    timestamp: "15 minutes ago",
    status: "read",
    type: "outgoing",
  },
  {
    id: 3,
    clientName: "Mohammed Ali",
    clientPhone: "+971521234567",
    lastMessage: "Can you help me understand the Islamic banking options?",
    timestamp: "1 hour ago",
    status: "unread",
    type: "incoming",
  },
  {
    id: 4,
    clientName: "Fatima Hassan",
    clientPhone: "+971561234567",
    lastMessage: "Your pre-approval has been confirmed! 🎉",
    timestamp: "2 hours ago",
    status: "delivered",
    type: "outgoing",
  },
]

interface WhatsAppIntegrationProps {
  onSendMessage?: (message: any) => void
}

export function WhatsAppIntegration({ onSendMessage }: WhatsAppIntegrationProps) {
  const [selectedTemplate, setSelectedTemplate] = useState("")
  const [customMessage, setCustomMessage] = useState("")
  const [selectedClient, setSelectedClient] = useState("")
  const [templateVariables, setTemplateVariables] = useState<Record<string, string>>({})

  const handleSendTemplate = () => {
    const template = messageTemplates.find((t) => t.id.toString() === selectedTemplate)
    if (!template || !selectedClient) return

    let message = template.content
    Object.entries(templateVariables).forEach(([key, value]) => {
      message = message.replace(`{{${key}}}`, value)
    })

    onSendMessage?.({
      type: "template",
      template: template.name,
      message,
      client: selectedClient,
      timestamp: new Date().toISOString(),
    })

    // Reset form
    setSelectedTemplate("")
    setTemplateVariables({})
    setSelectedClient("")
  }

  const handleSendCustom = () => {
    if (!customMessage || !selectedClient) return

    onSendMessage?.({
      type: "custom",
      message: customMessage,
      client: selectedClient,
      timestamp: new Date().toISOString(),
    })

    setCustomMessage("")
    setSelectedClient("")
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "delivered":
        return <CheckCircle className="h-4 w-4 text-blue-600" />
      case "read":
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case "unread":
        return <Clock className="h-4 w-4 text-yellow-600" />
      default:
        return <Clock className="h-4 w-4 text-gray-600" />
    }
  }

  const selectedTemplateData = messageTemplates.find((t) => t.id.toString() === selectedTemplate)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <MessageSquare className="h-6 w-6 text-green-600" />
            WhatsApp Business Integration
          </h2>
          <p className="text-muted-foreground">Manage client communications via WhatsApp</p>
        </div>
        <div className="flex items-center gap-2">
          <Badge className="bg-green-100 text-green-800">
            <CheckCircle className="h-3 w-3 mr-1" />
            Connected
          </Badge>
          <Badge variant="outline">Business Account</Badge>
        </div>
      </div>

      <Tabs defaultValue="messages" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="messages">Recent Messages</TabsTrigger>
          <TabsTrigger value="send">Send Message</TabsTrigger>
          <TabsTrigger value="templates">Templates</TabsTrigger>
        </TabsList>

        {/* Recent Messages */}
        <TabsContent value="messages">
          <Card className="bg-white shadow-sm border-0">
            <CardHeader>
              <CardTitle>Recent Conversations</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentMessages.map((message) => (
                  <div key={message.id} className="flex items-start gap-4 p-4 border rounded-lg hover:bg-gray-50">
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                      <User className="h-5 w-5 text-green-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="font-medium">{message.clientName}</h4>
                        <div className="flex items-center gap-2">
                          {getStatusIcon(message.status)}
                          <span className="text-sm text-muted-foreground">{message.timestamp}</span>
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground mb-1">{message.clientPhone}</p>
                      <p className="text-sm">{message.lastMessage}</p>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" className="bg-transparent">
                        <MessageSquare className="h-4 w-4 mr-1" />
                        Reply
                      </Button>
                      <Button size="sm" variant="outline" className="bg-transparent">
                        <Phone className="h-4 w-4 mr-1" />
                        Call
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Send Message */}
        <TabsContent value="send">
          <div className="grid gap-6 lg:grid-cols-2">
            <Card className="bg-white shadow-sm border-0">
              <CardHeader>
                <CardTitle>Send Custom Message</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Select Client</label>
                  <Select value={selectedClient} onValueChange={setSelectedClient}>
                    <SelectTrigger>
                      <SelectValue placeholder="Choose client" />
                    </SelectTrigger>
                    <SelectContent>
                      {recentMessages.map((message) => (
                        <SelectItem key={message.id} value={message.clientPhone}>
                          {message.clientName} - {message.clientPhone}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Message</label>
                  <Textarea
                    value={customMessage}
                    onChange={(e) => setCustomMessage(e.target.value)}
                    placeholder="Type your message here..."
                    rows={6}
                  />
                  <div className="text-xs text-muted-foreground">{customMessage.length}/1000 characters</div>
                </div>

                <div className="flex gap-2">
                  <Button onClick={handleSendCustom} className="flex-1">
                    <Send className="h-4 w-4 mr-2" />
                    Send Message
                  </Button>
                  <Button variant="outline" className="bg-transparent">
                    <ImageIcon className="h-4 w-4 mr-2" />
                    Attach
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white shadow-sm border-0">
              <CardHeader>
                <CardTitle>Send Template Message</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Select Client</label>
                  <Select value={selectedClient} onValueChange={setSelectedClient}>
                    <SelectTrigger>
                      <SelectValue placeholder="Choose client" />
                    </SelectTrigger>
                    <SelectContent>
                      {recentMessages.map((message) => (
                        <SelectItem key={message.id} value={message.clientPhone}>
                          {message.clientName} - {message.clientPhone}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Message Template</label>
                  <Select value={selectedTemplate} onValueChange={setSelectedTemplate}>
                    <SelectTrigger>
                      <SelectValue placeholder="Choose template" />
                    </SelectTrigger>
                    <SelectContent>
                      {messageTemplates.map((template) => (
                        <SelectItem key={template.id} value={template.id.toString()}>
                          <div className="flex items-center gap-2">
                            <Badge variant="outline" className="text-xs">
                              {template.language.toUpperCase()}
                            </Badge>
                            {template.name}
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {selectedTemplateData && selectedTemplateData.variables.length > 0 && (
                  <div className="space-y-3">
                    <label className="text-sm font-medium">Template Variables</label>
                    {selectedTemplateData.variables.map((variable) => (
                      <div key={variable} className="space-y-1">
                        <label className="text-xs text-muted-foreground">{variable}</label>
                        <Input
                          placeholder={`Enter ${variable}`}
                          value={templateVariables[variable] || ""}
                          onChange={(e) =>
                            setTemplateVariables({
                              ...templateVariables,
                              [variable]: e.target.value,
                            })
                          }
                        />
                      </div>
                    ))}
                  </div>
                )}

                {selectedTemplateData && (
                  <div className="p-3 bg-gray-50 rounded-lg">
                    <label className="text-xs font-medium text-muted-foreground">Preview:</label>
                    <p className="text-sm mt-1">
                      {selectedTemplateData.variables.reduce((content, variable) => {
                        return content.replace(`{{${variable}}}`, templateVariables[variable] || `[${variable}]`)
                      }, selectedTemplateData.content)}
                    </p>
                  </div>
                )}

                <Button onClick={handleSendTemplate} className="w-full">
                  <Send className="h-4 w-4 mr-2" />
                  Send Template
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Templates Management */}
        <TabsContent value="templates">
          <Card className="bg-white shadow-sm border-0">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                Message Templates
                <Button size="sm">
                  <FileText className="h-4 w-4 mr-2" />
                  Create Template
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {messageTemplates.map((template) => (
                  <div key={template.id} className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium">{template.name}</h4>
                      <div className="flex items-center gap-1">
                        <Badge variant="outline" className="text-xs">
                          {template.language.toUpperCase()}
                        </Badge>
                        <Badge variant="outline" className="text-xs capitalize">
                          {template.category}
                        </Badge>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3 line-clamp-3">{template.content}</p>
                    {template.variables.length > 0 && (
                      <div className="mb-3">
                        <p className="text-xs font-medium mb-1">Variables:</p>
                        <div className="flex flex-wrap gap-1">
                          {template.variables.map((variable) => (
                            <Badge key={variable} variant="outline" className="text-xs">
                              {variable}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                        Edit
                      </Button>
                      <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                        Use
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
