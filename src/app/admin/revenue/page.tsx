'use client'
import { api } from "@/trpc/react"
import { useEffect, useState, useCallback } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { DollarSign, CreditCard, TrendingUp, Users, Search, Download, Eye } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { Pagination } from "@/components/ui/pagination"

interface Transaction {
  id: string
  brand: string
  plan: string
  amount: number
  status: 'paid' | 'pending' | 'failed' | 'refunded'
  date: string
  paymentMethod: string
  invoiceId: string
}

export default function AdminRevenue() {
  const { toast } = useToast()
  const [searchTerm, setSearchTerm] = useState("")
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [planFilter, setPlanFilter] = useState<string>("all")
  const [currentPage, setCurrentPage] = useState(1)
  const [pageSize, setPageSize] = useState(5)
  const [selectedTransaction, setSelectedTransaction] = useState<Transaction | null>(null)

  const { data: revenueStats, isLoading: isLoadingRevenue } = api.billing.getRevenueStats.useQuery();
  const { data: transactionsData, isLoading: isLoadingTransactions } = api.billing.getTransactions.useQuery({
    search: debouncedSearchTerm,
    status: statusFilter,
    plan: planFilter,
    page: currentPage,
    limit: pageSize
  });

  // Export revenue query (disabled by default, only fetch when export button is clicked)
  const exportRevenueMutation = api.billing.exportRevenue.useQuery({
    search: debouncedSearchTerm,
    status: statusFilter,
    plan: planFilter
  }, {
    enabled: false,
    retry: 1,
    onError: (error) => {
      console.error('Export revenue error:', error);
      toast({
        title: "Export Error",
        description: error.message || "Failed to fetch export data",
        variant: "destructive",
      });
    }
  });

  // Use real data from API
  const filteredTransactions = transactionsData?.transactions || []
  const pagination = transactionsData?.pagination
  const totalRevenue = revenueStats?.totalRevenue || 0
  const monthlyGrowth = revenueStats?.monthlyGrowth || 0
  const totalPayingBrands = revenueStats?.payingBrands || 0
  const avgRevenue = revenueStats?.avgRevenuePerBrand || 0

  const handleUpdateTransactionStatus = (transactionId: string, newStatus: Transaction['status']) => {
    // In a real app, you would update the database here
    // For now, we'll just show a toast
    toast({
      title: "Transaction Updated",
      description: `Transaction status changed to ${newStatus}`,
    })
  }

  const handlePageChange = (page: number) => {
    setCurrentPage(page)
  }

  const handleSearchChange = (value: string) => {
    setSearchTerm(value)
    setCurrentPage(1) // Reset to first page when searching
  }

  // Debounce search term to avoid too many API calls
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm)
    }, 500)

    return () => clearTimeout(timer)
  }, [searchTerm])

  const handleStatusFilterChange = (value: string) => {
    setStatusFilter(value)
    setCurrentPage(1) // Reset to first page when filtering
  }

  const handlePlanFilterChange = (value: string) => {
    setPlanFilter(value)
    setCurrentPage(1) // Reset to first page when filtering
  }

  // Function untuk export revenue ke CSV
  const handleExportRevenue = async () => {
    try {
      // Trigger export query
      const result = await exportRevenueMutation.refetch();

      if (result.data?.transactions && result.data.transactions.length > 0) {
        // Convert to CSV
        const csvContent = convertToCSV(result.data.transactions);

        // Create and download file
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        const url = URL.createObjectURL(blob);
        link.setAttribute('href', url);
        link.setAttribute('download', `revenue-export-${new Date().toISOString().split('T')[0]}.csv`);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        // Show success message
        toast({
          title: "Export Successful",
          description: `Exported ${result.data.transactions.length} transactions to CSV`,
        });
      } else {
        // Show no data message
        toast({
          title: "No Data to Export",
          description: "No transactions found with current filters",
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error('Error exporting revenue:', error);
      toast({
        title: "Export Failed",
        description: "An error occurred while exporting revenue data",
        variant: "destructive",
      });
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

  const getStatusColor = (status: Transaction['status']) => {
    switch (status) {
      case 'paid': return 'bg-green-100 text-green-800'
      case 'pending': return 'bg-yellow-100 text-yellow-800'
      case 'failed': return 'bg-red-100 text-red-800'
      case 'refunded': return 'bg-gray-100 text-gray-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-800 dark:text-amber-50">Billing & Revenue Management</h1>
          <p className="text-gray-600 mt-2 dark:text-amber-50">Monitor revenue, track payments and manage financial transactions</p>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            onClick={handleExportRevenue}
            disabled={exportRevenueMutation.isFetching}
          >
            <Download className="h-4 w-4 mr-2" />
            {exportRevenueMutation.isFetching ? 'Exporting...' : 'Export Revenue'}
          </Button>
        </div>
      </div>

      {/* Revenue Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {isLoadingRevenue ? (
          // Loading skeleton
          Array.from({ length: 4 }).map((_, i) => (
            <Card key={i}>
              <CardContent className="pt-6">
                <div className="flex items-center gap-2">
                  <div className="h-5 w-5 bg-gray-300 rounded animate-pulse" />
                  <div className="flex-1">
                    <div className="h-6 w-20 bg-gray-300 rounded animate-pulse mb-1" />
                    <div className="h-4 w-16 bg-gray-200 rounded animate-pulse" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        ) : (
          <>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <DollarSign className="h-5 w-5 text-green-600" />
              <div>
                <p className="text-2xl font-bold text-green-600">${totalRevenue.toLocaleString()}</p>
                    <p className="text-sm text-gray-600">Total Revenue</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-blue-600" />
              <div>
                <p className="text-2xl font-bold text-blue-600">+{monthlyGrowth}%</p>
                <p className="text-sm text-gray-600">Growth Rate</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <Users className="h-5 w-5 text-purple-600" />
              <div>
                <p className="text-2xl font-bold text-purple-600">{totalPayingBrands}</p>
                <p className="text-sm text-gray-600">Paying Brands</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <CreditCard className="h-5 w-5 text-orange-600" />
              <div>
                    <p className="text-2xl font-bold text-orange-600">${avgRevenue.toLocaleString()}</p>
                    <p className="text-sm text-gray-600">Avg. Revenue per Brand</p>
              </div>
            </div>
          </CardContent>
        </Card>
          </>
        )}
      </div>

      {/* Transactions */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Recent Transactions</CardTitle>
              {pagination && (
                <p className="text-sm text-muted-foreground mt-1">
                  Showing {((pagination.page - 1) * pagination.limit) + 1} to {Math.min(pagination.page * pagination.limit, pagination.totalCount)} of {pagination.totalCount} transactions
                </p>
              )}
            </div>
            <div className="flex gap-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Search transactions..."
                  className="pl-10 w-64"
                  value={searchTerm}
                  onChange={(e) => handleSearchChange(e.target.value)}
                />
              </div>
              <Select value={statusFilter} onValueChange={handleStatusFilterChange}>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="paid">Paid</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="failed">Failed</SelectItem>
                  <SelectItem value="refunded">Refunded</SelectItem>
                </SelectContent>
              </Select>
              <Select value={planFilter} onValueChange={handlePlanFilterChange}>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Plan" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Plans</SelectItem>
                  <SelectItem value="freemium">Freemium</SelectItem>
                  <SelectItem value="mix'nmatch">Mix'nMatch</SelectItem>
                  <SelectItem value="basic paid">Basic Paid</SelectItem>
                  <SelectItem value="skin analysis & simulation">Skin Analysis & Simulation</SelectItem>
                  <SelectItem value="skin analysis & simulation half annual">Skin Analysis & Simulation Half Annual</SelectItem>
                  <SelectItem value="annual premium">Annual Premium</SelectItem>
                </SelectContent>
              </Select>
              <Select value={pageSize.toString()} onValueChange={(value) => {
                setPageSize(Number(value))
                setCurrentPage(1) // Reset to first page when changing page size
              }}>
                <SelectTrigger className="w-24">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="5">5</SelectItem>
                  <SelectItem value="10">10</SelectItem>
                  <SelectItem value="20">20</SelectItem>
                  <SelectItem value="50">50</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>

        {/* Export Info */}
        {transactionsData && (
          <div className="px-6 py-3 bg-gray-50 border-b">
            <div className="text-sm text-gray-600 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span>📊</span>
                <span>Export {transactionsData.pagination.totalCount} transactions with current filters</span>
              </div>
              <div className="text-xs text-gray-500">
                Search: "{searchTerm || 'All'}" • Status: {statusFilter === 'all' ? 'All' : statusFilter} • Plan: {planFilter === 'all' ? 'All' : planFilter}
              </div>
            </div>
          </div>
        )}

        <CardContent>
          <div className="space-y-3">
            {isLoadingTransactions ? (
              // Loading skeleton for transactions
              Array.from({ length: pageSize }).map((_, i) => (
                <div key={i} className="flex items-center justify-between p-3 border rounded-lg animate-pulse">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gray-300 rounded-lg" />
                    <div className="space-y-2">
                      <div className="h-4 w-32 bg-gray-300 rounded" />
                      <div className="h-3 w-24 bg-gray-200 rounded" />
                      <div className="h-3 w-20 bg-gray-200 rounded" />
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-end space-y-2">
                      <div className="h-4 w-16 bg-gray-300 rounded" />
                      <div className="h-3 w-20 bg-gray-200 rounded" />
                      <div className="h-3 w-16 bg-gray-200 rounded" />
                    </div>
                    <div className="h-6 w-16 bg-gray-300 rounded" />
                    <div className="h-8 w-8 bg-gray-300 rounded" />
                  </div>
                </div>
              ))
            ) : filteredTransactions.length > 0 ? (
              filteredTransactions.map((transaction) => (
              <div key={transaction.id} className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-purple-500 rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold text-sm">{transaction.brand.charAt(0)}</span>
                  </div>
                  <div>
                    <p className="font-medium">{transaction.brand}</p>
                    <p className="text-sm text-gray-600">{transaction.plan} Plan</p>
                    <p className="text-xs text-gray-500">{transaction.paymentMethod}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-end">
                    <p className="font-bold">${transaction.amount.toLocaleString()}</p>
                    <p className="text-sm text-gray-600">{transaction.date}</p>
                    <p className="text-xs text-gray-500">{transaction.invoiceId}</p>
                  </div>
                  <Badge className={getStatusColor(transaction.status)}>
                    {transaction.status}
                  </Badge>
                  <div className="flex gap-1">
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button variant="ghost" size="sm" onClick={() => setSelectedTransaction(transaction)}>
                          <Eye className="h-4 w-4" />
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-h-[90vh] overflow-y-auto">
                        <DialogHeader>
                          <DialogTitle>Transaction Details</DialogTitle>
                        </DialogHeader>
                        {selectedTransaction && (
                          <div className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <Label>Brand</Label>
                                <p className="font-medium">{selectedTransaction.brand}</p>
                              </div>
                              <div>
                                <Label>Plan</Label>
                                <p className="font-medium">{selectedTransaction.plan}</p>
                              </div>
                              <div>
                                <Label>Amount</Label>
                                <p className="font-medium">${selectedTransaction.amount.toLocaleString()}</p>
                              </div>
                              <div>
                                <Label>Date</Label>
                                <p className="font-medium">{selectedTransaction.date}</p>
                              </div>
                              <div>
                                <Label>Payment Method</Label>
                                <p className="font-medium">{selectedTransaction.paymentMethod}</p>
                              </div>
                              <div>
                                <Label>Invoice ID</Label>
                                <p className="font-medium">{selectedTransaction.invoiceId}</p>
                              </div>
                            </div>
                            <div>
                              <Label>Update Status</Label>
                              <div className="flex gap-2 mt-2">
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => handleUpdateTransactionStatus(selectedTransaction.id, 'paid')}
                                >
                                  Mark Paid
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => handleUpdateTransactionStatus(selectedTransaction.id, 'failed')}
                                >
                                  Mark Failed
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => handleUpdateTransactionStatus(selectedTransaction.id, 'refunded')}
                                >
                                  Refund
                                </Button>
                              </div>
                            </div>
                          </div>
                        )}
                      </DialogContent>
                    </Dialog>
                  </div>
                </div>
              </div>
              ))
            ) : (
            <div className="text-center py-8 text-gray-500">
                {isLoadingTransactions ? `Loading transactions... (Page ${currentPage})` : 'No transactions found matching your criteria.'}
            </div>
          )}
          </div>

          {/* Pagination */}
          {pagination && pagination.totalPages > 1 && (
            <div className="border-t pt-4">
              <Pagination
                currentPage={pagination.page}
                totalPages={pagination.totalPages}
                totalCount={pagination.totalCount}
                limit={pagination.limit}
                onPageChange={handlePageChange}
              />
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
