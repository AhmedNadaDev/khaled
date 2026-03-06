'use client'

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { FileText, Search, Filter, Download, AlertTriangle, Info, CheckCircle, XCircle, ChevronLeft, ChevronRight, ChevronUp, ChevronDown } from "lucide-react"
import { useState } from "react"
import { api } from "@/trpc/react"

export default function SystemLogs() {
  // State untuk paginasi dan filter
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedType, setSelectedType] = useState("all");
  const [selectedAction, setSelectedAction] = useState("all");
  const [selectedDays, setSelectedDays] = useState(7);
  
  // State untuk advanced filter
  const [showAdvancedFilter, setShowAdvancedFilter] = useState(false);
  const [selectedUser, setSelectedUser] = useState("all");
  const [selectedBrand, setSelectedBrand] = useState("all");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");

  // Fetch data dari database
  const { data: logsData, isLoading: logsLoading } = api.admin.getSystemLogs.useQuery({
    page: currentPage,
    limit: itemsPerPage,
    search: searchTerm || undefined,
    type: selectedType === "all" ? undefined : selectedType,
    action: selectedAction === "all" ? undefined : selectedAction,
    days: selectedDays,
    userId: selectedUser === "all" ? undefined : selectedUser,
    brandId: selectedBrand === "all" ? undefined : selectedBrand,
    startDateTime: startDate && startTime ? `${startDate}T${startTime}` : undefined,
    endDateTime: endDate && endTime ? `${endDate}T${endTime}` : undefined
  });

  const { data: statsData, isLoading: statsLoading } = api.admin.getLogStats.useQuery({
    days: selectedDays // Stats mengikuti filter yang sama dengan logs
  });

  // Fetch users dan brands untuk filter
  const { data: usersData } = api.admin.getUsers.useQuery();
  const { data: brandsData } = api.admin.getBrands.useQuery();

  // Fetch error sources untuk analisis
  const { data: errorSourcesData } = api.admin.getErrorSources.useQuery({
    days: selectedDays,
    userId: selectedUser === "all" ? undefined : selectedUser,
    brandId: selectedBrand === "all" ? undefined : selectedBrand,
    startDateTime: startDate && startTime ? `${startDate}T${startTime}` : undefined,
    endDateTime: endDate && endTime ? `${endDate}T${endTime}` : undefined
  });

  // Export logs mutation
  const exportLogsMutation = api.admin.exportLogs.useQuery({
    search: searchTerm || undefined,
    type: selectedType === "all" ? undefined : selectedType,
    action: selectedAction === "all" ? undefined : selectedAction,
    days: selectedDays,
    userId: selectedUser === "all" ? undefined : selectedUser,
    brandId: selectedBrand === "all" ? undefined : selectedBrand,
    startDateTime: startDate && startTime ? `${startDate}T${startTime}` : undefined,
    endDateTime: endDate && endTime ? `${endDate}T${endTime}` : undefined
  }, { enabled: false }); // Disable auto-fetch, only fetch when export button is clicked

  // Reset pagination ketika filter berubah
  const handleFilterChange = () => {
    setCurrentPage(1);
  };

  // Function untuk export logs ke CSV
  const handleExportLogs = async () => {
    try {
      // Trigger export query
      const result = await exportLogsMutation.refetch();
      
      if (result.data?.logs) {
        // Convert to CSV
        const csvContent = convertToCSV(result.data.logs);
        
        // Create and download file
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        const url = URL.createObjectURL(blob);
        link.setAttribute('href', url);
        link.setAttribute('download', `system-logs-${new Date().toISOString().split('T')[0]}.csv`);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }
    } catch (error) {
      console.error('Error exporting logs:', error);
    }
  };

  // Helper function untuk convert data ke CSV format
  const convertToCSV = (data: any[]) => {
    if (data.length === 0) return '';
    
    // Get headers from first object
    const headers = Object.keys(data[0]);
    
    // Create CSV header row
    const csvRows = [headers.join(',')];
    
    // Add data rows
    for (const row of data) {
      const values = headers.map(header => {
        const value = row[header];
        // Escape commas and quotes in CSV
        if (typeof value === 'string' && (value.includes(',') || value.includes('"'))) {
          return `"${value.replace(/"/g, '""')}"`;
        }
        return value;
      });
      csvRows.push(values.join(','));
    }
    
    return csvRows.join('\n');
  };

  const getLogIcon = (action: string, status?: string) => {
    // Determine log level based on action and status
    if (action?.includes('FAILED') || action?.includes('ERROR') || status === '400' || status === '500') {
        return <XCircle className="h-4 w-4 text-red-600" />
    } else if (action?.includes('WARNING') || action?.includes('SUSPICIOUS')) {
        return <AlertTriangle className="h-4 w-4 text-orange-600" />
    } else if (action?.includes('SUCCESS') || status === '200' || status === '201') {
        return <CheckCircle className="h-4 w-4 text-green-600" />
    } else {
        return <Info className="h-4 w-4 text-blue-600" />
    }
  }

  const getLogColor = (action: string, status?: string) => {
    // Determine log level based on action and status
    if (action?.includes('FAILED') || action?.includes('ERROR') || status === '400' || status === '500') {
        return 'bg-red-100 text-red-800'
    } else if (action?.includes('WARNING') || action?.includes('SUSPICIOUS')) {
        return 'bg-orange-100 text-orange-800'
    } else if (action?.includes('SUCCESS') || status === '200' || status === '201') {
        return 'bg-green-100 text-green-800'
    } else {
        return 'bg-blue-100 text-blue-800'
    }
  }

  const getLogLevel = (action: string, status?: string) => {
    if (action?.includes('FAILED') || action?.includes('ERROR') || status === '400' || status === '500') {
      return 'ERROR'
    } else if (action?.includes('WARNING') || action?.includes('SUSPICIOUS')) {
      return 'WARNING'
    } else if (action?.includes('SUCCESS') || status === '200' || status === '201') {
      return 'SUCCESS'
    } else {
      return 'INFO'
    }
  }

  const formatTimestamp = (date: Date) => {
    return new Date(date).toLocaleString('id-ID', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">System Logs</h1>
          <p className="text-gray-600 mt-2">Monitor system events and troubleshoot issues</p>
        </div>
        <div className="flex gap-2">
          <Button 
            variant="outline" 
            onClick={handleExportLogs}
            disabled={exportLogsMutation.isFetching}
          >
            <Download className="h-4 w-4 mr-2" />
            {exportLogsMutation.isFetching ? 'Exporting...' : 'Export Logs'}
          </Button>
          {logsData && (
            <div className="text-sm text-gray-600 flex items-center">
              <span className="mr-2">•</span>
              Export {logsData.total} logs from last {selectedDays} days
            </div>
          )}
        </div>
      </div>

      {/* Log Statistics - Mengikuti filter yang sama dengan logs list */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <XCircle className="h-5 w-5 text-red-600" />
              <div>
                <p className="text-2xl font-bold text-red-600">
                  {statsLoading ? "..." : statsData?.errorLogs || "0"}
                </p>
                <p className="text-sm text-gray-600">
                  Errors {selectedDays === 1 ? 'Today' : `Last ${selectedDays} days`}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-orange-600" />
              <div>
                <p className="text-2xl font-bold text-orange-600">
                  {statsLoading ? "..." : statsData?.warningLogs || "0"}
                </p>
                <p className="text-sm text-gray-600">
                  Warnings {selectedDays === 1 ? 'Today' : `Last ${selectedDays} days`}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <Info className="h-5 w-5 text-blue-600" />
              <div>
                <p className="text-2xl font-bold text-blue-600">
                  {statsLoading ? "..." : statsData?.infoLogs || "0"}
                </p>
                <p className="text-sm text-gray-600">
                  Info Logs {selectedDays === 1 ? 'Today' : `Last ${selectedDays} days`}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-purple-600" />
              <div>
                <p className="text-2xl font-bold text-purple-600">
                  {statsLoading ? "..." : statsData?.totalLogs || "0"}
                </p>
                <p className="text-sm text-gray-600">
                  Total Logs {selectedDays === 1 ? 'Today' : `Last ${selectedDays} days`}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input 
                placeholder="Search logs..." 
                className="pl-10"
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  handleFilterChange();
                }}
              />
            </div>
            <Select 
              value={selectedType} 
              onValueChange={(value) => {
                setSelectedType(value);
                handleFilterChange();
              }}
            >
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                {logsData?.types?.map((type) => (
                  <SelectItem key={type} value={type}>
                    {type}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select 
              value={selectedAction} 
              onValueChange={(value) => {
                setSelectedAction(value);
                handleFilterChange();
              }}
            >
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Action" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Actions</SelectItem>
                {logsData?.actions?.map((action) => (
                  <SelectItem key={action} value={action}>
                    {action}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select 
              value={selectedDays.toString()} 
              onValueChange={(value) => {
                setSelectedDays(parseInt(value));
                handleFilterChange();
              }}
            >
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Time Range" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1">Last 24 hours</SelectItem>
                <SelectItem value="7">Last 7 days</SelectItem>
                <SelectItem value="30">Last 30 days</SelectItem>
                <SelectItem value="90">Last 90 days</SelectItem>
              </SelectContent>
            </Select>
            <Select 
              value={itemsPerPage.toString()} 
              onValueChange={(value) => {
                setItemsPerPage(parseInt(value));
                setCurrentPage(1); // Reset ke halaman pertama
              }}
            >
              <SelectTrigger className="w-32">
                <SelectValue placeholder="Per Page" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="5">5 per page</SelectItem>
                <SelectItem value="10">10 per page</SelectItem>
                <SelectItem value="20">20 per page</SelectItem>
                <SelectItem value="50">50 per page</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Advanced Filter Section */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Filter className="h-5 w-5 text-purple-600" />
              <h3 className="text-lg font-semibold">Advanced Filter</h3>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowAdvancedFilter(!showAdvancedFilter)}
              className="text-purple-600 hover:text-purple-700"
            >
              {showAdvancedFilter ? (
                <>
                  <ChevronUp className="h-4 w-4 mr-2" />
                  Hide
                </>
              ) : (
                <>
                  <ChevronDown className="h-4 w-4 mr-2" />
                  Show
                </>
              )}
            </Button>
          </div>
        </CardHeader>
        {showAdvancedFilter && (
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* User Filter */}
              <div className="space-y-2">
                <Label htmlFor="user-filter">Filter by User</Label>
                <Select 
                  value={selectedUser} 
                  onValueChange={(value) => {
                    setSelectedUser(value);
                    handleFilterChange();
                  }}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select User" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Users</SelectItem>
                    {usersData?.users?.map((user) => (
                      <SelectItem key={user.id} value={user.id}>
                        {user.name || user.email}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Brand Filter */}
              <div className="space-y-2">
                <Label htmlFor="brand-filter">Filter by Brand</Label>
                <Select 
                  value={selectedBrand} 
                  onValueChange={(value) => {
                    setSelectedBrand(value);
                    handleFilterChange();
                  }}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select Brand" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Brands</SelectItem>
                    {brandsData?.brands?.map((brand) => (
                      <SelectItem key={brand.id} value={brand.id}>
                        {brand.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Start Date & Time */}
              <div className="space-y-2">
                <Label htmlFor="start-datetime">Start Date & Time</Label>
                <div className="space-y-2">
                  <Input
                    type="date"
                    value={startDate}
                    onChange={(e) => {
                      setStartDate(e.target.value);
                      handleFilterChange();
                    }}
                    className="w-full"
                  />
                  <Input
                    type="time"
                    value={startTime}
                    onChange={(e) => {
                      setStartTime(e.target.value);
                      handleFilterChange();
                    }}
                    className="w-full"
                  />
                </div>
              </div>

              {/* End Date & Time */}
              <div className="space-y-2">
                <Label htmlFor="end-datetime">End Date & Time</Label>
                <div className="space-y-2">
                  <Input
                    type="date"
                    value={endDate}
                    onChange={(e) => {
                      setEndDate(e.target.value);
                      handleFilterChange();
                    }}
                    className="w-full"
                  />
                  <Input
                    type="time"
                    value={endTime}
                    onChange={(e) => {
                      setEndTime(e.target.value);
                      handleFilterChange();
                    }}
                    className="w-full"
                  />
                </div>
              </div>
            </div>

            {/* Filter Actions */}
            <div className="flex items-center justify-between pt-4 border-t">
              <div className="text-sm text-gray-600">
                {startDate && endDate && (
                  <span>
                    Filtering logs from {startDate} {startTime} to {endDate} {endTime}
                  </span>
                )}
              </div>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  onClick={() => {
                    setSelectedUser("all");
                    setSelectedBrand("all");
                    setStartDate("");
                    setEndDate("");
                    setStartTime("");
                    setEndTime("");
                    handleFilterChange();
                  }}
                >
                  Clear Filters
                </Button>
              </div>
            </div>
          </CardContent>
        )}
      </Card>

      {/* Log Entries */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Recent Log Entries
            {logsData && (
              <span className="text-sm text-gray-500 font-normal">
                ({logsData.total} total logs in last {selectedDays} days)
              </span>
            )}
          </CardTitle>
        </CardHeader>
        <CardContent>
          {logsLoading ? (
          <div className="space-y-3">
              {Array.from({ length: 5 }).map((_, index) => (
                <div key={index} className="p-4 border rounded-lg animate-pulse">
                <div className="flex items-start gap-3">
                    <div className="h-4 w-4 bg-gray-200 rounded"></div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                        <div className="h-5 w-16 bg-gray-200 rounded"></div>
                        <div className="h-4 w-24 bg-gray-200 rounded"></div>
                        <div className="h-4 w-32 bg-gray-200 rounded"></div>
                      </div>
                      <div className="h-4 w-full bg-gray-200 rounded mb-2"></div>
                      <div className="h-3 w-48 bg-gray-200 rounded"></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : logsData?.logs && logsData.logs.length > 0 ? (
            <>
              <div className="space-y-3">
                {logsData.logs.map((log) => (
                  <div key={log.id} className="p-4 border rounded-lg hover:bg-gray-50">
                    <div className="flex items-start gap-3">
                      {getLogIcon(log.action, log.status)}
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge className={getLogColor(log.action, log.status)}>
                            {getLogLevel(log.action, log.status)}
                          </Badge>
                          <span className="text-sm text-gray-600">{log.type || 'SYSTEM'}</span>
                          <span className="text-sm text-gray-600">•</span>
                          <span className="text-sm text-gray-600">{log.brand?.name || 'System'}</span>
                          <span className="text-sm text-gray-600">•</span>
                          <span className="text-sm text-gray-600">{formatTimestamp(log.createdAt)}</span>
                        </div>
                        <p className="text-gray-800 mb-2">{log.description || log.action}</p>
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                          <span>User: {log.user?.name || 'System'}</span>
                          {log.ipAddress && <span>IP: {log.ipAddress}</span>}
                          {log.timeResponse && <span>Response: {log.timeResponse}ms</span>}
                          {log.status && <span>Status: {log.status}</span>}
                      <Button size="sm" variant="ghost" className="text-xs">
                        View Details
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

              {/* Pagination */}
              {logsData.totalPages > 1 && (
                <div className="mt-6 flex items-center justify-between">
                  <div className="text-sm text-gray-600">
                    Showing {((currentPage - 1) * itemsPerPage) + 1}-{Math.min(currentPage * itemsPerPage, logsData.total)} of {logsData.total} logs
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
                      {Array.from({ length: Math.min(5, logsData.totalPages) }, (_, i) => {
                        const page = i + 1;
                        return (
                          <Button
                            key={page}
                            variant={currentPage === page ? "default" : "outline"}
                            size="sm"
                            onClick={() => setCurrentPage(page)}
                            className="w-10 h-10"
                          >
                            {page}
                          </Button>
                        );
                      })}
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setCurrentPage(currentPage + 1)}
                      disabled={currentPage === logsData.totalPages}
                    >
                      Next
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="text-center py-8">
              <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500 text-lg font-medium mb-2">No logs found</p>
              <p className="text-gray-400 text-sm">
                {searchTerm || selectedType !== "all" || selectedAction !== "all" 
                  ? "Try adjusting your search or filters"
                  : "No logs available for the selected time range"
                }
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Log Analysis */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Top Error Sources</CardTitle>
          </CardHeader>
          <CardContent>
            {!errorSourcesData ? (
            <div className="space-y-3">
                {Array.from({ length: 4 }).map((_, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="h-4 w-24 bg-gray-200 rounded animate-pulse"></div>
                    <div className="h-4 w-16 bg-gray-200 rounded animate-pulse"></div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Authentication</span>
                  <span className="text-sm font-semibold text-red-600">
                    {errorSourcesData.authentication} errors
                  </span>
              </div>
              <div className="flex items-center justify-between">
                  <span className="text-sm">API Calls</span>
                  <span className="text-sm font-semibold text-red-600">
                    {errorSourcesData.apiCalls} errors
                  </span>
              </div>
              <div className="flex items-center justify-between">
                  <span className="text-sm">System Events</span>
                  <span className="text-sm font-semibold text-red-600">
                    {errorSourcesData.systemEvents} errors
                  </span>
                </div>
                <div className="pt-2 border-t">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Total Errors</span>
                    <span className="text-sm font-bold text-red-700">
                      {errorSourcesData.totalErrors}
                    </span>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Response Time Trends</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm">API Calls</span>
                <span className="text-sm font-semibold">
                  {statsData?.avgResponseTime || "0s"} avg
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Authentication</span>
                <span className="text-sm font-semibold">
                  {errorSourcesData?.authentication > 0 ? "0.2s" : "0s"} avg
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">System Operations</span>
                <span className="text-sm font-semibold">
                  {errorSourcesData?.systemEvents > 0 ? "0.1s" : "0s"} avg
                </span>
              </div>
              <div className="pt-2 border-t">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Overall Performance</span>
                  <span className={`text-sm font-semibold ${
                    errorSourcesData?.totalErrors === 0 ? 'text-green-600' : 
                    errorSourcesData?.totalErrors < 5 ? 'text-yellow-600' : 'text-red-600'
                  }`}>
                    {errorSourcesData?.totalErrors === 0 ? 'Excellent' : 
                     errorSourcesData?.totalErrors < 5 ? 'Good' : 'Needs Attention'}
                  </span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}


