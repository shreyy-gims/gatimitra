"use client"

import { DashboardLayout } from "@/components/layout/dashboard-layout"
import {
  UserCheck,
  AlertTriangle,
  Ambulance,
  TrafficCone as Traffic,
  Search,
  Camera,
  BarChart3,
  FileText,
} from "lucide-react"

export default function HeadTrafficControlPage() {
  const userInfo = {
    name: "Commissioner Tisha Si",
    id: "HEAD001",
    role: "Traffic Head",
  }

  const navigation = [
    { label: "Dashboard", href: "/head/dashboard", icon: <UserCheck className="w-4 h-4" /> },
    { label: "Rash Driving Reports", href: "/head/reports", icon: <AlertTriangle className="w-4 h-4" /> },
    { label: "Ambulance Requests", href: "/head/ambulance-requests", icon: <Ambulance className="w-4 h-4" /> },
    {
      label: "Control Traffic Lights",
      href: "/head/traffic-control",
      icon: <Traffic className="w-4 h-4" />,
      active: true,
    },
    { label: "Search Vehicle", href: "/head/search-vehicle", icon: <Search className="w-4 h-4" /> },
    { label: "Camera Access", href: "/head/cameras", icon: <Camera className="w-4 h-4" /> },
    { label: "Accident Analysis", href: "/head/accident-analysis", icon: <BarChart3 className="w-4 h-4" /> },
    { label: "Traffic Reports", href: "/head/traffic-reports", icon: <FileText className="w-4 h-4" /> },
  ]

  return (
    <DashboardLayout title="City-wide Traffic Control" userInfo={userInfo} navigation={navigation}>
      {/* Same content as police traffic control page but with city-wide data and additional controls */}
    </DashboardLayout>
  )
}
