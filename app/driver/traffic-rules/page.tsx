"use client"

import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { BookOpen, Car, User, AlertTriangle, CreditCard, Ambulance, Shield, Clock, IndianRupee } from "lucide-react"

export default function TrafficRulesPage() {
  const userInfo = {
    name: "John Doe",
    id: "DRV001",
    role: "Common Driver",
  }

  const navigation = [
    { label: "Dashboard", href: "/driver/dashboard", icon: <Car className="w-4 h-4" /> },
    { label: "Report Rash Driving", href: "/driver/report", icon: <AlertTriangle className="w-4 h-4" /> },
    { label: "FASTag Balance", href: "/driver/fastag", icon: <CreditCard className="w-4 h-4" /> },
    { label: "Ambulance Alerts", href: "/driver/ambulance-alerts", icon: <Ambulance className="w-4 h-4" /> },
    { label: "Traffic Rules", href: "/driver/traffic-rules", icon: <BookOpen className="w-4 h-4" />, active: true },
    { label: "Account", href: "/driver/account", icon: <User className="w-4 h-4" /> },
  ]

  const trafficRules = [
    {
      category: "Speed Limits",
      icon: <Clock className="w-5 h-5" />,
      rules: [
        { rule: "City roads: 50 km/h maximum", fine: "₹1,000" },
        { rule: "Highways: 80-100 km/h (as per signage)", fine: "₹2,000" },
        { rule: "School zones: 25 km/h maximum", fine: "₹1,500" },
        { rule: "Residential areas: 40 km/h maximum", fine: "₹1,000" },
      ],
    },
    {
      category: "Traffic Signals",
      icon: <Shield className="w-5 h-5" />,
      rules: [
        { rule: "Stop at red signal completely", fine: "₹1,000" },
        { rule: "No right turn on red (unless signage permits)", fine: "₹500" },
        { rule: "Wait behind stop line", fine: "₹500" },
        { rule: "Follow green arrow directions", fine: "₹1,000" },
      ],
    },
    {
      category: "Lane Discipline",
      icon: <Car className="w-5 h-5" />,
      rules: [
        { rule: "Stay in designated lanes", fine: "₹500" },
        { rule: "Use indicators before changing lanes", fine: "₹300" },
        { rule: "No overtaking from left on highways", fine: "₹1,000" },
        { rule: "Maintain safe following distance", fine: "₹1,000" },
      ],
    },
    {
      category: "Safety Requirements",
      icon: <Shield className="w-5 h-5" />,
      rules: [
        { rule: "Wear seat belt (driver and passengers)", fine: "₹1,000" },
        { rule: "No mobile phone while driving", fine: "₹5,000" },
        { rule: "Valid driving license required", fine: "₹5,000" },
        { rule: "Vehicle insurance mandatory", fine: "₹2,000" },
      ],
    },
    {
      category: "Parking Rules",
      icon: <Car className="w-5 h-5" />,
      rules: [
        { rule: "No parking in no-parking zones", fine: "₹500" },
        { rule: "No parking on footpaths", fine: "₹500" },
        { rule: "No parking near traffic signals", fine: "₹500" },
        { rule: "No parking in fire lanes", fine: "₹1,000" },
      ],
    },
    {
      category: "Emergency Vehicles",
      icon: <Ambulance className="w-5 h-5" />,
      rules: [
        { rule: "Give way to ambulances immediately", fine: "₹10,000" },
        { rule: "Move aside for fire trucks", fine: "₹10,000" },
        { rule: "Allow police vehicles to pass", fine: "₹5,000" },
        { rule: "Do not follow emergency vehicles closely", fine: "₹2,000" },
      ],
    },
  ]

  const importantReminders = [
    "Always carry valid driving license and vehicle documents",
    "Maintain vehicle in roadworthy condition",
    "Follow traffic police instructions at all times",
    "Report accidents to nearest police station within 24 hours",
    "Respect pedestrian crossings and zebra crossings",
    "Use headlights during low visibility conditions",
  ]

  return (
    <DashboardLayout title="Traffic Rules" userInfo={userInfo} navigation={navigation}>
      <div className="space-y-6">
        {/* Header */}
        <Card className="bg-gradient-to-r from-blue-500 to-blue-600 text-white">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <BookOpen className="w-12 h-12 text-blue-200" />
              <div>
                <h2 className="text-2xl font-bold mb-2">Traffic Rules & Regulations</h2>
                <p className="text-blue-100">Stay informed about traffic laws to ensure safe driving</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Traffic Rules by Category */}
        <div className="grid gap-6">
          {trafficRules.map((category, index) => (
            <Card key={index}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  {category.icon}
                  {category.category}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {category.rules.map((item, ruleIndex) => (
                    <div key={ruleIndex} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                      <div className="flex-1">
                        <p className="font-medium">{item.rule}</p>
                      </div>
                      <Badge variant="outline" className="ml-4 flex items-center gap-1">
                        <IndianRupee className="w-3 h-3" />
                        {item.fine.replace("₹", "")}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Important Reminders */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-orange-500" />
              Important Reminders
            </CardTitle>
            <CardDescription>Key points every driver should remember</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-3">
              {importantReminders.map((reminder, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 p-3 bg-orange-50 rounded-lg border border-orange-200"
                >
                  <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 flex-shrink-0" />
                  <p className="text-sm text-orange-800">{reminder}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Emergency Contacts */}
        <Card>
          <CardHeader>
            <CardTitle>Emergency Contacts</CardTitle>
            <CardDescription>Important numbers to keep handy</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="text-center p-4 bg-red-50 rounded-lg border border-red-200">
                <p className="font-bold text-red-600 text-xl">100</p>
                <p className="text-sm text-red-800">Police</p>
              </div>
              <div className="text-center p-4 bg-red-50 rounded-lg border border-red-200">
                <p className="font-bold text-red-600 text-xl">108</p>
                <p className="text-sm text-red-800">Ambulance</p>
              </div>
              <div className="text-center p-4 bg-red-50 rounded-lg border border-red-200">
                <p className="font-bold text-red-600 text-xl">101</p>
                <p className="text-sm text-red-800">Fire Brigade</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
