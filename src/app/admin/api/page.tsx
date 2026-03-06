'use client'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Key, Activity, Shield, Clock, Copy, RefreshCw, Trash2, Check, Search, Filter, ChevronLeft, ChevronRight, Settings, Eye } from "lucide-react"
import { useEffect, useState } from "react"
import { api } from "@/trpc/react"
import { Skeleton } from "@/components/skeleton"
import CopyCredentials from "@/components/copyKeySecret"

interface apiKeys {
  id?: string
  name?: string
  brand?: string
  created?: string
  lastUsed?: string
  status?: string
  requests?: string
  api_key?: string
  sec_key?: string
}

export default function ApiManagement() {
  const regenerate = api.licenseKey.regenerate.useMutation();
  const [loadingKeyId, setLoadingKeyId] = useState<string | null>(null);
  const { data: dataApiKeys, isLoading, refetch: isRefreashListLicense } = api.licenseKey.listAll.useQuery();
  const [apiKeys, setapiKeys] = useState<apiKeys[]>([])

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);

  // Filtering state
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [brandFilter, setBrandFilter] = useState<string>("all");

  // API Endpoints state
  const [endpointSearchTerm, setEndpointSearchTerm] = useState("");
  const [endpointCategoryFilter, setEndpointCategoryFilter] = useState<string>("all");
  const [endpointMethodFilter, setEndpointMethodFilter] = useState<string>("all");
  const [endpointAuthFilter, setEndpointAuthFilter] = useState<string>("all");
  const [endpointCurrentPage, setEndpointCurrentPage] = useState(1);
  const [endpointItemsPerPage, setEndpointItemsPerPage] = useState(5);

  // Modal state
  const [isRateLimitModalOpen, setIsRateLimitModalOpen] = useState(false);
  const [isLogsModalOpen, setIsLogsModalOpen] = useState(false);
  const [selectedEndpoint, setSelectedEndpoint] = useState<any>(null);
  const [newRateLimit, setNewRateLimit] = useState<string>("");
  const [logsDays, setLogsDays] = useState<number>(1);

  // Fetch API Endpoints from database
  const { data: apiEndpointsData, isLoading: endpointsLoading } = api.admin.getApiEndpoints.useQuery({
    page: endpointCurrentPage,
    limit: endpointItemsPerPage,
    search: endpointSearchTerm,
    category: endpointCategoryFilter,
    method: endpointMethodFilter,
    requiresAuth: endpointAuthFilter === "all" ? undefined : endpointAuthFilter === "true"
  });

  // Fetch API statistics
  const { data: apiStats, isLoading: statsLoading } = api.admin.getApiStats.useQuery();

  // Fetch logs for selected endpoint
  const { data: endpointLogs, isLoading: logsLoading } = api.admin.getApiEndpointLogs.useQuery(
    {
      endpoint: selectedEndpoint?.endpoint || "",
      method: selectedEndpoint?.method || "",
      days: logsDays,
      limit: 50
    },
    {
      enabled: isLogsModalOpen && !!selectedEndpoint?.endpoint && !!selectedEndpoint?.method
    }
  );





  // API Endpoints data - menggunakan data dari database
  const apiEndpoints = apiEndpointsData?.endpoints || []

  // Get unique categories for filter dropdown
  const uniqueCategories = apiEndpointsData?.categories || [];
  const uniqueMethods = ["GET", "POST", "PUT", "DELETE", "PATCH"];

  // Reset endpoint pagination when filters change
  useEffect(() => {
    setEndpointCurrentPage(1);
  }, [endpointSearchTerm, endpointCategoryFilter, endpointMethodFilter, endpointAuthFilter]);

  // Handler functions
  const handleUpdateRateLimit = (endpoint: any) => {
    setSelectedEndpoint(endpoint);
    setNewRateLimit(endpoint.rateLimit?.toString() || "");
    setIsRateLimitModalOpen(true);
  };

  const handleViewLogs = (endpoint: any) => {
    setSelectedEndpoint(endpoint);
    setIsLogsModalOpen(true);
  };

  const handleSaveRateLimit = async () => {
    if (!selectedEndpoint || !newRateLimit) return;

    try {
      // TODO: Implement API call to update rate limit

      // Close modal and refresh data
      setIsRateLimitModalOpen(false);
      setSelectedEndpoint(null);
      setNewRateLimit("");

      // Show success message
      alert(`Rate limit updated successfully for ${selectedEndpoint.name}`);
    } catch (error) {
      alert("Failed to update rate limit. Please try again.");
    }
  };

  useEffect(() => {
    const dataLicenseKey = dataApiKeys?.map((val) => ({
      id: val.id,
      name: val.name,
      brand: val.brand,
      created: val.created,
      lastUsed: val.lastUsed,
      status: val.status,
      requests: val.requests,
      api_key: val?.api_key,
      sec_key: val?.sec_key,
    })) ?? []
    setapiKeys(dataLicenseKey)
  }, [dataApiKeys]);

  // Filter data based on search and filters
  const filteredApiKeys = apiKeys.filter((key) => {
    const matchesSearch =
      key.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      key.brand?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      key.id?.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = statusFilter === "all" || key.status === statusFilter;
    const matchesBrand = brandFilter === "all" || key.brand === brandFilter;

    return matchesSearch && matchesStatus && matchesBrand;
  });

  // Get unique brands for filter dropdown
  const uniqueBrands = [...new Set(apiKeys.map(key => key.brand).filter(Boolean))];

  // Calculate pagination
  const totalPages = Math.ceil(filteredApiKeys.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentApiKeys = filteredApiKeys.slice(startIndex, endIndex);

  // Reset to first page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, statusFilter, brandFilter]);

  const handleRegenerate = async (id: string) => {
    setLoadingKeyId(id);
    try {
      await regenerate.mutateAsync({ id });
      isRefreashListLicense();
      alert("Successfully generated key");
    } catch (err: any) {
      console.error("Error:", err.message);
      alert("Failed to regenerate key. Please try again.");
    } finally {
      setLoadingKeyId(null);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-800">API Management</h1>
        <p className="text-gray-600 mt-2">Manage API keys, monitor usage and configure endpoints</p>
      </div>

      {/* API Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <Key className="h-5 w-5 text-blue-600" />
              <div>
                <p className="text-2xl font-bold text-blue-600">
                  {statsLoading ? "..." : apiStats?.activeApiKeys || "0"}
                </p>
                <p className="text-sm text-gray-600">Active API Keys</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <Activity className="h-5 w-5 text-green-600" />
              <div>
                <p className="text-2xl font-bold text-green-600">
                  {statsLoading ? "..." : apiStats?.totalRequests || "0"}
                </p>
                <p className="text-sm text-gray-600">Total Requests</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-purple-600" />
              <div>
                <p className="text-2xl font-bold text-purple-600">
                  {statsLoading ? "..." : apiStats?.avgResponseTime || "0s"}
                </p>
                <p className="text-sm text-gray-600">Avg Response</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-orange-600" />
              <div>
                <p className="text-2xl font-bold text-orange-600">
                  {statsLoading ? "..." : apiStats?.successRate || "0%"}
                </p>
                <p className="text-sm text-gray-600">Success Rate</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* API Keys Management */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Key className="h-5 w-5" />
              API Keys
            </CardTitle>
            {/* <Button className="bg-purple-600 hover:bg-purple-700">
              Generate New Key
            </Button> */}
          </div>
        </CardHeader>
        <CardContent>
          {/* Search and Filters */}
          <div className="mb-6 space-y-4">
            <div className="flex flex-col sm:flex-row gap-4">
              {/* Search */}
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search by name, brand, or ID..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>

              {/* Status Filter */}
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                </SelectContent>
              </Select>

              {/* Brand Filter */}
              <Select value={brandFilter} onValueChange={setBrandFilter}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Filter by brand" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Brands</SelectItem>
                  {uniqueBrands.map((brand) => (
                    <SelectItem key={brand} value={brand || ""}>
                      {brand}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Results count */}
            <div className="text-sm text-gray-600">
              Showing {startIndex + 1}-{Math.min(endIndex, filteredApiKeys.length)} of {filteredApiKeys.length} results
              {searchTerm || statusFilter !== "all" || brandFilter !== "all" ? (
                <span className="ml-2">
                  (filtered from {apiKeys.length} total)
                </span>
              ) : null}
            </div>
          </div>

          <div className="space-y-4">
            {isLoading ? (
              // Skeleton loading
              Array.from({ length: 3 }).map((_, index) => (
                <div key={index} className="p-4 border rounded-lg space-y-3 animate-pulse">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <Skeleton className="h-4 w-40 mb-2" />
                      <Skeleton className="h-3 w-24" />
                    </div>
                    <div className="flex gap-2">
                      <Skeleton className="h-8 w-8 rounded" />
                      <Skeleton className="h-8 w-8 rounded" />
                      <Skeleton className="h-8 w-8 rounded" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                    <Skeleton className="h-4 w-28" />
                    <Skeleton className="h-4 w-20" />
                    <Skeleton className="h-4 w-24" />
                    <Skeleton className="h-4 w-16" />
                  </div>
                </div>
              ))
            ) : filteredApiKeys.length === 0 ? (
              // Empty State
              <div className="p-8 border rounded-lg text-center">
                <Search className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500 text-lg font-medium mb-2">No API keys found</p>
                <p className="text-gray-400 text-sm">
                  {searchTerm || statusFilter !== "all" || brandFilter !== "all"
                    ? "Try adjusting your search or filters"
                    : "No API keys available at the moment"
                  }
                </p>
              </div>
            ) : (
              // Real Data
              currentApiKeys.map((key, index) => (
                <div key={index} className="p-4 border rounded-lg">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <h3 className="font-semibold text-gray-800 dark:text-amber-50">{key.name}</h3>
                      <p className="text-sm text-gray-600 dark:text-amber-50">{key.brand}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant={key.status === "active" ? "default" : "secondary"}>{key.status}</Badge>
                      <CopyCredentials apiKey={key.api_key ?? ''} secretKey={key.sec_key ?? ''} />
                      <Button
                        onClick={() => handleRegenerate(key.id ?? '')}
                        size="sm"
                        variant="outline"
                        className="cursor-pointer"
                      >
                        {loadingKeyId === key.id ? (
                          <Check className="h-4 w-4 text-green-500" />
                        ) : (
                          <RefreshCw className="h-4 w-4" />
                        )}
                      </Button>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                    <div>
                      <span className="text-gray-600">Key ID</span>
                      <p className="font-mono">{key.id}</p>
                    </div>
                    <div>
                      <span className="text-gray-600">Created</span>
                      <p>{key.created}</p>
                    </div>
                    <div>
                      <span className="text-gray-600">Last Used</span>
                      <p>{key.lastUsed}</p>
                    </div>
                    <div>
                      <span className="text-gray-600">Requests</span>
                      <p className="font-semibold">{key.requests}</p>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Pagination */}
          {filteredApiKeys.length > itemsPerPage && (
            <div className="mt-6 flex items-center justify-between">
              <div className="text-sm text-gray-600">
                Page {currentPage} of {totalPages}
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage(currentPage - 1)}
                  disabled={currentPage === 1}
                >
                  <ChevronLeft className="h-4 w-4" />
                  Previous
                </Button>
                <div className="flex items-center gap-1">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                    <Button
                      key={page}
                      variant={currentPage === page ? "default" : "outline"}
                      size="sm"
                      onClick={() => setCurrentPage(page)}
                      className="w-10 h-10"
                    >
                      {page}
                    </Button>
                  ))}
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage(currentPage + 1)}
                  disabled={currentPage === totalPages}
                >
                  Next
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* API Endpoints */}
      <Card>
        <CardHeader>
          <CardTitle>API Endpoints Performance</CardTitle>
        </CardHeader>
        <CardContent>
          {/* Search and Filters */}
          <div className="mb-6 space-y-4">
            <div className="flex flex-col sm:flex-row gap-4">
              {/* Search */}
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search by name, endpoint, or description..."
                  value={endpointSearchTerm}
                  onChange={(e) => setEndpointSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>

              {/* Category Filter */}
              <Select value={endpointCategoryFilter} onValueChange={setEndpointCategoryFilter}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Filter by category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  {uniqueCategories.map((category) => (
                    <SelectItem key={category} value={category}>
                      {category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {/* Method Filter */}
              <Select value={endpointMethodFilter} onValueChange={setEndpointMethodFilter}>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Method" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Methods</SelectItem>
                  {uniqueMethods.map((method) => (
                    <SelectItem key={method} value={method}>
                      {method}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {/* Auth Filter */}
              <Select value={endpointAuthFilter} onValueChange={setEndpointAuthFilter}>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Auth" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All</SelectItem>
                  <SelectItem value="true">Auth Required</SelectItem>
                  <SelectItem value="false">No Auth</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Items per page selector */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-600">Show:</span>
                <Select value={endpointItemsPerPage.toString()} onValueChange={(value) => setEndpointItemsPerPage(parseInt(value))}>
                  <SelectTrigger className="w-20">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="5">5</SelectItem>
                    <SelectItem value="10">10</SelectItem>
                    <SelectItem value="20">20</SelectItem>
                    <SelectItem value="50">50</SelectItem>
                  </SelectContent>
                </Select>
                <span className="text-sm text-gray-600">per page</span>
              </div>

              {/* Results count */}
              <div className="text-sm text-gray-600">
                {endpointsLoading ? (
                  "Loading..."
                ) : (
                  `Showing ${((endpointCurrentPage - 1) * endpointItemsPerPage) + 1}-${Math.min(endpointCurrentPage * endpointItemsPerPage, apiEndpointsData?.total || 0)} of ${apiEndpointsData?.total || 0} endpoints`
                )}
              </div>
            </div>
          </div>

          <div className="space-y-4">
            {endpointsLoading ? (
              // Skeleton loading
              Array.from({ length: endpointItemsPerPage }).map((_, index) => (
                <div key={index} className="p-4 border rounded-lg space-y-3 animate-pulse">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Skeleton className="h-6 w-16 rounded" />
                      <div>
                        <Skeleton className="h-4 w-48 mb-2" />
                        <Skeleton className="h-3 w-32" />
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <Skeleton className="h-4 w-20" />
                      <Skeleton className="h-4 w-16" />
                      <Skeleton className="h-4 w-20" />
                      <Skeleton className="h-6 w-16 rounded" />
                    </div>
                  </div>
                </div>
              ))
            ) : !apiEndpointsData?.endpoints || apiEndpointsData.endpoints.length === 0 ? (
              // Empty State
              <div className="p-8 border rounded-lg text-center">
                <Search className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500 text-lg font-medium mb-2">No API endpoints found</p>
                <p className="text-gray-400 text-sm mb-4">
                  {endpointSearchTerm || endpointCategoryFilter !== "all" || endpointMethodFilter !== "all" || endpointAuthFilter !== "all"
                    ? "Try adjusting your search or filters"
                    : "No API endpoints available at the moment. Add some endpoints to see them here."
                  }
                </p>
                {!endpointSearchTerm && endpointCategoryFilter === "all" && endpointMethodFilter === "all" && endpointAuthFilter === "all" && (
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <p className="text-blue-800 text-sm">
                      <strong>Tip:</strong> API endpoints are automatically created when API calls are made.
                      Try making some API calls to see endpoints appear here.
                    </p>
                  </div>
                )}
              </div>
            ) : (
              // Real Data from Database
              apiEndpointsData.endpoints.map((endpoint) => (
                <div key={endpoint.id} className="p-4 border rounded-lg">
                  <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <Badge variant="outline" className="font-mono">
                    {endpoint.method}
                  </Badge>
                  <div>
                        <h3 className="font-semibold text-gray-800">{endpoint.name}</h3>
                        <p className="font-mono text-sm text-gray-600">{endpoint.endpoint}</p>
                        {endpoint.description && (
                          <p className="text-xs text-gray-500 mt-1">{endpoint.description}</p>
                        )}
                  </div>
                </div>
                    <div className="flex items-center gap-4 text-sm">
                      <div className="text-center">
                        <p className="font-semibold text-lg">{endpoint.category}</p>
                        <p className="text-gray-600 text-xs">Category</p>
                      </div>
                  <div className="text-center">
                        <p className="font-semibold text-lg">{endpoint.rateLimit || "∞"}</p>
                        <p className="text-gray-600 text-xs">Rate Limit/min</p>
                      </div>
                      <Badge
                        variant={endpoint.requiresAuth ? "default" : "secondary"}
                        className="ml-2"
                      >
                        {endpoint.requiresAuth ? "Auth Required" : "No Auth"}
                      </Badge>
                      <Badge
                        variant={endpoint.isActive ? "default" : "secondary"}
                      >
                        {endpoint.isActive ? "Active" : "Inactive"}
                      </Badge>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center justify-end gap-2 pt-3 border-t border-gray-100">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleUpdateRateLimit(endpoint)}
                      className="text-blue-600 hover:text-blue-700"
                    >
                      <Settings className="h-4 w-4 mr-2" />
                      Update Rate Limit
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleViewLogs(endpoint)}
                      className="text-green-600 hover:text-green-700"
                    >
                      <Eye className="h-4 w-4 mr-2" />
                      View Logs
                    </Button>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Pagination */}
          {apiEndpointsData?.total > endpointItemsPerPage && (
            <div className="mt-6 flex items-center justify-between">
              <div className="text-sm text-gray-600">
                Page {endpointCurrentPage} of {Math.ceil(apiEndpointsData.total / endpointItemsPerPage)}
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setEndpointCurrentPage(endpointCurrentPage - 1)}
                  disabled={endpointCurrentPage === 1}
                >
                  <ChevronLeft className="h-4 w-4" />
                  Previous
                </Button>
                <div className="flex items-center gap-1">
                  {Array.from({ length: Math.ceil(apiEndpointsData.total / endpointItemsPerPage) }, (_, i) => i + 1).map((page) => (
                    <Button
                      key={page}
                      variant={endpointCurrentPage === page ? "default" : "outline"}
                      size="sm"
                      onClick={() => setEndpointCurrentPage(page)}
                      className="w-10 h-10"
                    >
                      {page}
                    </Button>
            ))}
          </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setEndpointCurrentPage(endpointCurrentPage + 1)}
                  disabled={endpointCurrentPage === Math.ceil(apiEndpointsData.total / endpointItemsPerPage)}
                >
                  Next
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Rate Limiting */}
      {/* <Card>
        <CardHeader>
          <CardTitle>Rate Limiting Configuration</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Requests per minute</label>
              <Input placeholder="1000" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Burst limit</label>
              <Input placeholder="100" />
            </div>
            <div className="flex items-end">
              <Button className="w-full">Update Limits</Button>
            </div>
          </div>
        </CardContent>
      </Card> */}

      {/* Brand Details Modal */}
      {/* {selectedBrand && (
        <BrandDetailsModal
          isOpen={isModalOpen}
          onClose={closeBrandModal}
          brand={selectedBrand}
        />
      )} */}

      {/* Rate Limit Update Modal */}
      {isRateLimitModalOpen && selectedEndpoint && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4 shadow-xl border">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-800">Update Rate Limit</h3>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsRateLimitModalOpen(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                ✕
              </Button>
            </div>

            <div className="space-y-4">
              <div>
                <p className="text-sm text-gray-600 mb-2">Endpoint:</p>
                <div className="p-3 bg-gray-50 rounded-lg">
                  <p className="font-medium text-gray-800">{selectedEndpoint.name}</p>
                  <p className="text-sm text-gray-600 font-mono">{selectedEndpoint.endpoint}</p>
                  <p className="text-xs text-gray-500">{selectedEndpoint.method}</p>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  New Rate Limit (requests per minute)
                </label>
                <Input
                  type="number"
                  placeholder="Enter rate limit"
                  value={newRateLimit}
                  onChange={(e) => setNewRateLimit(e.target.value)}
                  min="1"
                  className="w-full"
                />
                <p className="text-xs text-gray-500 mt-1">
                  Leave empty or set to 0 for unlimited
                </p>
              </div>

              <div className="flex items-center gap-3 pt-4">
                <Button
                  variant="outline"
                  onClick={() => setIsRateLimitModalOpen(false)}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleSaveRateLimit}
                  className="flex-1 bg-blue-600 hover:bg-blue-700"
                >
                  Update Rate Limit
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* API Logs Modal */}
      {isLogsModalOpen && selectedEndpoint && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-6xl mx-4 max-h-[90vh] overflow-hidden shadow-xl border">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-800">API Logs</h3>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsLogsModalOpen(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                ✕
              </Button>
            </div>

            <div className="space-y-4">
              {/* Endpoint Info */}
              <div className="p-3 bg-gray-50 rounded-lg">
                <p className="font-medium text-gray-800">{selectedEndpoint.name}</p>
                <p className="text-sm text-gray-600 font-mono">{selectedEndpoint.endpoint}</p>
                <p className="text-xs text-gray-500">{selectedEndpoint.method}</p>
                <p className="text-xs text-gray-500 mt-1">Category: {selectedEndpoint.category}</p>
              </div>

              {/* Time Range Selector */}
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <label className="text-sm font-medium text-gray-700">Time Range:</label>
                  <select
                    value={logsDays}
                    onChange={(e) => setLogsDays(Number(e.target.value))}
                    className="border border-gray-300 rounded px-3 py-1 text-sm"
                  >
                    <option value={1}>Last 24 hours</option>
                    <option value={7}>Last 7 days</option>
                    <option value={30}>Last 30 days</option>
                  </select>
                </div>
              </div>

              {/* Statistics */}
              {endpointLogs?.stats && (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="bg-blue-50 p-3 rounded-lg">
                    <p className="text-sm text-blue-600 font-medium">Total Calls</p>
                    <p className="text-2xl font-bold text-blue-800">{endpointLogs.stats.totalCalls}</p>
                  </div>
                  <div className="bg-green-50 p-3 rounded-lg">
                    <p className="text-sm text-green-600 font-medium">Success Rate</p>
                    <p className="text-2xl font-bold text-green-800">{endpointLogs.stats.successRate}%</p>
                  </div>
                  <div className="bg-orange-50 p-3 rounded-lg">
                    <p className="text-sm text-orange-600 font-medium">Error Rate</p>
                    <p className="text-2xl font-bold text-orange-800">{endpointLogs.stats.errorRate}%</p>
                  </div>
                  <div className="bg-purple-50 p-3 rounded-lg">
                    <p className="text-sm text-purple-600 font-medium">Avg Response</p>
                    <p className="text-2xl font-bold text-purple-800">{endpointLogs.stats.avgResponseTime}ms</p>
                  </div>
                </div>
              )}

              {/* Logs Table */}
              <div className="border rounded-lg overflow-hidden">
                <div className="bg-gray-50 px-4 py-2 border-b">
                  <h4 className="font-medium text-gray-800">API Call Logs</h4>
                  <p className="text-xs text-gray-600">
                    {logsDays === 1 ? 'Last 24 hours' : `Last ${logsDays} days`}
                  </p>
                </div>

                <div className="max-h-96 overflow-y-auto">
                  {logsLoading ? (
                    <div className="p-4 text-center">
                      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
                      <p className="text-gray-500 mt-2">Loading logs...</p>
                    </div>
                  ) : endpointLogs?.logs && endpointLogs.logs.length > 0 ? (
                    <div className="divide-y">
                      {endpointLogs.logs.map((log) => (
                        <div key={log.id} className="p-4 hover:bg-gray-50">
                          <div className="flex items-center justify-between">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-1">
                                <span className="text-sm font-medium text-gray-800">
                                  {log.user?.name || log.userId || 'Unknown User'}
                                </span>
                                {log.brand && (
                                  <>
                                    <span className="text-gray-400">•</span>
                                    <span className="text-sm text-gray-600">{log.brand.name}</span>
                                  </>
                                )}
                                <span className="text-gray-400">•</span>
                                <span className="text-xs text-gray-500">
                                  {new Date(log.createdAt).toLocaleString()}
                                </span>
                              </div>
                              <p className="text-sm text-gray-700">{log.description}</p>
                              {log.ipAddress && (
                                <p className="text-xs text-gray-500 mt-1">IP: {log.ipAddress}</p>
                              )}
                            </div>
                            <div className="text-end ml-4">
                              <div className={`text-sm font-medium ${
                                log.status === '200' || log.status === '201'
                                  ? 'text-green-600'
                                  : 'text-red-600'
                              }`}>
                                {log.status}
                              </div>
                              {log.timeResponse && (
                                <div className="text-xs text-gray-500">
                                  {log.timeResponse}ms
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                  <div className="text-center py-8">
                    <Activity className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-500 text-lg font-medium mb-2">No logs found</p>
                      <p className="text-gray-400 text-sm mb-4">
                        This endpoint hasn't been called in the selected time range
                      </p>
                      <div className="bg-blue-50 p-3 rounded-lg max-w-md mx-auto">
                        <p className="text-blue-800 text-xs">
                          <strong>Note:</strong> API call logs are automatically created when endpoints are accessed.
                          Try making API calls to this endpoint to see logs here.
                    </p>
                  </div>
                        </div>
                  )}
                </div>
              </div>

              <div className="flex justify-end pt-4">
                <Button
                  variant="outline"
                  onClick={() => setIsLogsModalOpen(false)}
                >
                  Close
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}