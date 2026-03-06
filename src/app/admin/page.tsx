'use client'

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Users, Building2, Activity, DollarSign, Zap, Settings, AlertTriangle } from "lucide-react"
import { StatCard } from "@/components/stat-card"
import { FeatureUsageSync } from "@/components/FeatureUsageSync"
import { BrandDetailsModal } from "@/components/BrandDetailsModal"
import { api } from "@/trpc/react"
import { useState } from "react"
import Link from "next/link"

export default function AdminDashboard() {
  const { data: dashboardStats, isLoading: statsLoading } = api.admin.getDashboardStats.useQuery();
  const { data: activeBrands, isLoading: brandsLoading } = api.admin.getActiveBrands.useQuery();
  const { data: systemAlerts, isLoading: alertsLoading } = api.admin.getSystemAlerts.useQuery();

  // State untuk modal
  const [selectedBrand, setSelectedBrand] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Fallback data jika masih loading atau error
  const stats = dashboardStats || {
    totalBrands: { value: 0, trend: { value: 0, isPositive: true } },
    activeUsers: { value: 0, trend: { value: 0, isPositive: true } },
    monthlyRevenue: { value: 0, trend: { value: 0, isPositive: true } },
    apiCallsToday: { value: 0, trend: { value: 0, isPositive: true } }
  };

  const brands = activeBrands || [];
  const alerts = systemAlerts || [];

  // Fungsi untuk membuka modal
  const openBrandModal = (brand: any) => {
    setSelectedBrand(brand);
    setIsModalOpen(true);
  };

  // Fungsi untuk menutup modal
  const closeBrandModal = () => {
    setIsModalOpen(false);
    setSelectedBrand(null);
  };

  return (
    <div className="space-y-6">
      {/* Welcome Section - Changed to blue gradient */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-xl p-6 text-white">
        <h1 className="text-3xl font-bold mb-2">Novagates Admin Dashboard</h1>
        <p className="text-blue-100">Monitor platform performance and manage brand subscriptions</p>
      </div>

      {/* Platform Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statsLoading ? (
          // Loading skeleton untuk 4 card
          <>
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="bg-white border border-gray-200 rounded-lg p-6 shadow-md">
                <div className="animate-pulse">
                  <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                  <div className="h-8 bg-gray-200 rounded w-1/2 mb-2"></div>
                  <div className="h-3 bg-gray-200 rounded w-1/3"></div>
                </div>
              </div>
            ))}
          </>
        ) : (
          <>
        <StatCard
          title="Total Brands"
              value={stats.totalBrands.value.toString()}
          icon={Building2}
          color="blue"
        />
        <StatCard
              title="External Users"
              value={stats.activeUsers.value.toLocaleString()}
          icon={Users}
          color="green"
        />
        <StatCard
          title="Monthly Revenue"
              value={`$${stats.monthlyRevenue.value.toLocaleString()}`}
          icon={DollarSign}
          color="blue"
        />
        <StatCard
          title="API Calls Today"
              value={stats.apiCallsToday.value.toLocaleString()}
          icon={Activity}
          color="orange"
        />
          </>
        )}
      </div>

      {/* System Maintenance Section */}
      <FeatureUsageSync />

      {/* Multi-Role Access & Team Management */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="bg-white border border-gray-200 shadow-md">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-gray-800">
              <Users className="h-5 w-5" />
              Team Access Management
            </CardTitle>
          </CardHeader>
          <CardContent>
            {statsLoading ? (
              <div className="space-y-4">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="animate-pulse">
                      <div className="h-4 bg-gray-200 rounded w-24 mb-1"></div>
                      <div className="h-3 bg-gray-200 rounded w-32"></div>
                    </div>
                    <div className="animate-pulse">
                      <div className="h-6 bg-gray-200 rounded w-16"></div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                <div>
                  <p className="font-medium">Admin Users</p>
                    <p className="text-sm text-gray-600">Internal platform administrators</p>
                  </div>
                  <Badge variant="default" className="bg-blue-600">
                    {stats.roleStats?.adminUsers || 0} Internal
                  </Badge>
                </div>

              <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                <div>
                  <p className="font-medium">Brand Managers</p>
                    <p className="text-sm text-gray-600">External brand account owners</p>
                  </div>
                  <Badge variant="secondary" className="bg-green-600 text-white">
                    {stats.roleStats?.brandManagers || 0} External
                  </Badge>
                </div>

                <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
                  <div>
                    <p className="font-medium">Team Members</p>
                    <p className="text-sm text-gray-600">Additional team users per brand</p>
                  </div>
                  <Badge variant="outline" className="border-purple-300 text-purple-700">
                    {stats.roleStats?.totalTeamMembers || 0} Members
                  </Badge>
              </div>

              <div className="flex items-center justify-between p-3 bg-orange-50 rounded-lg">
                <div>
                    <p className="font-medium">Total External Users</p>
                    <p className="text-sm text-gray-600">Brand managers + team members</p>
                  </div>
                  <Badge variant="outline" className="border-orange-300 text-orange-700">
                    {stats.roleStats?.totalExternalUsers || 0} Total
                  </Badge>
                </div>

                <div className="flex items-center justify-between p-3 bg-indigo-50 rounded-lg">
                  <div>
                    <p className="font-medium">Active Subscriptions</p>
                    <p className="text-sm text-gray-600">Currently active plans</p>
                  </div>
                  <Badge variant="outline" className="border-indigo-300 text-indigo-700">
                    {stats.totalBrands?.value || 0} Active
                  </Badge>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="bg-white border border-gray-200 shadow-md">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-gray-800">
              <AlertTriangle className="h-5 w-5" />
              Security & Compliance
            </CardTitle>
          </CardHeader>
          <CardContent>
            {statsLoading ? (
            <div className="space-y-3">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="animate-pulse">
                      <div className="h-4 bg-gray-200 rounded w-24 mb-1"></div>
                      <div className="h-3 bg-gray-200 rounded w-32"></div>
                    </div>
                    <div className="animate-pulse">
                      <div className="h-6 bg-gray-200 rounded w-16"></div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg border border-green-200">
                  <div>
                    <span className="text-sm font-medium text-green-800">2FA Enabled</span>
                    <p className="text-xs text-green-600 mt-1">
                      {stats.securityStats?.twoFactorEnabled || 0} of {stats.securityStats?.totalNonAdminUsers || 0} users
                    </p>
                  </div>
                  <Badge className="bg-green-600">
                    {stats.securityStats?.twoFactorPercentage || 0}%
                  </Badge>
                </div>

              <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg border border-blue-200">
                  <div>
                    <span className="text-sm font-medium text-blue-800">Login Notifications</span>
                    <p className="text-xs text-blue-600 mt-1">
                      {stats.securityStats?.loginNotificationEnabled || 0} of {stats.securityStats?.totalNonAdminUsers || 0} users
                    </p>
                  </div>
                  <Badge className="bg-blue-600">
                    {stats.securityStats?.loginNotificationPercentage || 0}%
                  </Badge>
              </div>

              <div className="flex items-center justify-between p-3 bg-orange-50 rounded-lg border border-orange-200">
                  <div>
                    <span className="text-sm font-medium text-orange-800">Security Events (7 days)</span>
                    <p className="text-xs text-orange-600 mt-1">
                      Recent security activities
                    </p>
                  </div>
                  <Badge className="bg-orange-600">
                    {stats.securityStats?.recentSecurityEvents || 0}
                  </Badge>
                </div>

                <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg border border-purple-200">
                  <div>
                    <span className="text-sm font-medium text-purple-800">GDPR Compliance</span>
                    <p className="text-xs text-purple-600 mt-1">
                      Data protection status
                    </p>
                  </div>
                  <Badge className="bg-purple-600">
                    {stats.securityStats?.gdprCompliant ? "Active" : "Inactive"}
                  </Badge>
                </div>

                <div className="flex items-center justify-between p-3 bg-indigo-50 rounded-lg border border-indigo-200">
                  <div>
                    <span className="text-sm font-medium text-indigo-800">Data Retention</span>
                    <p className="text-xs text-indigo-600 mt-1">
                      Policy enforcement
                    </p>
                  </div>
                  <Badge className="bg-indigo-600">
                    {stats.securityStats?.dataRetention || "7 days"}
                  </Badge>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* System Health & Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card className="bg-white border border-gray-200 shadow-md">
            <CardHeader>
              <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2 text-gray-800">
                <Building2 className="h-5 w-5" />
                Active Brands Overview
              </CardTitle>
                {!brandsLoading && brands.length > 4 && (
                  <a
                    href="/admin/brands"
                    className="text-sm text-blue-600 hover:text-blue-800 font-medium hover:underline"
                  >
                    View All ({brands.length})
                  </a>
                )}
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {brandsLoading ? (
                  <div className="text-center py-8">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
                    <p className="text-gray-500 mt-2">Loading brands...</p>
                  </div>
                ) : brands.length > 0 ? (
                  <>
                    {/* Tampilkan hanya 4 brand pertama */}
                    {brands.slice(0, 4).map((brand, index) => (
                      <div key={brand.id || index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">
                        <span className="text-white font-bold text-sm">{brand.name.charAt(0)}</span>
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-800">{brand.name}</h4>
                        <div className="flex items-center gap-2 mt-1">
                              <Badge variant={brand.status === 'ACTIVE' ? 'default' : 'secondary'}>
                            {brand.plan}
                          </Badge>
                              <span className="text-sm text-gray-600">{brand.users} users</span>
                        </div>
                      </div>
                    </div>
                        <div className="flex items-center gap-3">
                    <div className="text-end">
                      <p className="font-bold text-green-600">${brand.revenue}/mo</p>
                            <Badge variant={brand.status === 'ACTIVE' ? 'default' : 'secondary'} className="text-xs">
                        {brand.status}
                      </Badge>
                    </div>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => openBrandModal(brand)}
                            className="text-xs"
                          >
                            View
                          </Button>
                        </div>
                      </div>
                    ))}

                    {/* Show message jika ada lebih dari 4 brand */}
                    {brands.length > 4 && (
                      <div className="text-center py-4">
                        <p className="text-sm text-gray-500">
                          Showing 4 of {brands.length} brands.
                          <a
                            href="/admin/brands"
                            className="text-blue-600 hover:text-blue-800 ml-1 hover:underline font-medium"
                          >
                            View all brands
                          </a>
                        </p>
                      </div>
                    )}
                  </>
                ) : (
                  <div className="text-center py-8">
                    <p className="text-gray-500">No active brands found</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="bg-white border border-gray-200 shadow-md">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-gray-800">
                <AlertTriangle className="h-5 w-5" />
                System Alerts
                {!alertsLoading && alerts.length > 0 && (
                  <Badge variant="outline" className="ml-2">
                    {alerts.length} alert{alerts.length > 1 ? 's' : ''}
                  </Badge>
                )}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {alertsLoading ? (
                  <div className="space-y-3">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="p-3 rounded-lg border bg-gray-50">
                        <div className="animate-pulse">
                          <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                          <div className="h-3 bg-gray-200 rounded w-1/4"></div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : alerts.length > 0 ? (
                  alerts.map((alert, index) => (
                    <div key={index} className={`p-4 rounded-lg border ${
                    alert.type === 'error' ? 'bg-red-50 border-red-200' :
                    alert.type === 'warning' ? 'bg-yellow-50 border-yellow-200' :
                    'bg-blue-50 border-blue-200'
                  }`}>
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                    <p className={`text-sm font-medium ${
                      alert.type === 'error' ? 'text-red-800' :
                      alert.type === 'warning' ? 'text-yellow-800' :
                      'text-blue-800'
                    }`}>
                      {alert.message}
                    </p>
                          <p className={`text-xs mt-2 ${
                      alert.type === 'error' ? 'text-red-600' :
                      alert.type === 'warning' ? 'text-yellow-600' :
                      'text-blue-600'
                    }`}>
                      {alert.time}
                    </p>
                  </div>
                        {alert.count > 0 && (
                          <Badge
                            variant={alert.type === 'error' ? 'destructive' :
                                   alert.type === 'warning' ? 'secondary' : 'default'}
                            className="ml-3"
                          >
                            {alert.count}
                          </Badge>
                        )}
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <AlertTriangle className="h-8 w-8 text-green-600" />
                    </div>
                    <p className="text-green-600 font-medium">All Systems Normal</p>
                    <p className="text-gray-500 text-sm mt-1">No alerts at this time</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-blue-600 text-white border-0 shadow-md">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="h-5 w-5" />
                Quick Actions
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Link href="/admin/brand-plans">
              <Button variant="secondary" className="w-full bg-white/20 hover:bg-white/30 text-white border-0">
                Manage Brand Plans
              </Button>
              </Link>
              <Link href="/admin/system-configuration">
              <Button variant="secondary" className="w-full bg-white/20 hover:bg-white/30 text-white border-0">
                System Configuration
              </Button>
              </Link>
              <Link href="/admin/audit-logs">
              <Button variant="secondary" className="w-full bg-white/20 hover:bg-white/30 text-white border-0">
                View Audit Logs
              </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Platform Analytics */}
      {/* <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartCard title="Platform Usage Analytics">
          <TechnologyUsageChart />
        </ChartCard>

        <ChartCard title="Revenue Trends">
          <ConversionChart />
        </ChartCard>
      </div> */}

      {/* Technology Performance */}
      <Card className="bg-white border border-gray-200 shadow-md">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-gray-800">
            <Zap className="h-5 w-5" />
            Technology Performance Metrics
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <h4 className="font-semibold text-green-800">Virtual Try-On</h4>
              <p className="text-2xl font-bold text-green-600 mt-2">98.2%</p>
              <p className="text-sm text-green-600">Uptime</p>
            </div>
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <h4 className="font-semibold text-blue-800">Skin Analysis</h4>
              <p className="text-2xl font-bold text-blue-600 mt-2">1.2s</p>
              <p className="text-sm text-blue-600">Avg Response</p>
            </div>
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <h4 className="font-semibold text-blue-800">Find The Look</h4>
              <p className="text-2xl font-bold text-blue-600 mt-2">87.4%</p>
              <p className="text-sm text-blue-600">Accuracy Rate</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Brand Details Modal */}
      {selectedBrand && (
        <BrandDetailsModal
          isOpen={isModalOpen}
          onClose={closeBrandModal}
          brand={selectedBrand}
        />
      )}
    </div>
  )
}
