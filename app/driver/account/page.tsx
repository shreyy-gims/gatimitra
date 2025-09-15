"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { User, Car, AlertTriangle, CreditCard, Ambulance, BookOpen, Edit, Save, X } from "lucide-react"

export default function AccountPage() {
  const [isEditing, setIsEditing] = useState(false)
  const [userDetails, setUserDetails] = useState({
    fullName: "Shreyansh Arpit Ward",
    phoneNumber: "+91 9340679336",
    address: "Sector-10 Bhilai",
    licenseNumber: "KA1234567890",
    carNumber: "KA-01-AB-1234",
    city: "Bhilai",
    emergencyContact: "+91 9876543211",
  })

  const userInfo = {
    name: "Shreyansh Arpit Ward",
    id: "DRV001",
    role: "Common Driver",
  }

  const navigation = [
    { label: "Dashboard", href: "/driver/dashboard", icon: <Car className="w-4 h-4" /> },
    { label: "Report Rash Driving", href: "/driver/report", icon: <AlertTriangle className="w-4 h-4" /> },
    { label: "FASTag Balance", href: "/driver/fastag", icon: <CreditCard className="w-4 h-4" /> },
    { label: "Ambulance Alerts", href: "/driver/ambulance-alerts", icon: <Ambulance className="w-4 h-4" /> },
    { label: "Traffic Rules", href: "/driver/traffic-rules", icon: <BookOpen className="w-4 h-4" /> },
    { label: "Account", href: "/driver/account", icon: <User className="w-4 h-4" />, active: true },
  ]

  const handleSave = () => {
    // Simulate saving
    setIsEditing(false)
    alert("Profile updated successfully!")
  }

  const handleCancel = () => {
    setIsEditing(false)
    // Reset to original values if needed
  }

  const accountStats = [
    { label: "Account Status", value: "Active", color: "bg-green-600" },
    { label: "Member Since", value: "Jan 2023", color: "bg-blue-600" },
    { label: "Reports Filed", value: "3", color: "bg-orange-600" },
    { label: "Violations", value: "0", color: "bg-green-600" },
  ]

  return (
    <DashboardLayout title="Account Settings" userInfo={userInfo} navigation={navigation}>
      <div className="space-y-6">
        {/* Account Overview */}
        <Card className="bg-gradient-to-r from-emerald-500 to-emerald-600 text-white">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-emerald-400 rounded-full flex items-center justify-center">
                <User className="w-8 h-8 text-emerald-800" />
              </div>
              <div>
                <h2 className="text-2xl font-bold">{userDetails.fullName}</h2>
                <p className="text-emerald-100">Driver ID: {userInfo.id}</p>
                <Badge className="mt-2 bg-emerald-400 text-emerald-800">Verified Driver</Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Account Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {accountStats.map((stat, index) => (
            <Card key={index}>
              <CardContent className="p-4 text-center">
                <Badge className={`${stat.color} text-white mb-2`}>{stat.value}</Badge>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Personal Information */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Personal Information</CardTitle>
                <CardDescription>Manage your account details and preferences</CardDescription>
              </div>
              {!isEditing ? (
                <Button onClick={() => setIsEditing(true)} variant="outline" size="sm">
                  <Edit className="w-4 h-4 mr-2" />
                  Edit
                </Button>
              ) : (
                <div className="flex gap-2">
                  <Button onClick={handleSave} size="sm" className="bg-emerald-600 hover:bg-emerald-700">
                    <Save className="w-4 h-4 mr-2" />
                    Save
                  </Button>
                  <Button onClick={handleCancel} variant="outline" size="sm">
                    <X className="w-4 h-4 mr-2" />
                    Cancel
                  </Button>
                </div>
              )}
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="fullName">Full Name</Label>
                {isEditing ? (
                  <Input
                    id="fullName"
                    value={userDetails.fullName}
                    onChange={(e) => setUserDetails((prev) => ({ ...prev, fullName: e.target.value }))}
                  />
                ) : (
                  <p className="p-2 bg-muted rounded">{userDetails.fullName}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="phoneNumber">Phone Number</Label>
                {isEditing ? (
                  <Input
                    id="phoneNumber"
                    value={userDetails.phoneNumber}
                    onChange={(e) => setUserDetails((prev) => ({ ...prev, phoneNumber: e.target.value }))}
                  />
                ) : (
                  <p className="p-2 bg-muted rounded">{userDetails.phoneNumber}</p>
                )}
              </div>

              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="address">Address</Label>
                {isEditing ? (
                  <Textarea
                    id="address"
                    value={userDetails.address}
                    onChange={(e) => setUserDetails((prev) => ({ ...prev, address: e.target.value }))}
                  />
                ) : (
                  <p className="p-2 bg-muted rounded">{userDetails.address}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="licenseNumber">Driving License</Label>
                {isEditing ? (
                  <Input
                    id="licenseNumber"
                    value={userDetails.licenseNumber}
                    onChange={(e) => setUserDetails((prev) => ({ ...prev, licenseNumber: e.target.value }))}
                  />
                ) : (
                  <p className="p-2 bg-muted rounded">{userDetails.licenseNumber}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="carNumber">Car Number</Label>
                {isEditing ? (
                  <Input
                    id="carNumber"
                    value={userDetails.carNumber}
                    onChange={(e) => setUserDetails((prev) => ({ ...prev, carNumber: e.target.value }))}
                  />
                ) : (
                  <p className="p-2 bg-muted rounded">{userDetails.carNumber}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="city">City</Label>
                {isEditing ? (
                  <Input
                    id="city"
                    value={userDetails.city}
                    onChange={(e) => setUserDetails((prev) => ({ ...prev, city: e.target.value }))}
                  />
                ) : (
                  <p className="p-2 bg-muted rounded">{userDetails.city}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="emergencyContact">Emergency Contact</Label>
                {isEditing ? (
                  <Input
                    id="emergencyContact"
                    value={userDetails.emergencyContact}
                    onChange={(e) => setUserDetails((prev) => ({ ...prev, emergencyContact: e.target.value }))}
                  />
                ) : (
                  <p className="p-2 bg-muted rounded">{userDetails.emergencyContact}</p>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Account Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Account Actions</CardTitle>
            <CardDescription>Manage your account settings</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <Button variant="outline" className="w-full justify-start bg-transparent">
                Change Password
              </Button>
              <Button variant="outline" className="w-full justify-start bg-transparent">
                Download Account Data
              </Button>
              <Button variant="outline" className="w-full justify-start bg-transparent">
                Notification Preferences
              </Button>
              <Button variant="destructive" className="w-full justify-start">
                Deactivate Account
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
