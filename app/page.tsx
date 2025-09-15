"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Car, Shield, UserCheck } from "lucide-react"

type UserRole = "driver" | "police" | "head" | null

export default function LoginPage() {
  const [selectedRole, setSelectedRole] = useState<UserRole>(null)
  const [credentials, setCredentials] = useState({ id: "", password: "" })
  const [isLoading, setIsLoading] = useState(false)

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // Simulate authentication
    setTimeout(() => {
      if (selectedRole === "driver") {
        window.location.href = "/driver/onboarding"
      } else if (selectedRole === "police") {
        window.location.href = "/police/location-setup"
      } else if (selectedRole === "head") {
        window.location.href = "/head/dashboard"
      }
      setIsLoading(false)
    }, 1000)
  }

  const roleConfigs = {
    driver: {
      title: "Common Driver Login",
      description: "Access your driver dashboard",
      icon: Car,
      idLabel: "Driver ID",
      idPlaceholder: "Enter your Driver ID",
    },
    police: {
      title: "Traffic Police Login",
      description: "Access police control panel",
      icon: Shield,
      idLabel: "Police ID",
      idPlaceholder: "Enter your Police ID",
    },
    head: {
      title: "Traffic Head Login",
      description: "Access administrative dashboard",
      icon: UserCheck,
      idLabel: "Head ID",
      idPlaceholder: "Enter your Head ID",
    },
  }

  return (
    <div
      className="relative min-h-screen bg-cover bg-center flex items-center justify-center p-4"
      style={{ backgroundImage: "url('/bg1.png')" }} // <-- put your image in /public/bg.jpg
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-emerald-950/40" />

      <div className="relative z-10 w-full max-w-4xl">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">Gatimitra</h1>
          <p className="text-emerald-100 text-lg">Traffic Management System</p>
        </div>

        {!selectedRole ? (
          <div className="grid md:grid-cols-3 gap-6">
            {Object.entries(roleConfigs).map(([role, config]) => {
              const IconComponent = config.icon
              return (
                <Card
                  key={role}
                  className="cursor-pointer hover:shadow-lg transition-all duration-200 hover:scale-105 border-2 hover:border-emerald-300 bg-white/90 backdrop-blur"
                  onClick={() => setSelectedRole(role as UserRole)}
                >
                  <CardHeader className="text-center pb-4">
                    <div className="mx-auto w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mb-4">
                      <IconComponent className="w-8 h-8 text-emerald-600" />
                    </div>
                    <CardTitle className="text-xl text-emerald-800">{config.title}</CardTitle>
                    <CardDescription className="text-emerald-600">{config.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="text-center">
                    <Button className="w-full bg-emerald-600 hover:bg-emerald-700">
                      Login as {role === "driver" ? "Driver" : role === "police" ? "Police" : "Head"}
                    </Button>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        ) : (
          <Card className="max-w-md mx-auto bg-white/90 backdrop-blur">
            <CardHeader className="text-center">
              <div className="mx-auto w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mb-4">
                {(() => {
                  const IconComponent = roleConfigs[selectedRole].icon
                  return <IconComponent className="w-8 h-8 text-emerald-600" />
                })()}
              </div>
              <CardTitle className="text-xl text-emerald-800">{roleConfigs[selectedRole].title}</CardTitle>
              <CardDescription className="text-emerald-600">{roleConfigs[selectedRole].description}</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleLogin} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="id">{roleConfigs[selectedRole].idLabel}</Label>
                  <Input
                    id="id"
                    type="text"
                    placeholder={roleConfigs[selectedRole].idPlaceholder}
                    value={credentials.id}
                    onChange={(e) =>
                      setCredentials((prev) => ({ ...prev, id: e.target.value }))
                    }
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <Input
                    id="password"
                    type="password"
                    placeholder="Enter your password"
                    value={credentials.password}
                    onChange={(e) =>
                      setCredentials((prev) => ({ ...prev, password: e.target.value }))
                    }
                    required
                  />
                </div>
                <div className="flex gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setSelectedRole(null)}
                    className="flex-1"
                  >
                    Back
                  </Button>
                  <Button
                    type="submit"
                    disabled={isLoading}
                    className="flex-1 bg-emerald-600 hover:bg-emerald-700"
                  >
                    {isLoading ? "Logging in..." : "Login"}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
