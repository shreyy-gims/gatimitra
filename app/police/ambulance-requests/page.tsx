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
  CheckCircle,
  Clock,
  MapPin,
  Phone,
} from "lucide-react"

export default function AmbulanceRequestsPage() {
  const userInfo = {
    name: "Officer Rajesh Kumar",
    id: "POL001",
    role: "Traffic Police",
  }

  const navigation = [
    { label: "Dashboard", href: "/police/dashboard", icon: <Shield className="w-4 h-4" /> },
    { label: "Rash Driving Reports", href: "/police/reports", icon: <AlertTriangle className="w-4 h-4" /> },
    {
      label: "Ambulance Requests",
      href: "/police/ambulance-requests",
      icon: <Ambulance className="w-4 h-4" />,
      active: true,
    },
    { label: "Control Traffic Lights", href: "/police/traffic-control", icon: <Traffic className="w-4 h-4" /> },
    { label: "Search Vehicle", href: "/police/search-vehicle", icon: <Search className="w-4 h-4" /> },
    { label: "Camera Access", href: "/police/cameras", icon: <Camera className="w-4 h-4" /> },
  ]

  const activeRequests = [
    {
      id: "AMB001",
      ambulanceId: "KA-01-AMB-001",
      hospital: "JLN Sec-9 Hospital",
      destination: "Adarsh Nagar",
      route: "Sector-9 → Hudco → Durg",
      requestTime: "14:25",
      eta: "5 mins",
      priority: "critical",
      patientCondition: "Heart Attack",
      contactNumber: "+91 9876543210",
      status: "approved",
      currentLocation: "Hudco",
    },
    {
      id: "AMB002",
      ambulanceId: "KA-02-AMB-045",
      hospital: "Chandulal Hospital",
      destination: "NIMHANS",
      route: "Ring Road → Bannerghatta Road",
      requestTime: "14:15",
      eta: "12 mins",
      priority: "high",
      patientCondition: "Accident Victim",
      contactNumber: "+91 9876543211",
      status: "approved",
      currentLocation: "Silk Board Junction",
    },
    {
      id: "AMB003",
      ambulanceId: "KA-03-AMB-078",
      hospital: "Columbia Asia",
      destination: "Narayana Health",
      route: "Whitefield Road → Outer Ring Road",
      requestTime: "14:30",
      eta: "8 mins",
      priority: "medium",
      patientCondition: "Emergency Surgery",
      contactNumber: "+91 9876543212",
      status: "pending",
      currentLocation: "Whitefield Main Road",
    },
  ]

  const completedRequests = [
    {
      id: "AMB004",
      ambulanceId: "KA-04-AMB-023",
      hospital: "BGS Global Hospital",
      destination: "St. John's Hospital",
      completedTime: "13:45",
      duration: "15 mins",
      status: "completed",
    },
    {
      id: "AMB005",
      ambulanceId: "KA-05-AMB-067",
      hospital: "Aster CMI Hospital",
      destination: "Manipal Hospital",
      completedTime: "12:30",
      duration: "20 mins",
      status: "completed",
    },
  ]

  const handleApproveRequest = (requestId: string) => {
    alert(`Green corridor approved for request ${requestId}`)
  }

  const handleCompleteRequest = (requestId: string) => {
    alert(`Request ${requestId} marked as completed`)
  }

  return (
    <DashboardLayout title="Ambulance Requests" userInfo={userInfo} navigation={navigation}>
      <div className="space-y-6">
        {/* Header */}
        <Card className="bg-gradient-to-r from-blue-500 to-blue-600 text-white">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <Ambulance className="w-12 h-12 text-blue-200" />
              <div>
                <h2 className="text-2xl font-bold mb-2">Ambulance Green Corridor</h2>
                <p className="text-blue-100">Manage emergency ambulance route clearance requests</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Active Requests */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-red-600" />
              Active Requests ({activeRequests.length})
            </CardTitle>
            <CardDescription>Emergency ambulance requests requiring immediate attention</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {activeRequests.map((request) => (
                <div
                  key={request.id}
                  className={`border-l-4 p-4 rounded-r-lg ${
                    request.priority === "critical"
                      ? "border-red-500 bg-red-50"
                      : request.priority === "high"
                        ? "border-orange-500 bg-orange-50"
                        : "border-yellow-500 bg-yellow-50"
                  }`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <Badge
                        variant={request.priority === "critical" ? "destructive" : "default"}
                        className={request.priority === "critical" ? "animate-pulse" : ""}
                      >
                        {request.priority.toUpperCase()}
                      </Badge>
                      <span className="font-bold">{request.id}</span>
                      <Badge
                        variant="outline"
                        className={
                          request.status === "approved"
                            ? "border-green-300 text-green-600"
                            : "border-yellow-300 text-yellow-600"
                        }
                      >
                        {request.status}
                      </Badge>
                    </div>
                    <div className="text-right text-sm">
                      <p className="font-medium text-red-600">ETA: {request.eta}</p>
                      <p className="text-muted-foreground">Requested: {request.requestTime}</p>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4 mb-4">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <Ambulance className="w-4 h-4 text-blue-500" />
                        <span className="font-medium">{request.ambulanceId}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-green-500" />
                        <span className="text-sm">
                          <strong>From:</strong> {request.hospital}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-red-500" />
                        <span className="text-sm">
                          <strong>To:</strong> {request.destination}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Phone className="w-4 h-4 text-blue-500" />
                        <span className="text-sm">{request.contactNumber}</span>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div>
                        <p className="text-sm text-muted-foreground">Patient Condition</p>
                        <p className="font-medium">{request.patientCondition}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Current Location</p>
                        <p className="font-medium">{request.currentLocation}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Route</p>
                        <p className="text-sm">{request.route}</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    {request.status === "pending" && (
                      <Button
                        size="sm"
                        onClick={() => handleApproveRequest(request.id)}
                        className="bg-green-600 hover:bg-green-700"
                      >
                        <CheckCircle className="w-4 h-4 mr-2" />
                        Approve Green Corridor
                      </Button>
                    )}
                    {request.status === "approved" && (
                      <Button
                        size="sm"
                        onClick={() => handleCompleteRequest(request.id)}
                        variant="outline"
                        className="bg-transparent"
                      >
                        Mark as Completed
                      </Button>
                    )}
                    <Button size="sm" variant="outline" className="bg-transparent">
                      Track Live
                    </Button>
                    <Button size="sm" variant="outline" className="bg-transparent">
                      Contact Hospital
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Completed Requests */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-green-600" />
              Completed Requests
            </CardTitle>
            <CardDescription>Recently completed ambulance requests</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {completedRequests.map((request) => (
                <div
                  key={request.id}
                  className="flex items-center justify-between p-3 bg-green-50 rounded-lg border border-green-200"
                >
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    <div>
                      <p className="font-medium">
                        {request.id} - {request.ambulanceId}
                      </p>
                      <p className="text-sm text-green-700">
                        {request.hospital} → {request.destination}
                      </p>
                    </div>
                  </div>
                  <div className="text-right text-sm">
                    <p className="font-medium">Duration: {request.duration}</p>
                    <p className="text-muted-foreground">Completed: {request.completedTime}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Emergency Protocols */}
        <Card>
          <CardHeader>
            <CardTitle>Emergency Response Protocols</CardTitle>
            <CardDescription>Quick reference for ambulance request handling</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-medium mb-3">Priority Levels</h4>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-red-500 rounded-full" />
                    <span className="text-sm">Critical - Immediate response (&lt;2 mins)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-orange-500 rounded-full" />
                    <span className="text-sm">High - Quick response (&lt;5 mins)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-yellow-500 rounded-full" />
                    <span className="text-sm">Medium - Standard response (&lt;10 mins)</span>
                  </div>
                </div>
              </div>
              <div>
                <h4 className="font-medium mb-3">Action Steps</h4>
                <ol className="text-sm space-y-1 list-decimal list-inside">
                  <li>Verify ambulance credentials</li>
                  <li>Assess priority level</li>
                  <li>Clear traffic signals on route</li>
                  <li>Coordinate with traffic units</li>
                  <li>Monitor progress until destination</li>
                </ol>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
