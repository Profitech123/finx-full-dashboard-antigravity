"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Textarea } from "@/components/ui/textarea"

const uaeBanks = [
  "ADIB", "ENBD", "ADCB", "Mashreq", "FAB", "HSBC", "CBD", "RAKBANK", "SIB", "DIB", "SCB", "NBF"
]

interface BankRM {
  id?: number
  name: string
  email: string
  phone: string
  bank: string
  initials: string
  color: string
}

interface BankRmModalProps {
  isOpen: boolean
  onClose: () => void
  editingRM?: BankRM | null
}

export function BankRmModal({ isOpen, onClose, editingRM }: BankRmModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    bank: "",
    notes: ""
  })

  useEffect(() => {
    if (editingRM) {
      setFormData({
        name: editingRM.name,
        email: editingRM.email,
        phone: editingRM.phone,
        bank: editingRM.bank,
        notes: ""
      })
    } else {
      setFormData({
        name: "",
        email: "",
        phone: "",
        bank: "",
        notes: ""
      })
    }
  }, [editingRM, isOpen])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Here you would typically save the data
    console.log("Saving Bank RM:", formData)
    onClose()
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>
            {editingRM ? "Edit Bank RM" : "Add New Bank RM"}
          </DialogTitle>
          <DialogDescription>
            {editingRM ? "Update the bank relationship manager details." : "Add a new bank relationship manager to your contacts."}
          </DialogDescription>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => handleInputChange("name", e.target.value)}
                placeholder="Enter full name"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="bank">Bank</Label>
              <Select value={formData.bank} onValueChange={(value) => handleInputChange("bank", value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select bank" />
                </SelectTrigger>
                <SelectContent>
                  {uaeBanks.map((bank) => (
                    <SelectItem key={bank} value={bank}>{bank}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">Email Address</Label>
            <Input
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) => handleInputChange("email", e.target.value)}
              placeholder="Enter email address"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone">Phone Number</Label>
            <Input
              id="phone"
              value={formData.phone}
              onChange={(e) => handleInputChange("phone", e.target.value)}
              placeholder="+971 50 123 4567"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes">Notes (Optional)</Label>
            <Textarea
              id="notes"
              value={formData.notes}
              onChange={(e) => handleInputChange("notes", e.target.value)}
              placeholder="Add any additional notes about this RM..."
              rows={3}
            />
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit">
              {editingRM ? "Update RM" : "Add RM"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
