"use client"

import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  UserCheck,
  AlertTriangle,
  Ambulance,
  TrafficCone as Traffic,
  Search,
  Camera,
  BarChart3,
  FileText,
  MapPin,
  Clock,
  Users,
  TrendingUp,
  TrendingDown,
} from "lucide-react"

export default function HeadDashboard() {
  const userInfo = {
    name: "Commissioner Tisha Si",
    id: "HEAD001",
    role: "Traffic Head",
  }

  const navigation = [
    { label: "Dashboard", href: "/head/dashboard", icon: <UserCheck className="w-4 h-4" />, active: true },
    { label: "Rash Driving Reports", href: "/head/reports", icon: <AlertTriangle className="w-4 h-4" /> },
    { label: "Ambulance Requests", href: "/head/ambulance-requests", icon: <Ambulance className="w-4 h-4" /> },
    { label: "Control Traffic Lights", href: "/head/traffic-control", icon: <Traffic className="w-4 h-4" /> },
    { label: "Search Vehicle", href: "/head/search-vehicle", icon: <Search className="w-4 h-4" /> },
    { label: "Camera Access", href: "/head/cameras", icon: <Camera className="w-4 h-4" /> },
    { label: "Accident Analysis", href: "/head/accident-analysis", icon: <BarChart3 className="w-4 h-4" /> },
    { label: "Traffic Reports", href: "/head/traffic-reports", icon: <FileText className="w-4 h-4" /> },
  ]

  const cityStats = [
    { label: "Total Signals", value: "156", icon: Traffic, color: "text-green-600", bgColor: "bg-green-50" },
    { label: "Active Cameras", value: "142", icon: Camera, color: "text-blue-600", bgColor: "bg-blue-50" },
    { label: "Police Units", value: "24", icon: Users, color: "text-purple-600", bgColor: "bg-purple-50" },
    { label: "Daily Reports", value: "89", icon: FileText, color: "text-orange-600", bgColor: "bg-orange-50" },
  ]

  const performanceMetrics = [
    {
      title: "Traffic Flow Efficiency",
      value: "87%",
      change: "+5%",
      trend: "up",
      description: "Average signal efficiency across the city",
    },
    {
      title: "Response Time",
      value: "4.2 min",
      change: "-0.8 min",
      trend: "up",
      description: "Average emergency response time",
    },
    {
      title: "Violation Reports",
      value: "234",
      change: "-12%",
      trend: "up",
      description: "Reports filed this week",
    },
    {
      title: "Accident Rate",
      value: "0.8/day",
      change: "-15%",
      trend: "up",
      description: "Daily accident average",
    },
  ]

  const criticalAlerts = [
    {
      id: 1,
      type: "System Alert",
      message: "3 traffic cameras offline in Zone-A",
      priority: "high",
      time: "5 mins ago",
      location: "MG Road Area",
    },
    {
      id: 2,
      type: "Traffic Alert",
      message: "Heavy congestion detected on Outer Ring Road",
      priority: "medium",
      time: "12 mins ago",
      location: "Electronic City",
    },
    {
      id: 3,
      type: "Emergency",
      message: "Multiple ambulance requests in progress",
      priority: "critical",
      time: "18 mins ago",
      location: "City Center",
    },
  ]

  const recentActivities = [
    {
      id: 1,
      action: "Traffic signal override",
      officer: "Officer Kumar (POL001)",
      location: "Brigade Road",
      time: "10 mins ago",
      type: "manual",
    },
    {
      id: 2,
      action: "Violation report resolved",
      officer: "Officer Reddy (POL005)",
      location: "Commercial Street",
      time: "25 mins ago",
      type: "report",
    },
    {
      id: 3,
      action: "Emergency corridor cleared",
      officer: "Officer Singh (POL003)",
      location: "Hosur Road",
      time: "45 mins ago",
      type: "emergency",
    },
  ]

  const zoneStatus = [
    { zone: "Zone A (Central)", signals: 45, cameras: 42, status: "optimal", incidents: 2 },
    { zone: "Zone B (North)", signals: 38, cameras: 35, status: "congested", incidents: 5 },
    { zone: "Zone C (South)", signals: 42, cameras: 40, status: "optimal", incidents: 1 },
    { zone: "Zone D (East)", signals: 31, cameras: 25, status: "maintenance", incidents: 3 },
  ]

  return (
    <DashboardLayout title="Traffic Command Center" userInfo={userInfo} navigation={navigation}>
      <div className="space-y-6">
        {/* Welcome Section */}
        <div className="bg-gradient-to-r from-indigo-600 to-indigo-700 text-white p-6 rounded-lg">
          <h1 className="text-2xl font-bold mb-2">Welcome, {userInfo.name}</h1>
          <p className="text-indigo-100">City-wide traffic management and control center</p>
          <div className="flex items-center gap-4 mt-3">
            <Badge className="bg-indigo-500">System Online</Badge>
            <div className="flex items-center gap-1 text-indigo-100">
              <Clock className="w-4 h-4" />
              <span>Last sync: 30 seconds ago</span>
            </div>
          </div>
        </div>

        {/* City-wide Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {cityStats.map((stat, index) => {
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

        {/* Performance Metrics */}
        <Card>
          <CardHeader>
            <CardTitle>Performance Metrics</CardTitle>
            <CardDescription>Key performance indicators for city traffic management</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {performanceMetrics.map((metric, index) => (
                <div key={index} className="p-4 border rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium text-sm">{metric.title}</h4>
                    <div className="flex items-center gap-1">
                      {metric.trend === "up" ? (
                        <TrendingUp className="w-4 h-4 text-green-600" />
                      ) : (
                        <TrendingDown className="w-4 h-4 text-red-600" />
                      )}
                      <span
                        className={`text-sm font-medium ${metric.trend === "up" ? "text-green-600" : "text-red-600"}`}
                      >
                        {metric.change}
                      </span>
                    </div>
                  </div>
                  <div className="text-2xl font-bold text-indigo-600 mb-1">{metric.value}</div>
                  <p className="text-xs text-muted-foreground">{metric.description}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Access key administrative functions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <Button asChild className="h-20 flex-col gap-2 bg-red-600 hover:bg-red-700">
                <a href="/head/accident-analysis">
                  <BarChart3 className="w-6 h-6" />
                  Accident Analysis
                </a>
              </Button>
              <Button asChild variant="outline" className="h-20 flex-col gap-2 bg-transparent">
                <a href="/head/traffic-reports">
                  <FileText className="w-6 h-6" />
                  Traffic Reports
                </a>
              </Button>
              <Button asChild variant="outline" className="h-20 flex-col gap-2 bg-transparent">
                <a href="/head/cameras">
                  <Camera className="w-6 h-6" />
                  All Cameras
                </a>
              </Button>
              <Button asChild variant="outline" className="h-20 flex-col gap-2 bg-transparent">
                <a href="/head/traffic-control">
                  <Traffic className="w-6 h-6" />
                  City Traffic Control
                </a>
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Critical Alerts */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-red-600" />
                Critical Alerts
              </CardTitle>
              <CardDescription>System alerts requiring immediate attention</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {criticalAlerts.map((alert) => (
                  <div
                    key={alert.id}
                    className={`p-3 rounded-lg border-l-4 ${
                      alert.priority === "critical"
                        ? "border-red-500 bg-red-50"
                        : alert.priority === "high"
                          ? "border-orange-500 bg-orange-50"
                          : "border-yellow-500 bg-yellow-50"
                    }`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <Badge
                          variant={alert.priority === "critical" ? "destructive" : "default"}
                          className={alert.priority === "critical" ? "animate-pulse" : ""}
                        >
                          {alert.priority.toUpperCase()}
                        </Badge>
                        <span className="font-medium text-sm">{alert.type}</span>
                      </div>
                      <span className="text-xs text-muted-foreground">{alert.time}</span>
                    </div>
                    <p className="text-sm font-medium mb-1">{alert.message}</p>
                    <p className="text-xs text-muted-foreground flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      {alert.location}
                    </p>
                  </div>
                ))}
              </div>
              <Button variant="outline" className="w-full mt-4 bg-transparent">
                View All Alerts
              </Button>
            </CardContent>
          </Card>

          {/* Recent Activities */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-blue-600" />
                Recent Activities
              </CardTitle>
              <CardDescription>Latest actions by traffic officers</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {recentActivities.map((activity) => (
                  <div key={activity.id} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                    <div className="flex-1">
                      <p className="font-medium text-sm">{activity.action}</p>
                      <p className="text-xs text-muted-foreground">{activity.officer}</p>
                      <p className="text-xs text-muted-foreground flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {activity.location}
                      </p>
                    </div>
                    <div className="text-right">
                      <Badge
                        variant="outline"
                        className={
                          activity.type === "emergency"
                            ? "border-red-300 text-red-600"
                            : activity.type === "manual"
                              ? "border-orange-300 text-orange-600"
                              : "border-blue-300 text-blue-600"
                        }
                      >
                        {activity.type}
                      </Badge>
                      <p className="text-xs text-muted-foreground mt-1">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
              <Button variant="outline" className="w-full mt-4 bg-transparent">
                View Activity Log
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Zone Status */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="w-5 h-5 text-green-600" />
              Zone Status Overview
            </CardTitle>
            <CardDescription>Status of traffic management zones across the city</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {zoneStatus.map((zone, index) => (
                <div key={index} className="p-4 border rounded-lg">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-medium">{zone.zone}</h4>
                    <Badge
                      variant="outline"
                      className={
                        zone.status === "optimal"
                          ? "border-green-300 text-green-600"
                          : zone.status === "congested"
                            ? "border-red-300 text-red-600"
                            : "border-yellow-300 text-yellow-600"
                      }
                    >
                      {zone.status}
                    </Badge>
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Signals:</span>
                      <span className="font-medium">{zone.signals}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Cameras:</span>
                      <span className="font-medium">{zone.cameras}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Incidents:</span>
                      <span className={`font-medium ${zone.incidents > 3 ? "text-red-600" : "text-green-600"}`}>
                        {zone.incidents}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* System Health */}
        <Card>
          <CardHeader>
            <CardTitle>System Health</CardTitle>
            <CardDescription>Overall system performance and status</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600 mb-2">98.5%</div>
                <p className="text-sm text-muted-foreground">System Uptime</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 mb-2">142ms</div>
                <p className="text-sm text-muted-foreground">Avg Response Time</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-600 mb-2">2.1TB</div>
                <p className="text-sm text-muted-foreground">Data Processed Today</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
