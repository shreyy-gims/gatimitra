"use client"

import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { AlertTriangle, CreditCard, Ambulance, BookOpen, User, Car, Clock, MapPin, Bell } from "lucide-react"

export default function DriverDashboard() {
  const userInfo = {
    name: "Shreyansh Arpit Ward",
    id: "DRV001",
    role: "Common Driver",
  }

  const navigation = [
    { label: "Dashboard", href: "/driver/dashboard", icon: <Car className="w-4 h-4" />, active: true },
    { label: "Report Rash Driving", href: "/driver/report", icon: <AlertTriangle className="w-4 h-4" /> },
    { label: "FASTag Balance", href: "/driver/fastag", icon: <CreditCard className="w-4 h-4" /> },
    { label: "Ambulance Alerts", href: "/driver/ambulance-alerts", icon: <Ambulance className="w-4 h-4" /> },
    { label: "Traffic Rules", href: "/driver/traffic-rules", icon: <BookOpen className="w-4 h-4" /> },
    { label: "Account", href: "/driver/account", icon: <User className="w-4 h-4" /> },
  ]

  const recentAlerts = [
    { id: 1, type: "Ambulance", message: "Ambulance approaching on MG Road", time: "2 mins ago", priority: "high" },
    { id: 2, type: "Traffic", message: "Heavy traffic on Ring Road", time: "15 mins ago", priority: "medium" },
    { id: 3, type: "Weather", message: "Rain expected in 30 minutes", time: "1 hour ago", priority: "low" },
  ]

  const quickStats = [
    { label: "FASTag Balance", value: "₹1,250", icon: CreditCard, color: "text-emerald-600" },
    { label: "Reports Filed", value: "3", icon: AlertTriangle, color: "text-orange-600" },
    { label: "Alerts Today", value: "7", icon: Bell, color: "text-blue-600" },
    { label: "Account Status", value: "Active", icon: User, color: "text-green-600" },
  ]

  return (
    <DashboardLayout title="Driver Dashboard" userInfo={userInfo} navigation={navigation}>
      <div className="space-y-6">
        {/* Welcome Section */}
        <div className="bg-gradient-to-r from-emerald-500 to-emerald-600 text-white p-6 rounded-lg">
          <h1 className="text-2xl font-bold mb-2">Welcome back, {userInfo.name}!</h1>
          <p className="text-emerald-100">Stay safe on the roads. Check your alerts and manage your account.</p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickStats.map((stat, index) => {
            const IconComponent = stat.icon
            return (
              <Card key={index}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">{stat.label}</p>
                      <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
                    </div>
                    <IconComponent className={`w-8 h-8 ${stat.color}`} />
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Access frequently used features</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <Button asChild className="h-20 flex-col gap-2 bg-red-600 hover:bg-red-700">
                <a href="/driver/report">
                  <AlertTriangle className="w-6 h-6" />
                  Report Rash Driving
                </a>
              </Button>
              <Button asChild variant="outline" className="h-20 flex-col gap-2 bg-transparent">
                <a href="/driver/fastag">
                  <CreditCard className="w-6 h-6" />
                  Refill FASTag
                </a>
              </Button>
              <Button asChild variant="outline" className="h-20 flex-col gap-2 bg-transparent">
                <a href="/driver/ambulance-alerts">
                  <Ambulance className="w-6 h-6" />
                  View Alerts
                </a>
              </Button>
              <Button asChild variant="outline" className="h-20 flex-col gap-2 bg-transparent">
                <a href="/driver/traffic-rules">
                  <BookOpen className="w-6 h-6" />
                  Traffic Rules
                </a>
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Recent Alerts */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="w-5 h-5" />
              Recent Alerts
            </CardTitle>
            <CardDescription>Stay updated with real-time notifications</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentAlerts.map((alert) => (
                <div key={alert.id} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2">
                      <Badge
                        variant={
                          alert.priority === "high"
                            ? "destructive"
                            : alert.priority === "medium"
                              ? "default"
                              : "secondary"
                        }
                      >
                        {alert.type}
                      </Badge>
                    </div>
                    <div>
                      <p className="font-medium">{alert.message}</p>
                      <p className="text-sm text-muted-foreground flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {alert.time}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <Button asChild variant="outline" className="w-full mt-4 bg-transparent">
              <a href="/driver/ambulance-alerts">View All Alerts</a>
            </Button>
          </CardContent>
        </Card>

        {/* Current Location & Status */}
        <div className="grid md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="w-5 h-5" />
                Current Location
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-lg font-medium">MG Road, Bangalore</p>
              <p className="text-sm text-muted-foreground">Last updated: 2 minutes ago</p>
              <Button variant="outline" className="mt-3 bg-transparent">
                Update Location
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Vehicle Information</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Car Number:</span>
                  <span className="font-medium">KA-01-AB-1234</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">License:</span>
                  <span className="font-medium">KA1234567890</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Status:</span>
                  <Badge variant="default" className="bg-green-600">
                    Active
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  )
}
