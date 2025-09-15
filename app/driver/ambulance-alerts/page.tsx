"use client"

import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Ambulance, Car, User, BookOpen, AlertTriangle, CreditCard, Bell, MapPin, Clock, Phone } from "lucide-react"

export default function AmbulanceAlertsPage() {
  const userInfo = {
    name: "Shreyansh Arpit Ward",
    id: "DRV001",
    role: "Common Driver",
  }

  const navigation = [
    { label: "Dashboard", href: "/driver/dashboard", icon: <Car className="w-4 h-4" /> },
    { label: "Report Rash Driving", href: "/driver/report", icon: <AlertTriangle className="w-4 h-4" /> },
    { label: "FASTag Balance", href: "/driver/fastag", icon: <CreditCard className="w-4 h-4" /> },
    {
      label: "Ambulance Alerts",
      href: "/driver/ambulance-alerts",
      icon: <Ambulance className="w-4 h-4" />,
      active: true,
    },
    { label: "Traffic Rules", href: "/driver/traffic-rules", icon: <BookOpen className="w-4 h-4" /> },
    { label: "Account", href: "/driver/account", icon: <User className="w-4 h-4" /> },
  ]

  const activeAlerts = [
    {
      id: 1,
      ambulanceId: "AMB001",
      location: "Sector-05",
      distance: "0.5 km",
      eta: "2 mins",
      priority: "critical",
      hospital: "JLN Sec-09 Hospital",
      direction: "Towards Brigade Road",
    },
    {
      id: 2,
      ambulanceId: "AMB045",
      location: "Ring Road, near Housing Board",
      distance: "1.2 km",
      eta: "4 mins",
      priority: "high",
      hospital: "Apollo Hospital",
      direction: "Towards Twin City",
    },
  ]

  const recentAlerts = [
    {
      id: 3,
      ambulanceId: "AMB023",
      location: "Whitefield Road",
      time: "15 mins ago",
      status: "passed",
      hospital: "Chandulal hospital",
    },
    {
      id: 4,
      ambulanceId: "AMB067",
      location: "adarsh nagar",
      time: "1 hour ago",
      status: "passed",
      hospital: "Gov Durg",
    },
    {
      id: 5,
      ambulanceId: "AMB012",
      location: "Outer Ring Road",
      time: "2 hours ago",
      status: "passed",
      hospital: "Narayana Health",
    },
  ]

  return (
    <DashboardLayout title="Ambulance Alerts" userInfo={userInfo} navigation={navigation}>
      <div className="space-y-6">
        {/* Alert Status */}
        <Card className="bg-gradient-to-r from-red-500 to-red-600 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold mb-2">Emergency Alert System</h2>
                <p className="text-red-100">Real-time ambulance notifications in your area</p>
              </div>
              <div className="text-center">
                <Bell className="w-12 h-12 text-red-200 mx-auto mb-2" />
                <Badge className="bg-white text-red-600">{activeAlerts.length} Active</Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Active Alerts */}
        {activeAlerts.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-red-600">
                <Ambulance className="w-5 h-5" />
                Active Ambulance Alerts
              </CardTitle>
              <CardDescription>
                Ambulances approaching your current location - please give way immediately
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {activeAlerts.map((alert) => (
                  <div key={alert.id} className="border-l-4 border-red-500 bg-red-50 p-4 rounded-r-lg">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <Badge variant="destructive" className="animate-pulse">
                          {alert.priority.toUpperCase()}
                        </Badge>
                        <span className="font-medium">Ambulance {alert.ambulanceId}</span>
                      </div>
                      <div className="text-right text-sm">
                        <p className="font-medium text-red-600">ETA: {alert.eta}</p>
                        <p className="text-muted-foreground">{alert.distance} away</p>
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4 text-sm">
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4 text-red-500" />
                          <span>{alert.location}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Phone className="w-4 h-4 text-red-500" />
                          <span>{alert.hospital}</span>
                        </div>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Direction:</p>
                        <p className="font-medium">{alert.direction}</p>
                      </div>
                    </div>

                    <div className="mt-3 p-3 bg-yellow-50 border border-yellow-200 rounded">
                      <p className="text-sm font-medium text-yellow-800">
                        🚨 Please move to the side and allow the ambulance to pass safely
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Recent Alerts History */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="w-5 h-5" />
              Recent Alerts
            </CardTitle>
            <CardDescription>History of ambulance alerts in your area</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentAlerts.map((alert) => (
                <div key={alert.id} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                  <div className="flex items-center gap-3">
                    <Ambulance className="w-5 h-5 text-muted-foreground" />
                    <div>
                      <p className="font-medium">Ambulance {alert.ambulanceId}</p>
                      <p className="text-sm text-muted-foreground">{alert.location}</p>
                      <p className="text-xs text-muted-foreground">{alert.hospital}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge variant="outline" className="mb-1">
                      {alert.status}
                    </Badge>
                    <p className="text-sm text-muted-foreground">{alert.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Alert Settings */}
        <Card>
          <CardHeader>
            <CardTitle>Alert Settings</CardTitle>
            <CardDescription>Configure your ambulance alert preferences</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Sound Notifications</p>
                  <p className="text-sm text-muted-foreground">Play alert sound for emergency notifications</p>
                </div>
                <Badge className="bg-green-600">Enabled</Badge>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Alert Radius</p>
                  <p className="text-sm text-muted-foreground">Receive alerts within 2 km radius</p>
                </div>
                <Badge variant="outline">2 km</Badge>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Auto-dismiss</p>
                  <p className="text-sm text-muted-foreground">Automatically dismiss alerts after ambulance passes</p>
                </div>
                <Badge className="bg-green-600">Enabled</Badge>
              </div>
              <Button variant="outline" className="w-full bg-transparent">
                Modify Settings
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
