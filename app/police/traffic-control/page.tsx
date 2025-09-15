"use client"

import { useState } from "react"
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

export default function TrafficControlPage() {
  const [selectedSignal, setSelectedSignal] = useState<string | null>(null)

  const userInfo = {
    name: "Officer Rajesh Kumar",
    id: "POL001",
    role: "Traffic Police",
  }

  const navigation = [
    { label: "Dashboard", href: "/police/dashboard", icon: <Shield className="w-4 h-4" /> },
    { label: "Rash Driving Reports", href: "/police/reports", icon: <AlertTriangle className="w-4 h-4" /> },
    { label: "Ambulance Requests", href: "/police/ambulance-requests", icon: <Ambulance className="w-4 h-4" /> },
    {
      label: "Control Traffic Lights",
      href: "/police/traffic-control",
      icon: <Traffic className="w-4 h-4" />,
      active: true,
    },
    { label: "Search Vehicle", href: "/police/search-vehicle", icon: <Search className="w-4 h-4" /> },
    { label: "Camera Access", href: "/police/cameras", icon: <Camera className="w-4 h-4" /> },
  ]

  const trafficSignals = [
    {
      id: "SIG001",
      name: "Supela 001",
      location: "under overbridge Intersection",
      currentStatus: "green",
      density: "high",
      lastUpdate: "2 mins ago",
      coordinates: { lat: 12.9716, lng: 77.5946 },
      vehicleCount: 45,
      waitTime: "3 mins",
    },
    {
      id: "SIG002",
      name: "Brigade Road Cross",
      location: "Brigade Road & Commercial Street",
      currentStatus: "red",
      density: "medium",
      lastUpdate: "1 min ago",
      coordinates: { lat: 12.9698, lng: 77.6055 },
      vehicleCount: 28,
      waitTime: "2 mins",
    },
    {
      id: "SIG003",
      name: "Commercial Street Signal",
      location: "Commercial Street & Residency Road",
      currentStatus: "yellow",
      density: "low",
      lastUpdate: "30 secs ago",
      coordinates: { lat: 12.9667, lng: 77.6102 },
      vehicleCount: 12,
      waitTime: "1 min",
    },
    {
      id: "SIG004",
      name: "Cubbon Park Junction",
      location: "Kasturba Road & Cubbon Road",
      currentStatus: "green",
      density: "medium",
      lastUpdate: "45 secs ago",
      coordinates: { lat: 12.9762, lng: 77.5993 },
      vehicleCount: 32,
      waitTime: "2 mins",
    },
    {
      id: "SIG005",
      name: "Vidhana Soudha Signal",
      location: "Dr. Ambedkar Veedhi & Kumara Krupa Road",
      currentStatus: "red",
      density: "high",
      lastUpdate: "1 min ago",
      coordinates: { lat: 12.9794, lng: 77.5912 },
      vehicleCount: 52,
      waitTime: "4 mins",
    },
    {
      id: "SIG006",
      name: "Shivaji Nagar Junction",
      location: "Shivaji Nagar Main Road",
      currentStatus: "green",
      density: "low",
      lastUpdate: "3 mins ago",
      coordinates: { lat: 12.9899, lng: 77.6006 },
      vehicleCount: 18,
      waitTime: "1 min",
    },
  ]

  const handleSignalControl = (signalId: string, newStatus: string) => {
    alert(`Signal ${signalId} changed to ${newStatus}`)
  }

  const handleEmergencyOverride = (signalId: string) => {
    alert(`Emergency override activated for signal ${signalId}`)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "green":
        return "bg-green-500"
      case "red":
        return "bg-red-500"
      case "yellow":
        return "bg-yellow-500"
      default:
        return "bg-gray-500"
    }
  }

  const getDensityColor = (density: string) => {
    switch (density) {
      case "high":
        return "border-red-300 text-red-600"
      case "medium":
        return "border-yellow-300 text-yellow-600"
      case "low":
        return "border-green-300 text-green-600"
      default:
        return "border-gray-300 text-gray-600"
    }
  }

  return (
    <DashboardLayout title="Traffic Light Control" userInfo={userInfo} navigation={navigation}>
      <div className="space-y-6">
        {/* Header */}
        <Card className="bg-gradient-to-r from-green-500 to-green-600 text-white">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <Traffic className="w-12 h-12 text-green-200" />
              <div>
                <h2 className="text-2xl font-bold mb-2">Traffic Signal Control Center</h2>
                <p className="text-green-100">Monitor and control traffic signals in your patrol area</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Control Overview */}
        <div className="grid md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-green-600">6</div>
              <p className="text-sm text-muted-foreground">Total Signals</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-red-600">2</div>
              <p className="text-sm text-muted-foreground">High Density</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-blue-600">187</div>
              <p className="text-sm text-muted-foreground">Total Vehicles</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-orange-600">2.5</div>
              <p className="text-sm text-muted-foreground">Avg Wait (mins)</p>
            </CardContent>
          </Card>
        </div>

        {/* Traffic Signals Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {trafficSignals.map((signal) => (
            <Card key={signal.id} className={selectedSignal === signal.id ? "ring-2 ring-blue-500" : ""}>
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">{signal.name}</CardTitle>
                  <div className={`w-4 h-4 rounded-full ${getStatusColor(signal.currentStatus)}`} />
                </div>
                <CardDescription className="text-sm">{signal.location}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div>
                    <p className="text-muted-foreground">Status</p>
                    <p className="font-medium capitalize">{signal.currentStatus}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Vehicles</p>
                    <p className="font-medium">{signal.vehicleCount}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Wait Time</p>
                    <p className="font-medium">{signal.waitTime}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Density</p>
                    <Badge variant="outline" className={getDensityColor(signal.density)}>
                      {signal.density}
                    </Badge>
                  </div>
                </div>

                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Clock className="w-3 h-3" />
                  <span>Updated {signal.lastUpdate}</span>
                </div>

                <div className="space-y-2">
                  <div className="grid grid-cols-3 gap-1">
                    <Button
                      size="sm"
                      variant={signal.currentStatus === "red" ? "default" : "outline"}
                      onClick={() => handleSignalControl(signal.id, "red")}
                      className={signal.currentStatus === "red" ? "bg-red-600 hover:bg-red-700" : "bg-transparent"}
                    >
                      Red
                    </Button>
                    <Button
                      size="sm"
                      variant={signal.currentStatus === "yellow" ? "default" : "outline"}
                      onClick={() => handleSignalControl(signal.id, "yellow")}
                      className={
                        signal.currentStatus === "yellow" ? "bg-yellow-600 hover:bg-yellow-700" : "bg-transparent"
                      }
                    >
                      Yellow
                    </Button>
                    <Button
                      size="sm"
                      variant={signal.currentStatus === "green" ? "default" : "outline"}
                      onClick={() => handleSignalControl(signal.id, "green")}
                      className={
                        signal.currentStatus === "green" ? "bg-green-600 hover:bg-green-700" : "bg-transparent"
                      }
                    >
                      Green
                    </Button>
                  </div>
                  <Button
                    size="sm"
                    variant="destructive"
                    onClick={() => handleEmergencyOverride(signal.id)}
                    className="w-full"
                  >
                    Emergency Override
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Emergency Controls */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-red-600" />
              Emergency Controls
            </CardTitle>
            <CardDescription>Quick actions for emergency situations</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-4">
              <Button variant="destructive" className="h-16 flex-col gap-2">
                <AlertTriangle className="w-6 h-6" />
                All Signals Red
              </Button>
              <Button variant="outline" className="h-16 flex-col gap-2 bg-transparent">
                <Ambulance className="w-6 h-6" />
                Ambulance Route Clear
              </Button>
              <Button variant="outline" className="h-16 flex-col gap-2 bg-transparent">
                <Users className="w-6 h-6" />
                VIP Movement Protocol
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Traffic Flow Map */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="w-5 h-5" />
              Traffic Flow Overview
            </CardTitle>
            <CardDescription>Real-time traffic density visualization</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="bg-gray-100 rounded-lg p-8 text-center">
              <MapPin className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">Interactive traffic map would be displayed here</p>
              <p className="text-sm text-gray-500 mt-2">
                Showing real-time vehicle density, signal status, and traffic flow patterns
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
