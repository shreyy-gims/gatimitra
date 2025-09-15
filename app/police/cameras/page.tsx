"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Shield,
  AlertTriangle,
  Ambulance,
  TrafficCone as Traffic,
  Search,
  Camera,
  MapPin,
  Clock,
  Eye,
  Maximize,
  Download,
} from "lucide-react"

export default function CamerasPage() {
  const [selectedCamera, setSelectedCamera] = useState<string | null>(null)
  const [viewMode, setViewMode] = useState("grid")

  const userInfo = {
    name: "Officer Rajesh Kumar",
    id: "POL001",
    role: "Traffic Police",
  }

  const navigation = [
    { label: "Dashboard", href: "/police/dashboard", icon: <Shield className="w-4 h-4" /> },
    { label: "Rash Driving Reports", href: "/police/reports", icon: <AlertTriangle className="w-4 h-4" /> },
    { label: "Ambulance Requests", href: "/police/ambulance-requests", icon: <Ambulance className="w-4 h-4" /> },
    { label: "Control Traffic Lights", href: "/police/traffic-control", icon: <Traffic className="w-4 h-4" /> },
    { label: "Search Vehicle", href: "/police/search-vehicle", icon: <Search className="w-4 h-4" /> },
    { label: "Camera Access", href: "/police/cameras", icon: <Camera className="w-4 h-4" />, active: true },
  ]

  const cameras = [
    {
      id: "CAM001",
      name: "Panthi Chowk 01 left",
      location: "Sector-09",
      status: "online",
      quality: "HD",
      lastUpdate: "Live",
      signalId: "SIG001",
      coordinates: { lat: 12.9716, lng: 77.5946 },
      features: ["Night Vision", "Motion Detection", "Auto Zoom"],
    },
    {
      id: "CAM002",
      name: "Brigade Road Cross",
      location: "Brigade Road & Commercial Street",
      status: "online",
      quality: "4K",
      lastUpdate: "Live",
      signalId: "SIG002",
      coordinates: { lat: 12.9698, lng: 77.6055 },
      features: ["Night Vision", "License Plate Recognition"],
    },
    {
      id: "CAM003",
      name: "Commercial Street Signal",
      location: "Commercial Street & Residency Road",
      status: "maintenance",
      quality: "HD",
      lastUpdate: "2 hours ago",
      signalId: "SIG003",
      coordinates: { lat: 12.9667, lng: 77.6102 },
      features: ["Motion Detection"],
    },
    {
      id: "CAM004",
      name: "Cubbon Park Junction",
      location: "Kasturba Road & Cubbon Road",
      status: "online",
      quality: "HD",
      lastUpdate: "Live",
      signalId: "SIG004",
      coordinates: { lat: 12.9762, lng: 77.5993 },
      features: ["Night Vision", "Motion Detection", "Audio Recording"],
    },
    {
      id: "CAM005",
      name: "Vidhana Soudha Signal",
      location: "Dr. Ambedkar Veedhi & Kumara Krupa Road",
      status: "online",
      quality: "4K",
      lastUpdate: "Live",
      signalId: "SIG005",
      coordinates: { lat: 12.9794, lng: 77.5912 },
      features: ["Night Vision", "License Plate Recognition", "Auto Zoom"],
    },
    {
      id: "CAM006",
      name: "Shivaji Nagar Junction",
      location: "Shivaji Nagar Main Road",
      status: "offline",
      quality: "HD",
      lastUpdate: "1 day ago",
      signalId: "SIG006",
      coordinates: { lat: 12.9899, lng: 77.6006 },
      features: ["Motion Detection"],
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "online":
        return "bg-green-600"
      case "offline":
        return "bg-red-600"
      case "maintenance":
        return "bg-yellow-600"
      default:
        return "bg-gray-600"
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "online":
        return "default"
      case "offline":
        return "destructive"
      case "maintenance":
        return "secondary"
      default:
        return "outline"
    }
  }

  const handleCameraSelect = (cameraId: string) => {
    setSelectedCamera(cameraId)
  }

  const handleFullscreen = (cameraId: string) => {
    alert(`Opening camera ${cameraId} in fullscreen mode`)
  }

  const handleDownload = (cameraId: string) => {
    alert(`Downloading footage from camera ${cameraId}`)
  }

  return (
    <DashboardLayout title="Camera Access" userInfo={userInfo} navigation={navigation}>
      <div className="space-y-6">
        {/* Header */}
        <Card className="bg-gradient-to-r from-indigo-500 to-indigo-600 text-white">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <Camera className="w-12 h-12 text-indigo-200" />
              <div>
                <h2 className="text-2xl font-bold mb-2">Traffic Camera System</h2>
                <p className="text-indigo-100">Live video feeds from traffic signal cameras in your patrol area</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Camera Status Overview */}
        <div className="grid md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-green-600">4</div>
              <p className="text-sm text-muted-foreground">Online</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-red-600">1</div>
              <p className="text-sm text-muted-foreground">Offline</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-yellow-600">1</div>
              <p className="text-sm text-muted-foreground">Maintenance</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-blue-600">6</div>
              <p className="text-sm text-muted-foreground">Total Cameras</p>
            </CardContent>
          </Card>
        </div>

        {/* View Controls */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Camera Controls</CardTitle>
              <div className="flex items-center gap-4">
                <Select value={viewMode} onValueChange={setViewMode}>
                  <SelectTrigger className="w-32">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="grid">Grid View</SelectItem>
                    <SelectItem value="single">Single View</SelectItem>
                    <SelectItem value="quad">Quad View</SelectItem>
                  </SelectContent>
                </Select>
                <Button variant="outline" className="bg-transparent">
                  <Download className="w-4 h-4 mr-2" />
                  Export All
                </Button>
              </div>
            </div>
          </CardHeader>
        </Card>

        {/* Camera Grid */}
        <div
          className={`grid gap-4 ${viewMode === "single" ? "grid-cols-1" : viewMode === "quad" ? "grid-cols-2" : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"}`}
        >
          {cameras.map((camera) => (
            <Card key={camera.id} className={selectedCamera === camera.id ? "ring-2 ring-indigo-500" : ""}>
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">{camera.name}</CardTitle>
                  <div className="flex items-center gap-2">
                    <div className={`w-3 h-3 rounded-full ${getStatusColor(camera.status)}`} />
                    <Badge variant={getStatusBadge(camera.status) as any}>{camera.status}</Badge>
                  </div>
                </div>
                <CardDescription className="text-sm">{camera.location}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Video Feed Placeholder */}
                <div className="aspect-video bg-gray-900 rounded-lg flex items-center justify-center relative">
                  {camera.status === "online" ? (
                    <div className="text-center text-white">
                      <Camera className="w-12 h-12 mx-auto mb-2 opacity-50" />
                      <p className="text-sm opacity-75">Live Feed</p>
                      <div className="absolute top-2 right-2 bg-red-600 text-white px-2 py-1 rounded text-xs">
                        ● LIVE
                      </div>
                    </div>
                  ) : (
                    <div className="text-center text-gray-400">
                      <Camera className="w-12 h-12 mx-auto mb-2 opacity-30" />
                      <p className="text-sm">Camera {camera.status}</p>
                    </div>
                  )}
                </div>

                {/* Camera Info */}
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div>
                    <p className="text-muted-foreground">Quality</p>
                    <p className="font-medium">{camera.quality}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Signal ID</p>
                    <p className="font-medium">{camera.signalId}</p>
                  </div>
                </div>

                {/* Features */}
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Features</p>
                  <div className="flex flex-wrap gap-1">
                    {camera.features.map((feature, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {feature}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Last Update */}
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Clock className="w-3 h-3" />
                  <span>Last update: {camera.lastUpdate}</span>
                </div>

                {/* Controls */}
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleCameraSelect(camera.id)}
                    disabled={camera.status !== "online"}
                    className="flex-1 bg-transparent"
                  >
                    <Eye className="w-4 h-4 mr-2" />
                    View
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleFullscreen(camera.id)}
                    disabled={camera.status !== "online"}
                    className="bg-transparent"
                  >
                    <Maximize className="w-4 h-4" />
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleDownload(camera.id)}
                    disabled={camera.status !== "online"}
                    className="bg-transparent"
                  >
                    <Download className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Camera Map */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="w-5 h-5" />
              Camera Locations
            </CardTitle>
            <CardDescription>Geographic distribution of traffic cameras</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="bg-gray-100 rounded-lg p-8 text-center">
              <MapPin className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">Interactive camera location map would be displayed here</p>
              <p className="text-sm text-gray-500 mt-2">
                Showing camera positions, status indicators, and coverage areas
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Recording & Storage Info */}
        <Card>
          <CardHeader>
            <CardTitle>Recording & Storage</CardTitle>
            <CardDescription>Camera recording status and storage information</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">24/7</div>
                <p className="text-sm text-muted-foreground">Recording</p>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">30 Days</div>
                <p className="text-sm text-muted-foreground">Retention</p>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-600">75%</div>
                <p className="text-sm text-muted-foreground">Storage Used</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
