"use client"

import type React from "react"

import { useState } from "react"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { CreditCard, Car, User, BookOpen, AlertTriangle, Ambulance, Plus, History, IndianRupee } from "lucide-react"

export default function FASTagPage() {
  const [rechargeAmount, setRechargeAmount] = useState("")
  const [paymentMethod, setPaymentMethod] = useState("")
  const [isProcessing, setIsProcessing] = useState(false)

  const userInfo = {
    name: "Shreyansh Arpit Ward",
    id: "DRV001",
    role: "Common Driver",
  }

  const navigation = [
    { label: "Dashboard", href: "/driver/dashboard", icon: <Car className="w-4 h-4" /> },
    { label: "Report Rash Driving", href: "/driver/report", icon: <AlertTriangle className="w-4 h-4" /> },
    { label: "FASTag Balance", href: "/driver/fastag", icon: <CreditCard className="w-4 h-4" />, active: true },
    { label: "Ambulance Alerts", href: "/driver/ambulance-alerts", icon: <Ambulance className="w-4 h-4" /> },
    { label: "Traffic Rules", href: "/driver/traffic-rules", icon: <BookOpen className="w-4 h-4" /> },
    { label: "Account", href: "/driver/account", icon: <User className="w-4 h-4" /> },
  ]

  const transactionHistory = [
    { id: 1, type: "Recharge", amount: 500, date: "2024-01-15", status: "Success", method: "UPI" },
    { id: 2, type: "Toll", amount: -45, date: "2024-01-14", status: "Success", location: "Kumahri Toll" },
    { id: 3, type: "Toll", amount: -30, date: "2024-01-14", status: "Success", location: "Rajnandgaon Toll" },
    { id: 4, type: "Recharge", amount: 1000, date: "2024-01-10", status: "Success", method: "Credit Card" },
    { id: 5, type: "Toll", amount: -25, date: "2024-01-09", status: "Success", location: "Outer Ring Road Toll" },
  ]

  const quickAmounts = [100, 200, 500, 1000, 2000]

  const handleRecharge = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsProcessing(true)

    // Simulate payment processing
    setTimeout(() => {
      alert(`Successfully recharged ₹${rechargeAmount} to your FASTag!`)
      setRechargeAmount("")
      setPaymentMethod("")
      setIsProcessing(false)
    }, 2000)
  }

  return (
    <DashboardLayout title="FASTag Balance" userInfo={userInfo} navigation={navigation}>
      <div className="space-y-6">
        {/* Current Balance */}
        <Card className="bg-gradient-to-r from-emerald-500 to-emerald-600 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-emerald-100 mb-2">Current FASTag Balance</p>
                <p className="text-4xl font-bold">₹1,250</p>
                <p className="text-emerald-100 mt-2">Tag ID: KA01AB1234567890</p>
              </div>
              <CreditCard className="w-16 h-16 text-emerald-200" />
            </div>
          </CardContent>
        </Card>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Recharge Section */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Plus className="w-5 h-5" />
                Recharge FASTag
              </CardTitle>
              <CardDescription>Add money to your FASTag account</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleRecharge} className="space-y-4">
                <div className="space-y-2">
                  <Label>Quick Amount Selection</Label>
                  <div className="grid grid-cols-3 gap-2">
                    {quickAmounts.map((amount) => (
                      <Button
                        key={amount}
                        type="button"
                        variant={rechargeAmount === amount.toString() ? "default" : "outline"}
                        onClick={() => setRechargeAmount(amount.toString())}
                        className="text-sm"
                      >
                        ₹{amount}
                      </Button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="amount">Custom Amount</Label>
                  <div className="relative">
                    <IndianRupee className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                    <Input
                      id="amount"
                      type="number"
                      placeholder="Enter amount"
                      value={rechargeAmount}
                      onChange={(e) => setRechargeAmount(e.target.value)}
                      className="pl-10"
                      min="50"
                      max="10000"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Payment Method</Label>
                  <Select value={paymentMethod} onValueChange={setPaymentMethod}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select payment method" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="upi">UPI</SelectItem>
                      <SelectItem value="credit-card">Credit Card</SelectItem>
                      <SelectItem value="debit-card">Debit Card</SelectItem>
                      <SelectItem value="net-banking">Net Banking</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Button
                  type="submit"
                  disabled={isProcessing || !rechargeAmount || !paymentMethod}
                  className="w-full bg-emerald-600 hover:bg-emerald-700"
                >
                  {isProcessing ? "Processing Payment..." : `Recharge ₹${rechargeAmount || "0"}`}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Transaction History */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <History className="w-5 h-5" />
                Transaction History
              </CardTitle>
              <CardDescription>Recent FASTag transactions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {transactionHistory.map((transaction) => (
                  <div key={transaction.id} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <Badge variant={transaction.type === "Recharge" ? "default" : "secondary"}>
                          {transaction.type}
                        </Badge>
                        <Badge variant="outline" className="text-xs">
                          {transaction.status}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {transaction.location || transaction.method} • {transaction.date}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className={`font-medium ${transaction.amount > 0 ? "text-green-600" : "text-red-600"}`}>
                        {transaction.amount > 0 ? "+" : ""}₹{Math.abs(transaction.amount)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* FASTag Info */}
        <Card>
          <CardHeader>
            <CardTitle>FASTag Information</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Tag Status:</span>
                  <Badge className="bg-green-600">Active</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Vehicle Class:</span>
                  <span>Car/Jeep/Van</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Bank:</span>
                  <span>HDFC Bank</span>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Issue Date:</span>
                  <span>15-Jan-2023</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Validity:</span>
                  <span>15-Jan-2028</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Auto Recharge:</span>
                  <Badge variant="outline">Disabled</Badge>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
