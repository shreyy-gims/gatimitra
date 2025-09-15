"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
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
  User,
  Car,
} from "lucide-react"

export default function SearchVehiclePage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [searchResults, setSearchResults] = useState<any>(null)
  const [isSearching, setIsSearching] = useState(false)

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
    { label: "Search Vehicle", href: "/police/search-vehicle", icon: <Search className="w-4 h-4" />, active: true },
    { label: "Camera Access", href: "/police/cameras", icon: <Camera className="w-4 h-4" /> },
  ]

  const handleSearch = async () => {
    if (!searchQuery.trim()) return

    setIsSearching(true)

    // Simulate search
    setTimeout(() => {
      setSearchResults({
        carNumber: searchQuery.toUpperCase(),
        owner: {
          name: "Rajesh Sharma",
          address: "123 Koramangala, Bangalore, Karnataka 560034",
          phone: "+91 9876543210",
          licenseNumber: "KA1234567890",
        },
        vehicle: {
          make: "Maruti Suzuki",
          model: "Swift",
          year: "2020",
          color: "White",
          fuelType: "Petrol",
          registrationDate: "15-Mar-2020",
          insurance: "Valid until 14-Mar-2025",
          puc: "Valid until 10-Jan-2025",
        },
        location: {
          lastSeen: "MG Road Junction",
          timestamp: "2024-01-15 14:25:30",
          coordinates: { lat: 12.9716, lng: 77.5946 },
        },
        violations: [
          {
            id: "VIO001",
            type: "Over Speeding",
            date: "2024-01-10",
            location: "Outer Ring Road",
            fine: "₹1,000",
            status: "Paid",
          },
          {
            id: "VIO002",
            type: "Parking Violation",
            date: "2024-01-05",
            location: "Commercial Street",
            fine: "₹500",
            status: "Pending",
          },
        ],
        reports: [
          {
            id: "RPT001",
            type: "Rash Driving",
            date: "2024-01-15",
            location: "MG Road",
            reportedBy: "DRV001",
            status: "Under Investigation",
          },
        ],
      })
      setIsSearching(false)
    }, 1500)
  }

  const recentSearches = [
    { carNumber: "KA-01-AB-1234", timestamp: "10 mins ago" },
    { carNumber: "KA-02-CD-5678", timestamp: "25 mins ago" },
    { carNumber: "KA-03-EF-9012", timestamp: "1 hour ago" },
  ]

  return (
    <DashboardLayout title="Vehicle Search" userInfo={userInfo} navigation={navigation}>
      <div className="space-y-6">
        {/* Header */}
        <Card className="bg-gradient-to-r from-purple-500 to-purple-600 text-white">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <Search className="w-12 h-12 text-purple-200" />
              <div>
                <h2 className="text-2xl font-bold mb-2">Vehicle Search System</h2>
                <p className="text-purple-100">Search for vehicle information and track last known location</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Search Section */}
        <Card>
          <CardHeader>
            <CardTitle>Search Vehicle</CardTitle>
            <CardDescription>Enter car number to get detailed vehicle and owner information</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex gap-4">
              <div className="flex-1">
                <Input
                  placeholder="Enter car number (e.g., KA-01-AB-1234)"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleSearch()}
                />
              </div>
              <Button
                onClick={handleSearch}
                disabled={isSearching || !searchQuery.trim()}
                className="bg-purple-600 hover:bg-purple-700"
              >
                {isSearching ? "Searching..." : "Search"}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Search Results */}
        {searchResults && (
          <div className="space-y-6">
            {/* Vehicle Information */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Car className="w-5 h-5" />
                  Vehicle Information
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <div>
                      <p className="text-sm text-muted-foreground">Registration Number</p>
                      <p className="text-2xl font-bold text-purple-600">{searchResults.carNumber}</p>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-muted-foreground">Make & Model</p>
                        <p className="font-medium">
                          {searchResults.vehicle.make} {searchResults.vehicle.model}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Year</p>
                        <p className="font-medium">{searchResults.vehicle.year}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Color</p>
                        <p className="font-medium">{searchResults.vehicle.color}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Fuel Type</p>
                        <p className="font-medium">{searchResults.vehicle.fuelType}</p>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div>
                      <p className="text-sm text-muted-foreground">Registration Date</p>
                      <p className="font-medium">{searchResults.vehicle.registrationDate}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Insurance Status</p>
                      <Badge className="bg-green-600">{searchResults.vehicle.insurance}</Badge>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">PUC Status</p>
                      <Badge className="bg-green-600">{searchResults.vehicle.puc}</Badge>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Owner Information */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="w-5 h-5" />
                  Owner Information
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <div>
                      <p className="text-sm text-muted-foreground">Owner Name</p>
                      <p className="font-medium text-lg">{searchResults.owner.name}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Phone Number</p>
                      <p className="font-medium">{searchResults.owner.phone}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">License Number</p>
                      <p className="font-medium">{searchResults.owner.licenseNumber}</p>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Address</p>
                    <p className="font-medium">{searchResults.owner.address}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Last Known Location */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-red-600" />
                  Last Known Location
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between p-4 bg-red-50 rounded-lg border border-red-200">
                  <div className="flex items-center gap-3">
                    <MapPin className="w-6 h-6 text-red-600" />
                    <div>
                      <p className="font-medium text-lg">{searchResults.location.lastSeen}</p>
                      <p className="text-sm text-muted-foreground flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {searchResults.location.timestamp}
                      </p>
                    </div>
                  </div>
                  <Button variant="outline" className="bg-transparent">
                    View on Map
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Violations History */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-orange-600" />
                  Violations History
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {searchResults.violations.map((violation: any) => (
                    <div
                      key={violation.id}
                      className="flex items-center justify-between p-3 bg-orange-50 rounded-lg border border-orange-200"
                    >
                      <div>
                        <p className="font-medium">{violation.type}</p>
                        <p className="text-sm text-muted-foreground">
                          {violation.date} • {violation.location}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-medium">{violation.fine}</p>
                        <Badge variant={violation.status === "Paid" ? "default" : "destructive"}>
                          {violation.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Recent Reports */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-red-600" />
                  Recent Reports
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {searchResults.reports.map((report: any) => (
                    <div
                      key={report.id}
                      className="flex items-center justify-between p-3 bg-red-50 rounded-lg border border-red-200"
                    >
                      <div>
                        <p className="font-medium">{report.type}</p>
                        <p className="text-sm text-muted-foreground">
                          {report.date} • {report.location} • Reported by {report.reportedBy}
                        </p>
                      </div>
                      <Badge variant="outline" className="border-red-300 text-red-600">
                        {report.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Recent Searches */}
        {!searchResults && (
          <Card>
            <CardHeader>
              <CardTitle>Recent Searches</CardTitle>
              <CardDescription>Your recent vehicle searches</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {recentSearches.map((search, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                    <span className="font-medium">{search.carNumber}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-muted-foreground">{search.timestamp}</span>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => setSearchQuery(search.carNumber)}
                        className="bg-transparent"
                      >
                        Search Again
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </DashboardLayout>
  )
}
