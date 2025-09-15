"use client"

import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Shield,
  AlertTriangle,
  Ambulance,
  TrafficCone as Traffic,
  Search,
  Camera,
  MapPin,
  Clock,
  Users,
} from "lucide-react"

export default function PoliceDashboard() {
  const userInfo = {
    name: "Officer Rajesh Kumar",
    id: "POL001",
    role: "Traffic Police",
  }

  const navigation = [
    { label: "Dashboard", href: "/police/dashboard", icon: <Shield className="w-4 h-4" />, active: true },
    { label: "Rash Driving Reports", href: "/police/reports", icon: <AlertTriangle className="w-4 h-4" /> },
    { label: "Ambulance Requests", href: "/police/ambulance-requests", icon: <Ambulance className="w-4 h-4" /> },
    { label: "Control Traffic Lights", href: "/police/traffic-control", icon: <Traffic className="w-4 h-4" /> },
    { label: "Search Vehicle", href: "/police/search-vehicle", icon: <Search className="w-4 h-4" /> },
    { label: "Camera Access", href: "/police/cameras", icon: <Camera className="w-4 h-4" /> },
  ]

  const quickStats = [
    { label: "Active Reports", value: "12", icon: AlertTriangle, color: "text-red-600", bgColor: "bg-red-50" },
    { label: "Ambulance Requests", value: "3", icon: Ambulance, color: "text-blue-600", bgColor: "bg-blue-50" },
    { label: "Traffic Signals", value: "8", icon: Traffic, color: "text-green-600", bgColor: "bg-green-50" },
    { label: "Area Coverage", value: "5 km²", icon: MapPin, color: "text-purple-600", bgColor: "bg-purple-50" },
  ]

  const recentReports = [
    {
      id: "RPT001",
      carNumber: "KA-01-AB-1234",
      violation: "Rash Driving",
      location: "Hudco",
      time: "10 mins ago",
      priority: "high",
      status: "pending",
    },
    {
      id: "RPT002",
      carNumber: "KA-02-CD-5678",
      violation: "Signal Jumping",
      location: "Smriti Nagar",
      time: "25 mins ago",
      priority: "medium",
      status: "investigating",
    },
    {
      id: "RPT003",
      carNumber: "KA-03-EF-9012",
      violation: "Wrong Lane",
      location: "Khursipar",
      time: "1 hour ago",
      priority: "low",
      status: "resolved",
    },
  ]

  const ambulanceRequests = [
    {
      id: "AMB001",
      hospital: "Manipal Hospital",
      destination: "Apollo Hospital",
      route: "MG Road → Brigade Road",
      eta: "5 mins",
      status: "active",
    },
    {
      id: "AMB002",
      hospital: "Fortis Hospital",
      destination: "NIMHANS",
      route: "Ring Road → Hosur Road",
      eta: "12 mins",
      status: "active",
    },
  ]

  const trafficSignals = [
    { id: "SIG001", location: "MG Road Junction", status: "green", density: "high", lastUpdate: "2 mins ago" },
    { id: "SIG002", location: "Brigade Road Cross", status: "red", density: "medium", lastUpdate: "1 min ago" },
    { id: "SIG003", location: "Commercial Street", status: "yellow", density: "low", lastUpdate: "30 secs ago" },
  ]

  return (
    <DashboardLayout title="Police Control Center" userInfo={userInfo} navigation={navigation}>
      <div className="space-y-6">
        {/* Welcome Section */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-6 rounded-lg">
          <h1 className="text-2xl font-bold mb-2">Welcome, {userInfo.name}</h1>
          <p className="text-blue-100">Current patrol area: MG Road Division</p>
          <div className="flex items-center gap-4 mt-3">
            <Badge className="bg-blue-500">On Duty</Badge>
            <div className="flex items-center gap-1 text-blue-100">
              <Clock className="w-4 h-4" />
              <span>Shift: 08:00 - 20:00</span>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickStats.map((stat, index) => {
            const IconComponent = stat.icon
            return (
              <Card key={index} className={stat.bgColor}>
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
            <CardDescription>Access frequently used police functions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <Button asChild className="h-20 flex-col gap-2 bg-red-600 hover:bg-red-700">
                <a href="/police/reports">
                  <AlertTriangle className="w-6 h-6" />
                  View Reports
                </a>
              </Button>
              <Button asChild variant="outline" className="h-20 flex-col gap-2 bg-transparent">
                <a href="/police/ambulance-requests">
                  <Ambulance className="w-6 h-6" />
                  Ambulance Requests
                </a>
              </Button>
              <Button asChild variant="outline" className="h-20 flex-col gap-2 bg-transparent">
                <a href="/police/traffic-control">
                  <Traffic className="w-6 h-6" />
                  Traffic Control
                </a>
              </Button>
              <Button asChild variant="outline" className="h-20 flex-col gap-2 bg-transparent">
                <a href="/police/search-vehicle">
                  <Search className="w-6 h-6" />
                  Search Vehicle
                </a>
              </Button>
              <Button asChild variant="outline" className="h-20 flex-col gap-2 bg-transparent">
                <a href="/police/cameras">
                  <Camera className="w-6 h-6" />
                  Camera Access
                </a>
              </Button>
              <Button variant="outline" className="h-20 flex-col gap-2 bg-transparent">
                <Users className="w-6 h-6" />
                Emergency Dispatch
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Recent Reports */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-red-600" />
                Recent Reports
              </CardTitle>
              <CardDescription>Latest traffic violation reports</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {recentReports.map((report) => (
                  <div key={report.id} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <Badge
                          variant={
                            report.priority === "high"
                              ? "destructive"
                              : report.priority === "medium"
                                ? "default"
                                : "secondary"
                          }
                        >
                          {report.priority}
                        </Badge>
                        <span className="font-medium">{report.carNumber}</span>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {report.violation} at {report.location}
                      </p>
                      <p className="text-xs text-muted-foreground">{report.time}</p>
                    </div>
                    <Badge variant="outline">{report.status}</Badge>
                  </div>
                ))}
              </div>
              <Button asChild variant="outline" className="w-full mt-4 bg-transparent">
                <a href="/police/reports">View All Reports</a>
              </Button>
            </CardContent>
          </Card>

          {/* Ambulance Requests */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Ambulance className="w-5 h-5 text-blue-600" />
                Active Ambulance Requests
              </CardTitle>
              <CardDescription>Green corridor requests</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {ambulanceRequests.map((request) => (
                  <div key={request.id} className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium">{request.id}</span>
                      <Badge className="bg-blue-600">ETA: {request.eta}</Badge>
                    </div>
                    <p className="text-sm text-blue-800">
                      <strong>From:</strong> {request.hospital}
                    </p>
                    <p className="text-sm text-blue-800">
                      <strong>To:</strong> {request.destination}
                    </p>
                    <p className="text-sm text-blue-600">Route: {request.route}</p>
                  </div>
                ))}
              </div>
              <Button asChild variant="outline" className="w-full mt-4 bg-transparent">
                <a href="/police/ambulance-requests">Manage All Requests</a>
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Traffic Signal Status */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Traffic className="w-5 h-5 text-green-600" />
              Traffic Signal Status
            </CardTitle>
            <CardDescription>Real-time status of traffic signals in your area</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-4">
              {trafficSignals.map((signal) => (
                <div key={signal.id} className="p-4 border rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium">{signal.id}</span>
                    <div
                      className={`w-3 h-3 rounded-full ${
                        signal.status === "green"
                          ? "bg-green-500"
                          : signal.status === "red"
                            ? "bg-red-500"
                            : "bg-yellow-500"
                      }`}
                    />
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">{signal.location}</p>
                  <div className="flex items-center justify-between text-xs">
                    <Badge
                      variant="outline"
                      className={
                        signal.density === "high"
                          ? "border-red-300 text-red-600"
                          : signal.density === "medium"
                            ? "border-yellow-300 text-yellow-600"
                            : "border-green-300 text-green-600"
                      }
                    >
                      {signal.density} density
                    </Badge>
                    <span className="text-muted-foreground">{signal.lastUpdate}</span>
                  </div>
                </div>
              ))}
            </div>
            <Button asChild variant="outline" className="w-full mt-4 bg-transparent">
              <a href="/police/traffic-control">Control All Signals</a>
            </Button>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
