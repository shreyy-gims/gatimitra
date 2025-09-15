"use client"

import type React from "react"

import { useState } from "react"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { AlertTriangle, Car, User, BookOpen, CreditCard, Ambulance } from "lucide-react"

export default function ReportPage() {
  const [formData, setFormData] = useState({
    carNumber: "",
    violationType: "",
    location: "",
    description: "",
    dateTime: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const userInfo = {
    name: "Shreyansh Arpit",
    id: "DRV001",
    role: "Common Driver",
  }

  const navigation = [
    { label: "Dashboard", href: "/driver/dashboard", icon: <Car className="w-4 h-4" /> },
    { label: "Report Rash Driving", href: "/driver/report", icon: <AlertTriangle className="w-4 h-4" />, active: true },
    { label: "FASTag Balance", href: "/driver/fastag", icon: <CreditCard className="w-4 h-4" /> },
    { label: "Ambulance Alerts", href: "/driver/ambulance-alerts", icon: <Ambulance className="w-4 h-4" /> },
    { label: "Traffic Rules", href: "/driver/traffic-rules", icon: <BookOpen className="w-4 h-4" /> },
    { label: "Account", href: "/driver/account", icon: <User className="w-4 h-4" /> },
  ]

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate form submission
    setTimeout(() => {
      alert("Report submitted successfully!")
      setFormData({
        carNumber: "",
        violationType: "",
        location: "",
        description: "",
        dateTime: "",
      })
      setIsSubmitting(false)
    }, 1000)
  }

  return (
    <DashboardLayout title="Report Rash Driving" userInfo={userInfo} navigation={navigation}>
      <div className="max-w-2xl mx-auto space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-red-600">
              <AlertTriangle className="w-5 h-5" />
              Report Misbehaving / Rash Driving
            </CardTitle>
            <CardDescription>
              Help make roads safer by reporting traffic violations and rash driving incidents
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="carNumber">Car Number *</Label>
                <Input
                  id="carNumber"
                  type="text"
                  placeholder="e.g., KA-01-AB-1234"
                  value={formData.carNumber}
                  onChange={(e) => setFormData((prev) => ({ ...prev, carNumber: e.target.value }))}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="violationType">Type of Violation *</Label>
                <Select
                  value={formData.violationType}
                  onValueChange={(value) => setFormData((prev) => ({ ...prev, violationType: value }))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select violation type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="rash-driving">Rash Driving</SelectItem>
                    <SelectItem value="overspeeding">Over Speeding</SelectItem>
                    <SelectItem value="wrong-lane">Wrong Lane Driving</SelectItem>
                    <SelectItem value="signal-jumping">Signal Jumping</SelectItem>
                    <SelectItem value="drunk-driving">Suspected Drunk Driving</SelectItem>
                    <SelectItem value="aggressive-behavior">Aggressive Behavior</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="location">Location *</Label>
                <Input
                  id="location"
                  type="text"
                  placeholder="e.g., Supela Road, near TI Mall"
                  value={formData.location}
                  onChange={(e) => setFormData((prev) => ({ ...prev, location: e.target.value }))}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="dateTime">Date & Time *</Label>
                <Input
                  id="dateTime"
                  type="datetime-local"
                  value={formData.dateTime}
                  onChange={(e) => setFormData((prev) => ({ ...prev, dateTime: e.target.value }))}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description *</Label>
                <Textarea
                  id="description"
                  placeholder="Provide detailed description of the incident..."
                  value={formData.description}
                  onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
                  rows={4}
                  required
                />
              </div>

              <Button type="submit" disabled={isSubmitting} className="w-full bg-red-600 hover:bg-red-700">
                {isSubmitting ? "Submitting Report..." : "Submit Report"}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Guidelines */}
        <Card>
          <CardHeader>
            <CardTitle>Reporting Guidelines</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• Ensure the car number is accurate and clearly visible</li>
              <li>• Provide specific location details for better investigation</li>
              <li>• Include time and date of the incident</li>
              <li>• Be objective and factual in your description</li>
              <li>• False reports may result in account suspension</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
