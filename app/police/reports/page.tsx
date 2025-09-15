"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Shield,
  AlertTriangle,
  Ambulance,
  TrafficCone as Traffic,
  Search,
  Camera,
  Eye,
  CheckCircle,
  Clock,
} from "lucide-react"

export default function ReportsPage() {
  const [filterStatus, setFilterStatus] = useState("all")
  const [filterPriority, setFilterPriority] = useState("all")
  const [searchTerm, setSearchTerm] = useState("")

  const userInfo = {
    name: "Officer Rajesh Kumar",
    id: "POL001",
    role: "Traffic Police",
  }

  const navigation = [
    { label: "Dashboard", href: "/police/dashboard", icon: <Shield className="w-4 h-4" /> },
    {
      label: "Rash Driving Reports",
      href: "/police/reports",
      icon: <AlertTriangle className="w-4 h-4" />,
      active: true,
    },
    { label: "Ambulance Requests", href: "/police/ambulance-requests", icon: <Ambulance className="w-4 h-4" /> },
    { label: "Control Traffic Lights", href: "/police/traffic-control", icon: <Traffic className="w-4 h-4" /> },
    { label: "Search Vehicle", href: "/police/search-vehicle", icon: <Search className="w-4 h-4" /> },
    { label: "Camera Access", href: "/police/cameras", icon: <Camera className="w-4 h-4" /> },
  ]

  const reports = [
    {
      id: "RPT001",
      carNumber: "KA-01-AB-1234",
      violation: "Rash Driving",
      location: "Hudco",
      reportedBy: "DRV001",
      reporterName: "Shreyansh Arpit Ward",
      time: "2024-01-15 14:30",
      priority: "high",
      status: "pending",
      description:
        "Vehicle was driving recklessly, changing lanes without indicators and overspeeding in heavy traffic.",
    },
    {
      id: "RPT002",
      carNumber: "KA-02-CD-5678",
      violation: "Signal Jumping",
      location: "Rungta road",
      reportedBy: "DRV002",
      reporterName: "Satyendra prajapti",
      time: "2024-01-15 13:45",
      priority: "medium",
      status: "investigating",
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
      description: "Vehicle was driving in the wrong lane for approximately 500 meters.",
    },
    {
      id: "RPT004",
      carNumber: "KA-04-GH-3456",
      violation: "Aggressive Behavior",
      location: "Outer Ring Road",
      reportedBy: "DRV004",
      reporterName: "Sarah Wilson",
      time: "2024-01-15 11:20",
      priority: "high",
      status: "pending",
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
      description: "Vehicle was overspeeding significantly above the speed limit on Hosur Road.",
    },
  ]

  const handleStatusUpdate = (reportId: string, newStatus: string) => {
    alert(`Report ${reportId} status updated to: ${newStatus}`)
  }

  const filteredReports = reports.filter((report) => {
    const matchesStatus = filterStatus === "all" || report.status === filterStatus
    const matchesPriority = filterPriority === "all" || report.priority === filterPriority
    const matchesSearch =
      searchTerm === "" ||
      report.carNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      report.violation.toLowerCase().includes(searchTerm.toLowerCase()) ||
      report.location.toLowerCase().includes(searchTerm.toLowerCase())

    return matchesStatus && matchesPriority && matchesSearch
  })

  return (
    <DashboardLayout title="Rash Driving Reports" userInfo={userInfo} navigation={navigation}>
      <div className="space-y-6">
        {/* Header */}
        <Card className="bg-gradient-to-r from-red-500 to-red-600 text-white">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <AlertTriangle className="w-12 h-12 text-red-200" />
              <div>
                <h2 className="text-2xl font-bold mb-2">Traffic Violation Reports</h2>
                <p className="text-red-100">Review and manage reports submitted by drivers</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Filters */}
        <Card>
          <CardHeader>
            <CardTitle>Filter Reports</CardTitle>
            <CardDescription>Filter reports by status, priority, or search terms</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-4 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Search</label>
                <Input
                  placeholder="Car number, violation, location..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Status</label>
                <Select value={filterStatus} onValueChange={setFilterStatus}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="investigating">Investigating</SelectItem>
                    <SelectItem value="resolved">Resolved</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Priority</label>
                <Select value={filterPriority} onValueChange={setFilterPriority}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Priority</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="low">Low</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Actions</label>
                <Button variant="outline" className="w-full bg-transparent">
                  Export Reports
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Reports List */}
        <div className="space-y-4">
          {filteredReports.map((report) => (
            <Card key={report.id}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Badge
                      variant={
                        report.priority === "high"
                          ? "destructive"
                          : report.priority === "medium"
                            ? "default"
                            : "secondary"
                      }
                    >
                      {report.priority.toUpperCase()}
                    </Badge>
                    <CardTitle className="text-lg">{report.id}</CardTitle>
                    <Badge
                      variant="outline"
                      className={
                        report.status === "resolved"
                          ? "border-green-300 text-green-600"
                          : report.status === "investigating"
                            ? "border-yellow-300 text-yellow-600"
                            : "border-red-300 text-red-600"
                      }
                    >
                      {report.status}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="w-4 h-4" />
                    {report.time}
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <div>
                      <p className="text-sm text-muted-foreground">Vehicle Details</p>
                      <p className="font-medium text-lg">{report.carNumber}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Violation Type</p>
                      <p className="font-medium">{report.violation}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Location</p>
                      <p className="font-medium">{report.location}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Reported By</p>
                      <p className="font-medium">
                        {report.reporterName} ({report.reportedBy})
                      </p>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div>
                      <p className="text-sm text-muted-foreground">Description</p>
                      <p className="text-sm">{report.description}</p>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" className="bg-transparent">
                        <Eye className="w-4 h-4 mr-2" />
                        View Details
                      </Button>
                      {report.status === "pending" && (
                        <Button
                          size="sm"
                          onClick={() => handleStatusUpdate(report.id, "investigating")}
                          className="bg-blue-600 hover:bg-blue-700"
                        >
                          Start Investigation
                        </Button>
                      )}
                      {report.status === "investigating" && (
                        <Button
                          size="sm"
                          onClick={() => handleStatusUpdate(report.id, "resolved")}
                          className="bg-green-600 hover:bg-green-700"
                        >
                          <CheckCircle className="w-4 h-4 mr-2" />
                          Mark Resolved
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredReports.length === 0 && (
          <Card>
            <CardContent className="p-8 text-center">
              <AlertTriangle className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">No reports found matching your filters.</p>
            </CardContent>
          </Card>
        )}
      </div>
    </DashboardLayout>
  )
}
