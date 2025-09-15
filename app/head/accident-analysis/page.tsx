"use client"

import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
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
  MapPin,
  Clock,
  TrendingUp,
  TrendingDown,
  Calendar,
  Download,
} from "lucide-react"

export default function AccidentAnalysisPage() {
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
    {
      label: "Accident Analysis",
      href: "/head/accident-analysis",
      icon: <BarChart3 className="w-4 h-4" />,
      active: true,
    },
    { label: "Traffic Reports", href: "/head/traffic-reports", icon: <FileText className="w-4 h-4" /> },
  ]

  const accidentStats = [
    {
      title: "Total Accidents",
      value: "1,247",
      change: "-8%",
      trend: "down",
      period: "This Year",
      color: "text-red-600",
    },
    {
      title: "Fatal Accidents",
      value: "23",
      change: "-15%",
      trend: "down",
      period: "This Year",
      color: "text-red-800",
    },
    {
      title: "Minor Injuries",
      value: "892",
      change: "-5%",
      trend: "down",
      period: "This Year",
      color: "text-orange-600",
    },
    {
      title: "Property Damage",
      value: "332",
      change: "+2%",
      trend: "up",
      period: "This Year",
      color: "text-yellow-600",
    },
  ]

  const blackspots = [
    {
      location: "Outer Ring Road - Electronic City Junction",
      accidents: 45,
      severity: "high",
      lastIncident: "2 days ago",
      improvements: "Signal timing optimized, speed cameras installed",
    },
    {
      location: "Hosur Road - Silk Board Junction",
      accidents: 38,
      severity: "high",
      lastIncident: "1 week ago",
      improvements: "Additional signage, lane markings renewed",
    },
    {
      location: "Bannerghatta Road - Jayadeva Junction",
      accidents: 29,
      severity: "medium",
      lastIncident: "3 days ago",
      improvements: "Traffic police deployment increased",
    },
    {
      location: "Whitefield Road - ITPL Junction",
      accidents: 24,
      severity: "medium",
      lastIncident: "5 days ago",
      improvements: "Under review for infrastructure changes",
    },
  ]

  const timeAnalysis = [
    { time: "06:00-09:00", accidents: 156, percentage: 12.5, type: "Morning Rush" },
    { time: "09:00-12:00", accidents: 89, percentage: 7.1, type: "Morning" },
    { time: "12:00-15:00", accidents: 124, percentage: 9.9, type: "Afternoon" },
    { time: "15:00-18:00", accidents: 203, percentage: 16.3, type: "Evening Rush" },
    { time: "18:00-21:00", accidents: 187, percentage: 15.0, type: "Evening" },
    { time: "21:00-06:00", accidents: 488, percentage: 39.2, type: "Night" },
  ]

  const causeAnalysis = [
    { cause: "Over Speeding", count: 387, percentage: 31.0, trend: "down" },
    { cause: "Drunk Driving", count: 234, percentage: 18.8, trend: "down" },
    { cause: "Rash Driving", count: 198, percentage: 15.9, trend: "up" },
    { cause: "Signal Jumping", count: 156, percentage: 12.5, trend: "down" },
    { cause: "Weather Conditions", count: 134, percentage: 10.7, trend: "up" },
    { cause: "Vehicle Defects", count: 89, percentage: 7.1, trend: "down" },
    { cause: "Others", count: 49, percentage: 3.9, trend: "stable" },
  ]

  const monthlyTrend = [
    { month: "Jan", accidents: 98, fatalities: 2 },
    { month: "Feb", accidents: 87, fatalities: 1 },
    { month: "Mar", accidents: 112, fatalities: 3 },
    { month: "Apr", accidents: 95, fatalities: 1 },
    { month: "May", accidents: 108, fatalities: 2 },
    { month: "Jun", accidents: 89, fatalities: 1 },
    { month: "Jul", accidents: 102, fatalities: 2 },
    { month: "Aug", accidents: 94, fatalities: 1 },
    { month: "Sep", accidents: 87, fatalities: 2 },
    { month: "Oct", accidents: 91, fatalities: 1 },
    { month: "Nov", accidents: 85, fatalities: 3 },
    { month: "Dec", accidents: 99, fatalities: 3 },
  ]

  return (
    <DashboardLayout title="Accident Analysis" userInfo={userInfo} navigation={navigation}>
      <div className="space-y-6">
        {/* Header */}
        <Card className="bg-gradient-to-r from-red-500 to-red-600 text-white">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <BarChart3 className="w-12 h-12 text-red-200" />
              <div>
                <h2 className="text-2xl font-bold mb-2">Accident Analysis Dashboard</h2>
                <p className="text-red-100">Comprehensive analysis of traffic accidents and safety metrics</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Filters */}
        <Card>
          <CardHeader>
            <CardTitle>Analysis Filters</CardTitle>
            <CardDescription>Filter data by time period, location, and accident type</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-4 gap-4">
              <Select defaultValue="2024">
                <SelectTrigger>
                  <SelectValue placeholder="Select Year" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="2024">2024</SelectItem>
                  <SelectItem value="2023">2023</SelectItem>
                  <SelectItem value="2022">2022</SelectItem>
                </SelectContent>
              </Select>
              <Select defaultValue="all">
                <SelectTrigger>
                  <SelectValue placeholder="Select Zone" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Zones</SelectItem>
                  <SelectItem value="zone-a">Zone A (Central)</SelectItem>
                  <SelectItem value="zone-b">Zone B (North)</SelectItem>
                  <SelectItem value="zone-c">Zone C (South)</SelectItem>
                  <SelectItem value="zone-d">Zone D (East)</SelectItem>
                </SelectContent>
              </Select>
              <Select defaultValue="all">
                <SelectTrigger>
                  <SelectValue placeholder="Accident Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="fatal">Fatal</SelectItem>
                  <SelectItem value="injury">Injury</SelectItem>
                  <SelectItem value="property">Property Damage</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" className="bg-transparent">
                <Download className="w-4 h-4 mr-2" />
                Export Report
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Accident Statistics */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {accidentStats.map((stat, index) => (
            <Card key={index}>
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium text-sm">{stat.title}</h4>
                  <div className="flex items-center gap-1">
                    {stat.trend === "down" ? (
                      <TrendingDown className="w-4 h-4 text-green-600" />
                    ) : (
                      <TrendingUp className="w-4 h-4 text-red-600" />
                    )}
                    <span
                      className={`text-sm font-medium ${stat.trend === "down" ? "text-green-600" : "text-red-600"}`}
                    >
                      {stat.change}
                    </span>
                  </div>
                </div>
                <div className={`text-2xl font-bold ${stat.color} mb-1`}>{stat.value}</div>
                <p className="text-xs text-muted-foreground">{stat.period}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Monthly Trend Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="w-5 h-5" />
              Monthly Accident Trend
            </CardTitle>
            <CardDescription>Accident frequency and fatalities by month</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {monthlyTrend.map((data, index) => (
                <div key={index} className="flex items-center gap-4">
                  <div className="w-12 text-sm font-medium">{data.month}</div>
                  <div className="flex-1">
                    <div className="flex items-center gap-4">
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm">Accidents</span>
                          <span className="text-sm font-medium">{data.accidents}</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-orange-500 h-2 rounded-full"
                            style={{ width: `${(data.accidents / 120) * 100}%` }}
                          />
                        </div>
                      </div>
                      <div className="w-20">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm">Fatal</span>
                          <span className="text-sm font-medium text-red-600">{data.fatalities}</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-red-500 h-2 rounded-full"
                            style={{ width: `${(data.fatalities / 3) * 100}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Blackspots */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="w-5 h-5 text-red-600" />
                Accident Blackspots
              </CardTitle>
              <CardDescription>High-risk locations requiring immediate attention</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {blackspots.map((spot, index) => (
                  <div key={index} className="p-4 border rounded-lg">
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-medium text-sm">{spot.location}</h4>
                      <Badge variant={spot.severity === "high" ? "destructive" : "default"}>{spot.severity} risk</Badge>
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-sm mb-3">
                      <div>
                        <span className="text-muted-foreground">Accidents:</span>
                        <span className="font-medium ml-2">{spot.accidents}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Last incident:</span>
                        <span className="font-medium ml-2">{spot.lastIncident}</span>
                      </div>
                    </div>
                    <div className="text-xs text-muted-foreground">
                      <strong>Improvements:</strong> {spot.improvements}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Time Analysis */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-blue-600" />
                Time-wise Analysis
              </CardTitle>
              <CardDescription>Accident distribution by time of day</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {timeAnalysis.map((time, index) => (
                  <div key={index} className="flex items-center gap-4">
                    <div className="w-24 text-sm font-medium">{time.time}</div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm">{time.type}</span>
                        <span className="text-sm font-medium">
                          {time.accidents} ({time.percentage}%)
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className={`h-2 rounded-full ${
                            time.percentage > 15
                              ? "bg-red-500"
                              : time.percentage > 10
                                ? "bg-orange-500"
                                : "bg-green-500"
                          }`}
                          style={{ width: `${(time.percentage / 40) * 100}%` }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Cause Analysis */}
        <Card>
          <CardHeader>
            <CardTitle>Accident Cause Analysis</CardTitle>
            <CardDescription>Primary causes of traffic accidents and their trends</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              {causeAnalysis.map((cause, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-medium">{cause.cause}</span>
                      <div className="flex items-center gap-2">
                        {cause.trend === "down" ? (
                          <TrendingDown className="w-4 h-4 text-green-600" />
                        ) : cause.trend === "up" ? (
                          <TrendingUp className="w-4 h-4 text-red-600" />
                        ) : (
                          <div className="w-4 h-4" />
                        )}
                        <span className="text-sm font-medium">{cause.count}</span>
                      </div>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-indigo-500 h-2 rounded-full"
                        style={{ width: `${(cause.percentage / 35) * 100}%` }}
                      />
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">{cause.percentage}% of total accidents</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recommendations */}
        <Card>
          <CardHeader>
            <CardTitle>Safety Recommendations</CardTitle>
            <CardDescription>Data-driven recommendations to improve road safety</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-medium mb-3">Immediate Actions</h4>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0" />
                    <span>Deploy additional traffic police at Outer Ring Road during evening hours</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0" />
                    <span>Install speed cameras at identified blackspot locations</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0" />
                    <span>Increase drunk driving checkpoints during night hours</span>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-3">Long-term Improvements</h4>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0" />
                    <span>Redesign signal timing at high-accident junctions</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0" />
                    <span>Implement AI-based traffic monitoring systems</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0" />
                    <span>Enhance road infrastructure at accident-prone areas</span>
                  </li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
