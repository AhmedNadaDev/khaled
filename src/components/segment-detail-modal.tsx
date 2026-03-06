"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, ShoppingCart, Clock, TrendingUp, MapPin, Star } from "lucide-react"

interface SegmentDetailModalProps {
  isOpen: boolean
  onClose: () => void
  segmentName: string
  customers: Array<{
    id: string
    name: string
    email: string
    age: number
    gender: string
    location: string
    totalSessions: number
    avgSessionDuration: number
    totalTryOns: number
    totalPurchases: number
    conversionRate: number
    segment: string
    lastActive: string
    createdAt: string
  }>
}

export function SegmentDetailModal({ isOpen, onClose, segmentName, customers }: SegmentDetailModalProps) {
  if (!customers || customers.length === 0) return null

  const formatDuration = (seconds: number) => {
    const minutes = Math.floor(seconds / 60)
    const remainingSeconds = seconds % 60
    return `${minutes}m ${remainingSeconds}s`
  }

  // Calculate segment statistics
  const totalCustomers = customers.length
  const avgAge = customers.reduce((sum, c) => sum + c.age, 0) / totalCustomers
  const avgSessions = customers.reduce((sum, c) => sum + c.totalSessions, 0) / totalCustomers
  const avgTryOns = customers.reduce((sum, c) => sum + c.totalTryOns, 0) / totalCustomers
  const avgPurchases = customers.reduce((sum, c) => sum + c.totalPurchases, 0) / totalCustomers
  const avgConversionRate = customers.reduce((sum, c) => sum + c.conversionRate, 0) / totalCustomers
  const avgSessionDuration = customers.reduce((sum, c) => sum + c.avgSessionDuration, 0) / totalCustomers

  // Gender distribution for this segment
  const genderDistribution = customers.reduce((acc, customer) => {
    acc[customer.gender] = (acc[customer.gender] || 0) + 1
    return acc
  }, {} as Record<string, number>)

  // Location distribution for this segment
  const locationDistribution = customers.reduce((acc, customer) => {
    const city = customer.location.split(',')[0].trim()
    acc[city] = (acc[city] || 0) + 1
    return acc
  }, {} as Record<string, number>)

  // Age distribution for this segment
  const ageRanges = {
    '18-25': 0,
    '26-35': 0,
    '36-45': 0,
    '46+': 0
  }

  customers.forEach(customer => {
    if (customer.age >= 18 && customer.age <= 25) ageRanges['18-25']++
    else if (customer.age >= 26 && customer.age <= 35) ageRanges['26-35']++
    else if (customer.age >= 36 && customer.age <= 45) ageRanges['36-45']++
    else ageRanges['46+']++
  })

  // Get segment description
  const getSegmentDescription = (segment: string) => {
    return `Customer segment: ${segment}`
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold flex items-center gap-2">
            <Users className="h-6 w-6" />
            {segmentName} - Segment Details
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Segment Overview */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Star className="h-5 w-5" />
                Segment Overview
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                {getSegmentDescription(segmentName)}
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                  <h4 className="font-semibold text-blue-800 dark:text-blue-200">Total Customers</h4>
                  <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">{totalCustomers}</p>
                </div>
                <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                  <h4 className="font-semibold text-green-800 dark:text-green-200">Avg Age</h4>
                  <p className="text-2xl font-bold text-green-600 dark:text-green-400">{avgAge.toFixed(1)}</p>
                </div>
                <div className="text-center p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                  <h4 className="font-semibold text-yellow-800 dark:text-yellow-200">Avg Sessions</h4>
                  <p className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">{avgSessions.toFixed(1)}</p>
                </div>
                <div className="text-center p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                  <h4 className="font-semibold text-purple-800 dark:text-purple-200">Avg Try-Ons</h4>
                  <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">{avgTryOns.toFixed(1)}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Performance Metrics */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                Performance Metrics
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <h4 className="font-semibold text-gray-800 dark:text-gray-200">Avg Purchases</h4>
                  <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">{avgPurchases.toFixed(1)}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">per customer</p>
                </div>
                <div className="text-center p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <h4 className="font-semibold text-gray-800 dark:text-gray-200">Avg Conversion Rate</h4>
                  <p className="text-2xl font-bold text-green-600 dark:text-green-400">{avgConversionRate.toFixed(1)}%</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">purchase rate</p>
                </div>
                <div className="text-center p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <h4 className="font-semibold text-gray-800 dark:text-gray-200">Avg Session Duration</h4>
                  <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                    {formatDuration(avgSessionDuration)}
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">per session</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Demographics */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Demographics
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <h4 className="font-semibold mb-3">Gender Distribution</h4>
                  <div className="space-y-2">
                    {Object.entries(genderDistribution).map(([gender, count]) => (
                      <div key={gender} className="flex justify-between items-center">
                        <span className="capitalize">{gender}</span>
                        <Badge variant="secondary">
                          {count} ({((count / totalCustomers) * 100).toFixed(1)}%)
                        </Badge>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold mb-3">Age Distribution</h4>
                  <div className="space-y-2">
                    {Object.entries(ageRanges).map(([range, count]) => (
                      <div key={range} className="flex justify-between items-center">
                        <span>{range}</span>
                        <Badge variant="secondary">
                          {count} ({((count / totalCustomers) * 100).toFixed(1)}%)
                        </Badge>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold mb-3">Top Locations</h4>
                  <div className="space-y-2">
                    {Object.entries(locationDistribution)
                      .sort(([,a], [,b]) => b - a)
                      .slice(0, 5)
                      .map(([city, count]) => (
                        <div key={city} className="flex justify-between items-center">
                          <span className="text-sm">{city}</span>
                          <Badge variant="secondary">
                            {count} ({((count / totalCustomers) * 100).toFixed(1)}%)
                          </Badge>
                        </div>
                      ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Customer List */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Customers in this Segment ({customers.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 max-h-60 overflow-y-auto">
                {customers.map((customer) => (
                  <div key={customer.id} className="p-3 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-semibold">{customer.name}</h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{customer.email}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge variant="outline" className="text-xs">
                            {customer.age} years, {customer.gender}
                          </Badge>
                          <Badge variant="outline" className="text-xs">
                            <MapPin className="h-3 w-3 mr-1" />
                            {customer.location}
                          </Badge>
                        </div>
                      </div>
                      <div className="text-end">
                        <div className="text-xs text-gray-600 dark:text-gray-400 space-y-1">
                          <div>Sessions: {customer.totalSessions}</div>
                          <div>Try-ons: {customer.totalTryOns}</div>
                          <div>Purchases: {customer.totalPurchases}</div>
                          <div>Conversion: {customer.conversionRate.toFixed(1)}%</div>
                          <div>Duration: {formatDuration(customer.avgSessionDuration)}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </DialogContent>
    </Dialog>
  )
}
