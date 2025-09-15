"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  UserCheck,
  AlertTriangle,
  Ambulance,
  TrafficCone as Traffic,
  Search,
  Camera,
  BarChart3,
  FileText,
  Download,
  Eye,
  Filter,
  Calendar,
  Clock,
  MapPin,
} from "lucide-react"

export default function TrafficReportsPage() {
  const [filterType, setFilterType] = useState("all")
  const [filterStatus, setFilterStatus] = useState("all")
  const [searchTerm, setSearchTerm] = useState("")

  const userInfo = {
    name: "Commissioner Tisha Si",
    id: "HEAD001",
    role: "Traffic Head",
  }

  const navigation = [
    { label: "Dashboard", href: "/head/dashboard", icon: <UserCheck className="w-4 h-4" /> },
    { label: "Rash Driving Reports", href: "/head/reports", icon: <AlertTriangle className="w-4 h-4" /> },
    { label: "Ambulance Requests", href: "/head/ambulance-requests", icon: <Ambulance className="w-4 h-4" /> },
    { label: "Control Traffic Lights", href: "/head/traffic-control", icon: <Traffic className="w-4 h-4" /> },
    { label: "Search Vehicle", href: "/head/search-vehicle", icon: <Search className="w-4 h-4" /> },
    { label: "Camera Access", href: "/head/cameras", icon: <Camera className="w-4 h-4" /> },
    { label: "Accident Analysis", href: "/head/accident-analysis", icon: <BarChart3 className="w-4 h-4" /> },
    {
      label: "Traffic Reports",
      href: "/head/traffic-reports",
      icon: <FileText className="w-4 h-4" />,
      active: true,
    },
  ]

  const reportStats = [
    { label: "Total Reports", value: "2,847", color: "text-blue-600", bgColor: "bg-blue-50" },
    { label: "Pending Review", value: "156", color: "text-orange-600", bgColor: "bg-orange-50" },
    { label: "Resolved", value: "2,691", color: "text-green-600", bgColor: "bg-green-50" },
    { label: "This Month", value: "234", color: "text-purple-600", bgColor: "bg-purple-50" },
  ]

  const reports = [
    {
      id: "RPT2024001",
      type: "Violation Report",
      title: "Rash Driving on MG Road",
      submittedBy: "Officer Kumar (POL001)",
      date: "2024-01-15",
      time: "14:30",
      location: "MG Road Junction",
      status: "resolved",
      priority: "high",
      description: "Multiple vehicles reported for rash driving during peak hours",
      actions: "3 challans issued, additional patrol deployed",
    },
    {
      id: "RPT2024002",
      type: "Accident Report",
      title: "Minor Collision at Brigade Road",
      submittedBy: "Officer Singh (POL003)",
      date: "2024-01-15",
      time: "12:15",
      location: "Brigade Road Cross",
      status: "under_review",
      priority: "medium",
      description: "Two-wheeler collision with car, minor injuries reported",
      actions: "Medical assistance provided, investigation ongoing",
    },
    {
      id: "RPT2024003",
      type: "Infrastructure Report",
      title: "Traffic Signal Malfunction",
      submittedBy: "Officer Reddy (POL005)",
      date: "2024-01-15",
      time: "09:45",
      location: "Commercial Street Signal",
      status: "resolved",
      priority: "high",
      description: "Traffic signal stuck on red, causing congestion",
      actions: "Signal repaired, traffic flow normalized",
    },
    {
      id: "RPT2024004",
      type: "Emergency Report",
      title: "Ambulance Route Clearance",
      submittedBy: "Officer Patel (POL007)",
      date: "2024-01-14",
      time: "18:20",
      location: "Outer Ring Road",
      status: "resolved",
      priority: "critical",
      description: "Emergency corridor cleared for critical patient transport",
      actions: "Route cleared in 3 minutes, patient reached hospital safely",
    },
    {
      id: "RPT2024005",
      type: "Violation Report",
      title: "Illegal Parking Enforcement",
      submittedBy: "Officer Sharma (POL002)",
      date: "2024-01-14",
      time: "16:30",
      location: "Cubbon Park Area",
      status: "pending",
      priority: "low",
      description: "Multiple vehicles parked in no-parking zones",
      actions: "Pending towing operation approval",
    },
    {
      id: "RPT2024006",
      type: "System Report",
      title: "Camera Network Status",
      submittedBy: "System Administrator",
      date: "2024-01-14",
      time: "08:00",
      location: "City-wide",
      status: "resolved",
      priority: "medium",
      description: "Daily system health report for traffic camera network",
      actions: "2 cameras offline, maintenance scheduled",
    },
  ]

  const filteredReports = reports.filter((report) => {
    const matchesType = filterType === "all" || report.type.toLowerCase().includes(filterType.toLowerCase())
    const matchesStatus = filterStatus === "all" || report.status === filterStatus
    const matchesSearch =
      searchTerm === "" ||
      report.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      report.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      report.id.toLowerCase().includes(searchTerm.toLowerCase())

    return matchesType && matchesStatus && matchesSearch
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "resolved":
        return "border-green-300 text-green-600"
      case "under_review":
        return "border-yellow-300 text-yellow-600"
      case "pending":
        return "border-red-300 text-red-600"
      default:
        return "border-gray-300 text-gray-600"
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "critical":
        return "destructive"
      case "high":
        return "destructive"
      case "medium":
        return "default"
      case "low":
        return "secondary"
      default:
        return "outline"
    }
  }

  return (
    <DashboardLayout title="Traffic Reports" userInfo={userInfo} navigation={navigation}>
      <div className="space-y-6">
        {/* Header */}
        <Card className="bg-gradient-to-r from-green-500 to-green-600 text-white">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <FileText className="w-12 h-12 text-green-200" />
              <div>
                <h2 className="text-2xl font-bold mb-2">Traffic Reports Management</h2>
                <p className="text-green-100">Comprehensive view of all traffic-related reports and documentation</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Report Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {reportStats.map((stat, index) => (
            <Card key={index} className={stat.bgColor}>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                    <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
                  </div>
                  <FileText className={`w-8 h-8 ${stat.color}`} />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Filters */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Filter className="w-5 h-5" />
              Filter Reports
            </CardTitle>
            <CardDescription>Filter reports by type, status, date, or search terms</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-5 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Search</label>
                <Input
                  placeholder="Report ID, title, location..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Report Type</label>
                <Select value={filterType} onValueChange={setFilterType}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="violation">Violation Report</SelectItem>
                    <SelectItem value="accident">Accident Report</SelectItem>
                    <SelectItem value="infrastructure">Infrastructure Report</SelectItem>
                    <SelectItem value="emergency">Emergency Report</SelectItem>
                    <SelectItem value="system">System Report</SelectItem>
                  </SelectContent>
                </Select>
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
                    <SelectItem value="under_review">Under Review</SelectItem>
                    <SelectItem value="resolved">Resolved</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Date Range</label>
                <Select defaultValue="week">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="today">Today</SelectItem>
                    <SelectItem value="week">This Week</SelectItem>
                    <SelectItem value="month">This Month</SelectItem>
                    <SelectItem value="quarter">This Quarter</SelectItem>
                    <SelectItem value="year">This Year</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Actions</label>
                <Button variant="outline" className="w-full bg-transparent">
                  <Download className="w-4 h-4 mr-2" />
                  Export All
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
                    <Badge variant={getPriorityColor(report.priority) as any}>{report.priority.toUpperCase()}</Badge>
                    <CardTitle className="text-lg">{report.id}</CardTitle>
                    <Badge variant="outline" className={getStatusColor(report.status)}>
                      {report.status.replace("_", " ")}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="w-4 h-4" />
                    {report.date}
                    <Clock className="w-4 h-4" />
                    {report.time}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="outline">{report.type}</Badge>
                  <span className="text-muted-foreground">•</span>
                  <span className="text-sm text-muted-foreground">{report.submittedBy}</span>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium text-lg mb-2">{report.title}</h4>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                      <MapPin className="w-4 h-4" />
                      {report.location}
                    </div>
                    <p className="text-sm text-muted-foreground">{report.description}</p>
                  </div>

                  {report.actions && (
                    <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                      <p className="text-sm">
                        <strong className="text-green-800">Actions Taken:</strong> {report.actions}
                      </p>
                    </div>
                  )}

                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" className="bg-transparent">
                      <Eye className="w-4 h-4 mr-2" />
                      View Details
                    </Button>
                    <Button size="sm" variant="outline" className="bg-transparent">
                      <Download className="w-4 h-4 mr-2" />
                      Download
                    </Button>
                    {report.status === "pending" && (
                      <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                        Review Report
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredReports.length === 0 && (
          <Card>
            <CardContent className="p-8 text-center">
              <FileText className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">No reports found matching your filters.</p>
            </CardContent>
          </Card>
        )}

        {/* Report Generation */}
        <Card>
          <CardHeader>
            <CardTitle>Generate Custom Reports</CardTitle>
            <CardDescription>Create custom reports for specific analysis and documentation</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-4">
              <Button variant="outline" className="h-20 flex-col gap-2 bg-transparent">
                <BarChart3 className="w-6 h-6" />
                Monthly Summary Report
              </Button>
              <Button variant="outline" className="h-20 flex-col gap-2 bg-transparent">
                <AlertTriangle className="w-6 h-6" />
                Violation Analysis Report
              </Button>
              <Button variant="outline" className="h-20 flex-col gap-2 bg-transparent">
                <Traffic className="w-6 h-6" />
                Traffic Flow Report
              </Button>
              <Button variant="outline" className="h-20 flex-col gap-2 bg-transparent">
                <Camera className="w-6 h-6" />
                System Performance Report
              </Button>
              <Button variant="outline" className="h-20 flex-col gap-2 bg-transparent">
                <Ambulance className="w-6 h-6" />
                Emergency Response Report
              </Button>
              <Button variant="outline" className="h-20 flex-col gap-2 bg-transparent">
                <FileText className="w-6 h-6" />
                Custom Report Builder
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
