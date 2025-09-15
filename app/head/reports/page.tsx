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

export default function HeadReportsPage() {
  const userInfo = {
    name: "Commissioner Tisha Si",
    id: "HEAD001",
    role: "Traffic Head",
  }

  const navigation = [
    { label: "Dashboard", href: "/head/dashboard", icon: <UserCheck className="w-4 h-4" /> },
    {
      label: "Rash Driving Reports",
      href: "/head/reports",
      icon: <AlertTriangle className="w-4 h-4" />,
      active: true,
    },
    { label: "Ambulance Requests", href: "/head/ambulance-requests", icon: <Ambulance className="w-4 h-4" /> },
    { label: "Control Traffic Lights", href: "/head/traffic-control", icon: <Traffic className="w-4 h-4" /> },
    { label: "Search Vehicle", href: "/head/search-vehicle", icon: <Search className="w-4 h-4" /> },
    { label: "Camera Access", href: "/head/cameras", icon: <Camera className="w-4 h-4" /> },
    { label: "Accident Analysis", href: "/head/accident-analysis", icon: <BarChart3 className="w-4 h-4" /> },
    { label: "Traffic Reports", href: "/head/traffic-reports", icon: <FileText className="w-4 h-4" /> },
  ]

  const reports = [
    {
      id: "RPT001",
      carNumber: "KA-01-AB-1234",
      violation: "Rash Driving",
      location: "MG Road, near City Mall",
      reportedBy: "DRV001",
      reporterName: "John Doe",
      time: "2024-01-15 14:30",
      priority: "high",
      status: "pending",
      zone: "Zone A",
      assignedOfficer: "Officer Kumar (POL001)",
      description:
        "Vehicle was driving recklessly, changing lanes without indicators and overspeeding in heavy traffic.",
    },
    {
      id: "RPT002",
      carNumber: "KA-02-CD-5678",
      violation: "Signal Jumping",
      location: "Brigade Road Junction",
      reportedBy: "DRV002",
      reporterName: "Jane Smith",
      time: "2024-01-15 13:45",
      priority: "medium",
      status: "investigating",
      zone: "Zone A",
      assignedOfficer: "Officer Singh (POL003)",
      description: "Vehicle jumped red signal at Brigade Road junction during peak hours.",
    },
    {
      id: "RPT003",
      carNumber: "KA-03-EF-9012",
      violation: "Wrong Lane Driving",
      location: "Commercial Street",
      reportedBy: "DRV003",
      reporterName: "Mike Johnson",
      time: "2024-01-15 12:15",
      priority: "low",
      status: "resolved",
      zone: "Zone A",
      assignedOfficer: "Officer Reddy (POL005)",
      description: "Vehicle was driving in the wrong lane for approximately 500 meters.",
    },
    {
      id: "RPT004",
      carNumber: "KA-04-GH-3456",
      violation: "Aggressive Behavior",
      location: "Outer Ring Road, Electronic City",
      reportedBy: "DRV004",
      reporterName: "Sarah Wilson",
      time: "2024-01-15 11:20",
      priority: "high",
      status: "pending",
      zone: "Zone C",
      assignedOfficer: "Officer Patel (POL007)",
      description: "Driver was showing aggressive behavior, honking excessively and tailgating other vehicles.",
    },
    {
      id: "RPT005",
      carNumber: "KA-05-IJ-7890",
      violation: "Over Speeding",
      location: "Hosur Road",
      reportedBy: "DRV005",
      reporterName: "David Brown",
      time: "2024-01-15 10:30",
      priority: "medium",
      status: "investigating",
      zone: "Zone C",
      assignedOfficer: "Officer Sharma (POL002)",
      description: "Vehicle was overspeeding significantly above the speed limit on Hosur Road.",
    },
    {
      id: "RPT006",
      carNumber: "KA-06-KL-2345",
      violation: "Drunk Driving",
      location: "Whitefield Main Road",
      reportedBy: "DRV006",
      reporterName: "Lisa Anderson",
      time: "2024-01-14 23:45",
      priority: "critical",
      status: "resolved",
      zone: "Zone D",
      assignedOfficer: "Officer Gupta (POL009)",
      description: "Suspected drunk driving, vehicle swerving and erratic behavior observed.",
    },
  ]

  // ... existing code for filtering and rendering ...

  return (
    <DashboardLayout title="City-wide Rash Driving Reports" userInfo={userInfo} navigation={navigation}>
      {/* Same content as police reports page but with city-wide data and additional zone information */}
    </DashboardLayout>
  )
}
