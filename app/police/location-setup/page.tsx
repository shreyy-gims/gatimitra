"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Shield, MapPin } from "lucide-react"

export default function PoliceLocationSetup() {
  const [location, setLocation] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // Simulate location setup
    setTimeout(() => {
      window.location.href = "/police/dashboard"
      setIsLoading(false)
    }, 1000)
  }

  const handleUseCurrentLocation = () => {
    setIsLoading(true)
    // Simulate getting current location
    setTimeout(() => {
      setLocation("MG Road Police Station, Bangalore")
      setIsLoading(false)
    }, 1000)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="mx-auto w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
            <Shield className="w-8 h-8 text-blue-600" />
          </div>
          <CardTitle className="text-2xl text-blue-800">Location Setup</CardTitle>
          <CardDescription className="text-blue-600">Please set your current patrol location</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="location">Current Location *</Label>
              <Input
                id="location"
                type="text"
                placeholder="Enter your patrol area/station"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                required
              />
            </div>

            <Button
              type="button"
              variant="outline"
              onClick={handleUseCurrentLocation}
              disabled={isLoading}
              className="w-full bg-transparent"
            >
              <MapPin className="w-4 h-4 mr-2" />
              {isLoading ? "Getting Location..." : "Use Current Location"}
            </Button>

            <Button type="submit" disabled={isLoading || !location} className="w-full bg-blue-600 hover:bg-blue-700">
              {isLoading ? "Setting up..." : "Continue to Dashboard"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
