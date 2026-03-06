"use client"

import { useState, useRef } from "react"
import { Package, TrendingUp, Star, ShoppingCart } from "lucide-react"
import { StatCard } from "@/components/stat-card"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { api } from "@/trpc/react"
import { ProductsSkeleton } from "@/components/products-skeleton"
import { ProductsFilter } from "@/components/products-filter"
import { ProductsPagination } from "@/components/products-pagination"
import { useActiveTeam } from "@/hooks/use-active-team"
import { useTeamDataRefresh } from "@/hooks/use-team-data-refresh"
import { useSession } from "next-auth/react"

// Komponen untuk bagian yang tidak perlu terload ulang
function ProductsHeader({ activeTeam }: { activeTeam: any }) {
  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-200">Product Performance</h1>
      <p className="text-gray-600 dark:text-gray-400 mt-2">
        Monitor your product catalog and AI technology impact on sales
        {activeTeam?.id && (
          <span className="ml-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
            Team: {activeTeam.name}
          </span>
        )}
      </p>
    </div>
  )
}

// Komponen untuk statistik global yang tidak terpengaruh pagination/filter
function GlobalStats({ activeTeam, hasActiveSubscription }: { activeTeam: any, hasActiveSubscription: boolean }) {
  const { data: stats, isLoading: statsLoading, error: statsError } = api.products.getProductStats.useQuery(undefined, {
    enabled: hasActiveSubscription && !activeTeam?.id,
    staleTime: 5 * 60 * 1000, // 5 minutes
    cacheTime: 10 * 60 * 1000, // 10 minutes
    refetchOnWindowFocus: false,
    refetchOnMount: false,
  })

  const { data: teamStats, isLoading: teamStatsLoading, error: teamStatsError } = api.products.getTeamProductStats.useQuery(
    { teamId: activeTeam?.id || "" },
    {
      enabled: hasActiveSubscription && !!activeTeam?.id,
      retry: false,
      staleTime: 5 * 60 * 1000,
      cacheTime: 10 * 60 * 1000,
      refetchOnWindowFocus: false,
      refetchOnMount: false,
      onError: (error) => {
        // Handle team product stats error silently
      }
    }
  )

  // Use team data if available, otherwise fallback to user data
  const finalStats = activeTeam?.id ? teamStats : stats;
  const finalStatsLoading = activeTeam?.id ? teamStatsLoading : statsLoading;

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount)
  }

  if (finalStatsLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="h-24 bg-gray-200 dark:bg-gray-700 rounded-lg animate-pulse" />
        ))}
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <StatCard
        title="Total Products"
        value={finalStats?.totalProducts?.toString() || "0"}
        icon={Package}
        color="blue"
      />
      <StatCard
        title="Best Sellers"
        value={finalStats?.bestSellers?.toString() || "0"}
        icon={TrendingUp}
        color="green"
      />
      <StatCard
        title="Avg Rating"
        value={finalStats?.avgRating?.toString() || "0.0"}
        icon={Star}
        color="yellow"
      />
      <StatCard
        title="Total Sales"
        value={formatCurrency(finalStats?.totalSales || 0)}
        icon={ShoppingCart}
        color="purple"
      />
    </div>
  )
}

// Komponen untuk bagian bawah yang tidak terpengaruh pagination/filter
function BottomSections({ activeTeam, hasActiveSubscription }: { activeTeam: any, hasActiveSubscription: boolean }) {
  const { data: stats } = api.products.getProductStats.useQuery(undefined, {
    enabled: hasActiveSubscription && !activeTeam?.id,
    staleTime: 5 * 60 * 1000,
    cacheTime: 10 * 60 * 1000,
    refetchOnWindowFocus: false,
    refetchOnMount: false,
  })

  const { data: teamStats, error: teamStatsError } = api.products.getTeamProductStats.useQuery(
    { teamId: activeTeam?.id || "" },
    {
      enabled: hasActiveSubscription && !!activeTeam?.id,
      retry: false,
      staleTime: 5 * 60 * 1000,
      cacheTime: 10 * 60 * 1000,
      refetchOnWindowFocus: false,
      refetchOnMount: false,
      onError: (error) => {
        // Handle team product stats error silently
      }
    }
  )

  // Use team data if available, otherwise fallback to user data
  const finalStats = activeTeam?.id ? teamStats : stats;

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount)
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Global Top Categories - Not affected by pagination or filters */}
      <Card>
        <CardHeader>
          <CardTitle>Top Performing Categories</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {finalStats?.topCategories && finalStats.topCategories.length > 0 ? (
              finalStats.topCategories.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg"
                >
                  <span className="font-medium">{item.category}</span>
                  <div className="text-end">
                    <p className="font-bold">{formatCurrency(item.sales)}</p>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-4">
                <p className="text-gray-500">No category data available</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Global AI Impact - Not affected by pagination or filters */}
      <Card>
        <CardHeader>
          <CardTitle>AI Technology Impact</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
              <h4 className="font-semibold text-blue-800 dark:text-blue-200">Virtual Try-On</h4>
              <p className="text-2xl font-bold text-blue-600 dark:text-blue-400 mt-1">+{finalStats?.aiImpact?.virtualTryOn || 0}%</p>
              <p className="text-sm text-blue-600 dark:text-blue-400">
                {finalStats?.aiImpact?.totalTryOns || 0} try-ons from {finalStats?.aiImpact?.totalViews || 0} views
              </p>
            </div>
            <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
              <h4 className="font-semibold text-green-800 dark:text-green-200">Conversion Rate</h4>
              <p className="text-2xl font-bold text-green-600 dark:text-green-400 mt-1">+{finalStats?.aiImpact?.conversionRate || 0}%</p>
              <p className="text-sm text-green-600 dark:text-green-400">
                {finalStats?.aiImpact?.totalPurchases || 0} purchases from try-ons
              </p>
            </div>
            <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
              <h4 className="font-semibold text-purple-800 dark:text-purple-200">Overall Impact</h4>
              <p className="text-2xl font-bold text-purple-600 dark:text-purple-400 mt-1">+{Math.round(((finalStats?.aiImpact?.conversionRate || 0) + (finalStats?.aiImpact?.virtualTryOn || 0)) / 2)}%</p>
              <p className="text-sm text-purple-600 dark:text-purple-400">Average performance improvement</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

// Komponen utama yang hanya terload ulang saat filter/search berubah
function ProductsList({ activeTeam, hasActiveSubscription }: { activeTeam: any, hasActiveSubscription: boolean }) {
  const [currentPage, setCurrentPage] = useState(1)
  const [search, setSearch] = useState("")
  const [category, setCategory] = useState("")
  const [sortBy, setSortBy] = useState("sales")
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc")

  // Use ref to prevent unnecessary resets
  const isUserPaginating = useRef(false)

  // Simple handlers with pagination protection
  const handleSearchChange = (newSearch: string) => {
    if (!isUserPaginating.current) {
      setSearch(newSearch)
      setCurrentPage(1)
    }
  }

  const handleCategoryChange = (newCategory: string) => {
    if (!isUserPaginating.current) {
      setCategory(newCategory)
      setCurrentPage(1)
    }
  }

  const handleSortChange = (newSortBy: string) => {
    if (!isUserPaginating.current) {
      setSortBy(newSortBy)
      setCurrentPage(1)
    }
  }

  const handleSortOrderChange = (newSortOrder: "asc" | "desc") => {
    if (!isUserPaginating.current) {
      setSortOrder(newSortOrder)
      setCurrentPage(1)
    }
  }

  const handlePageChange = (page: number) => {
    isUserPaginating.current = true
    setCurrentPage(page)
    // Reset flag after a short delay
    setTimeout(() => {
      isUserPaginating.current = false
    }, 100)
  }


  // Query untuk products dan categories
  const { data: productsData, isLoading: productsLoading, error: productsError } = api.products.getMyProducts.useQuery({
    page: currentPage,
    limit: 5,
    category: category || undefined,
    search: search || undefined,
    sortBy: sortBy as any,
    sortOrder,
  }, {
    enabled: hasActiveSubscription && !activeTeam?.id
  })

  const { data: teamProductsData, isLoading: teamProductsLoading, error: teamProductsError } = api.products.getTeamProducts.useQuery({
    teamId: activeTeam?.id || "",
    page: currentPage,
    limit: 5,
    category: category || undefined,
    search: search || undefined,
    sortBy: sortBy as any,
    sortOrder,
  }, {
    enabled: hasActiveSubscription && !!activeTeam?.id,
    retry: false,
      onError: (error) => {
        // Handle team products error silently
      }
  })

  const { data: categories, isLoading: categoriesLoading, error: categoriesError } = api.products.getCategories.useQuery(undefined, {
    enabled: hasActiveSubscription && !activeTeam?.id
  })

  const { data: teamCategories, isLoading: teamCategoriesLoading, error: teamCategoriesError } = api.products.getTeamCategories.useQuery(
    { teamId: activeTeam?.id || "" },
    {
      enabled: hasActiveSubscription && !!activeTeam?.id,
      retry: false,
      onError: (error) => {
        // Handle team categories error silently
      }
    }
  )

  // Use team data if available, otherwise fallback to user data
  const finalProductsData = activeTeam?.id ? teamProductsData : productsData;
  const finalCategories = activeTeam?.id ? teamCategories : categories;
  const finalProductsLoading = activeTeam?.id ? teamProductsLoading : productsLoading;
  const finalCategoriesLoading = activeTeam?.id ? teamCategoriesLoading : categoriesLoading;



  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount)
  }

  const formatPercentage = (value: number) => {
    return `${value.toFixed(1)}%`
  }

  if (finalProductsLoading || finalCategoriesLoading) {
  return (
      <Card>
        <CardHeader>
          <CardTitle>Product Catalog with AI Performance</CardTitle>
          <ProductsFilter
            search={search}
            setSearch={handleSearchChange}
            category={category}
            setCategory={handleCategoryChange}
            sortBy={sortBy}
            setSortBy={handleSortChange}
            sortOrder={sortOrder}
            setSortOrder={handleSortOrderChange}
            categories={finalCategories || []}
          />
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-20 bg-gray-200 dark:bg-gray-700 rounded-lg animate-pulse" />
            ))}
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
      <Card>
        <CardHeader>
          <CardTitle>Product Catalog with AI Performance</CardTitle>
          <ProductsFilter
            search={search}
            setSearch={handleSearchChange}
            category={category}
            setCategory={handleCategoryChange}
            sortBy={sortBy}
            setSortBy={handleSortChange}
            sortOrder={sortOrder}
            setSortOrder={handleSortOrderChange}
            categories={finalCategories || []}
          />
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {finalProductsData?.products && finalProductsData.products.length > 0 ? (
              finalProductsData.products.map((product) => (
                <div
                  key={product.id}
                  className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                      <Package className="h-8 w-8 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-800 dark:text-gray-200">{product.name}</h3>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge variant="secondary">{product.category}</Badge>
                        <span className="text-sm text-gray-600 dark:text-gray-400">Stock: {product.stock}</span>
                      </div>
                      <div className="flex items-center gap-4 mt-2">
                        <div className="flex items-center gap-1">
                          <Star className="h-4 w-4 text-yellow-500 fill-current" />
                          <span className="text-sm font-medium">{product.rating}</span>
                        </div>
                        <span className="text-sm text-gray-600 dark:text-gray-400">{product.sales} sales</span>
                      </div>
                    </div>
                  </div>

                  <div className="text-end">
                    <p className="text-xl font-bold text-gray-800 dark:text-gray-200">{formatCurrency(product.price)}</p>
                    <div className="flex gap-2 mt-2">
                      <div className="text-center">
                        <p className="text-sm font-medium text-blue-600 dark:text-blue-400">{formatPercentage(product.tryOnRate)}</p>
                        <p className="text-xs text-gray-500">Try-On Rate</p>
                      </div>
                      <div className="text-center">
                        <p className="text-sm font-medium text-green-600 dark:text-green-400">{formatPercentage(product.conversionRate)}</p>
                        <p className="text-xs text-gray-500">Conversion</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-8">
                <p className="text-gray-500">No products found. Add your first product to get started.</p>
              </div>
            )}

            {/* Pagination */}
            {finalProductsData?.pagination && finalProductsData.pagination.totalPages > 1 && (
              <div className="mt-6 pt-6 border-t">
                <ProductsPagination
                  currentPage={finalProductsData.pagination.page}
                  totalPages={finalProductsData.pagination.totalPages}
                  totalCount={finalProductsData.pagination.totalCount}
                  limit={finalProductsData.pagination.limit}
                  onPageChange={handlePageChange}
                />
              </div>
            )}
          </div>
        </CardContent>
      </Card>
  )
}

// Komponen utama
export default function ProductsPage() {
  const { data: session } = useSession();
  const { activeTeam } = useActiveTeam(); // Get active team from context
  useTeamDataRefresh(); // Setup team data refresh

  // Check subscription first
  const { data: subscriptionData, isLoading: subscriptionLoading } = api.subscription.getMySubscription.useQuery(
    undefined,
    {
      enabled: !!session?.user,
      retry: false,
      staleTime: 5 * 60 * 1000,
      cacheTime: 10 * 60 * 1000,
      refetchOnWindowFocus: false,
      refetchOnMount: false,
      onError: (error) => {
        console.log("No active subscription found");
      }
    }
  );

  // Only run product queries if user has active subscription
  const hasActiveSubscription = !!subscriptionData;

  // Check team subscription if activeTeam is available
  const { data: teamStats, error: teamStatsError } = api.products.getTeamProductStats.useQuery(
    { teamId: activeTeam?.id || "" },
    {
      enabled: hasActiveSubscription && !!activeTeam?.id,
      retry: false,
      staleTime: 5 * 60 * 1000,
      cacheTime: 10 * 60 * 1000,
      refetchOnWindowFocus: false,
      refetchOnMount: false,
      onError: (error) => {
        // Handle team product stats error silently
      }
    }
  );

  // Loading state - check subscription first
  if (subscriptionLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <h2 className="text-xl font-semibold text-gray-700 dark:text-gray-300">
            {activeTeam?.id ? `Checking subscription for ${activeTeam.name}...` : "Checking subscription..."}
          </h2>
        </div>
      </div>
    );
  }

  // Check for team subscription errors
  const hasTeamSubscriptionError = activeTeam?.id && teamStatsError?.message?.includes("No active subscription found for this team");

  // No subscription state - show early without running other queries
  if (!hasActiveSubscription || hasTeamSubscriptionError) {
    return (
      <div className="space-y-6">
        {/* Page Header */}
        <ProductsHeader activeTeam={activeTeam} />

        {/* No Active Subscription Card - Full Width Rectangle */}
        <div className="w-full bg-white dark:bg-gray-800 rounded-xl p-8 shadow-lg border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-6">
              <div className="w-16 h-16 bg-gradient-to-br from-orange-100 to-orange-200 dark:from-orange-900/30 dark:to-orange-800/40 rounded-xl flex items-center justify-center shadow-inner">
                <svg className="w-8 h-8 text-orange-600 dark:text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                </svg>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                  {activeTeam?.id ? `No Active Subscription for ${activeTeam.name}` : "No Active Subscription"}
                </h2>
                <p className="text-gray-600 dark:text-gray-400 text-base leading-relaxed">
                  {activeTeam?.id
                    ? `The team "${activeTeam.name}" doesn't have an active subscription. Subscribe to a plan to access product performance and analytics.`
                    : "Subscribe to a plan to access product performance and analytics."
                  }
                </p>
              </div>
            </div>
            <Button
              onClick={() => window.location.href = '/payment'}
              className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-semibold px-8 py-3 rounded-xl transition-all duration-200 shadow-md hover:shadow-lg transform hover:scale-105"
            >
              Subscribe Now
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header - Tidak terload ulang */}
      <ProductsHeader activeTeam={activeTeam} />

      {/* Global Stats - Tidak terload ulang */}
      <GlobalStats activeTeam={activeTeam} hasActiveSubscription={hasActiveSubscription} />

      {/* Products List - Hanya ini yang terload ulang saat filter/search */}
      <ProductsList
        activeTeam={activeTeam}
        hasActiveSubscription={hasActiveSubscription}
      />

      {/* Bottom Sections - Tidak terload ulang */}
      <BottomSections activeTeam={activeTeam} hasActiveSubscription={hasActiveSubscription} />
    </div>
  )
}
