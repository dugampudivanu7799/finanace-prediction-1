"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CreditCard, Plus, Wallet, Building, Shield } from "lucide-react"

const paymentMethods = [
  {
    id: 1,
    type: "Credit Card",
    last4: "4242",
    brand: "Visa",
    expiryMonth: 12,
    expiryYear: 2025,
    isDefault: true,
  },
  {
    id: 2,
    type: "Credit Card",
    last4: "5555",
    brand: "Mastercard",
    expiryMonth: 8,
    expiryYear: 2026,
    isDefault: false,
  },
  {
    id: 3,
    type: "Bank Account",
    last4: "1234",
    brand: "Chase Bank",
    isDefault: false,
  },
]

const recentPayments = [
  {
    id: "PAY-001",
    description: "Monthly Subscription",
    amount: 29.99,
    date: "2024-01-15",
    status: "completed",
    method: "Visa ****4242",
  },
  {
    id: "PAY-002",
    description: "Domain Renewal",
    amount: 12.99,
    date: "2024-01-14",
    status: "completed",
    method: "Mastercard ****5555",
  },
  {
    id: "PAY-003",
    description: "Cloud Storage",
    amount: 9.99,
    date: "2024-01-13",
    status: "pending",
    method: "Visa ****4242",
  },
]

export default function PaymentsContent() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Payments</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">Manage your payment methods and transactions</p>
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Add Payment Method
        </Button>
      </div>

      {/* Payment Methods */}
      <Card>
        <CardHeader>
          <CardTitle>Payment Methods</CardTitle>
          <CardDescription>Manage your saved payment methods</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {paymentMethods.map((method) => (
              <div
                key={method.id}
                className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-2">
                    {method.type === "Credit Card" ? (
                      <CreditCard className="h-5 w-5 text-gray-600 dark:text-gray-300" />
                    ) : (
                      <Building className="h-5 w-5 text-gray-600 dark:text-gray-300" />
                    )}
                    <span className="font-medium text-gray-900 dark:text-white">{method.brand}</span>
                  </div>
                  {method.isDefault && <Badge variant="secondary">Default</Badge>}
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {method.type === "Credit Card" ? `•••• •••• •••• ${method.last4}` : `•••• ${method.last4}`}
                </p>
                {method.expiryMonth && method.expiryYear && (
                  <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                    Expires {method.expiryMonth.toString().padStart(2, "0")}/{method.expiryYear}
                  </p>
                )}
                <div className="flex space-x-2 mt-3">
                  <Button variant="outline" size="sm">
                    Edit
                  </Button>
                  {!method.isDefault && (
                    <Button variant="outline" size="sm">
                      Set Default
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recent Payments */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Payments</CardTitle>
          <CardDescription>Your latest payment transactions</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentPayments.map((payment) => (
              <div
                key={payment.id}
                className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg"
              >
                <div className="flex items-center space-x-4">
                  <div className="p-2 bg-gray-100 dark:bg-gray-800 rounded-lg">
                    <Wallet className="h-5 w-5 text-gray-600 dark:text-gray-300" />
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900 dark:text-white">{payment.description}</h3>
                    <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
                      <span>{payment.method}</span>
                      <span>•</span>
                      <span>{payment.date}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <Badge
                    className={
                      payment.status === "completed"
                        ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400"
                        : "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400"
                    }
                  >
                    {payment.status}
                  </Badge>
                  <div className="text-right">
                    <p className="font-semibold text-gray-900 dark:text-white">${payment.amount}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Security Section */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Shield className="h-5 w-5" />
            <span>Security & Billing</span>
          </CardTitle>
          <CardDescription>Manage your payment security settings</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
              <div>
                <h3 className="font-medium text-gray-900 dark:text-white">Two-Factor Authentication</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Add an extra layer of security to your payments
                </p>
              </div>
              <Button variant="outline">Enable</Button>
            </div>

            <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
              <div>
                <h3 className="font-medium text-gray-900 dark:text-white">Billing Notifications</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Get notified about upcoming payments and receipts
                </p>
              </div>
              <Button variant="outline">Configure</Button>
            </div>

            <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
              <div>
                <h3 className="font-medium text-gray-900 dark:text-white">Payment History</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">Download detailed payment reports</p>
              </div>
              <Button variant="outline">Download</Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
