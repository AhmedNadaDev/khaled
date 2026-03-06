'use client'
import { useState, useMemo, useEffect, useRef, useCallback } from "react"
import { MessageCircle, Book, Mail, AlertTriangle, Clock, CheckCircle, User, Building2, Loader2, MessageSquare, Send, Search, Filter, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Skeleton } from "@/components/ui/skeleton"
import { api } from "@/trpc/react"
import { formatDistanceToNow } from "date-fns"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogTrigger, DialogClose } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"

export default function Support() {
  // Pindahkan ke paling atas
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  const [currentPage, setCurrentPage] = useState(1);
  const [pageLimit] = useState(5);
  const [statusFilter, setStatusFilter] = useState<"OPEN"|"IN_PROGRESS"|"ANSWERED"|"CLOSED"|"">("");
  const [priorityFilter, setPriorityFilter] = useState<"CRITICAL"|"HIGH"|"MEDIUM"|"LOW"|"">("");
  const [dateFromFilter, setDateFromFilter] = useState<string>("");
  const [dateToFilter, setDateToFilter] = useState<string>("");
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [isFiltering, setIsFiltering] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form, setForm] = useState<{ userId: string; subject: string; priority: "CRITICAL"|"HIGH"|"MEDIUM"|"LOW"; category: "TECHNICAL"|"BILLING"|"INTEGRATION"|"AI_PERFORMANCE"|"FEATURE_REQUEST"|"OTHER"; message: string; }>(
    { userId: "", subject: "", priority: "MEDIUM", category: "OTHER", message: "" }
  );
  const [formError, setFormError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const utils = api.useUtils?.();

  // Tambahkan deklarasi viewTicketId dan modal terkait di sini
  const [viewTicketId, setViewTicketId] = useState<string|null>(null);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState<string>("");
  const [showArchived, setShowArchived] = useState(false);

  // Debounced search effect
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 300);
    return () => clearTimeout(timer);
  }, [search]);

  const { data: ticketsData, isLoading } = api.support_ticket.getAllTickets.useQuery({
    page: currentPage,
    limit: pageLimit,
    status: statusFilter || undefined,
    priority: priorityFilter || undefined,
    dateFrom: dateFromFilter || undefined,
    dateTo: dateToFilter || undefined,
    search: debouncedSearch || undefined,
    archived: showArchived ? true : false,
  });

  const tickets = ticketsData?.tickets ?? [];
  const pagination = ticketsData?.pagination;
  const { data: avgResponseData } = api.support_ticket.getAverageResponseTime.useQuery();
  const { data: ticketStats } = api.support_ticket.getTicketStats.useQuery({
    archived: showArchived ? true : false,
  });
  const { data: users = [], isLoading: isLoadingUsers } = api.auth.getUsers.useQuery();

  // Query untuk unread tickets count
  const { data: unreadCount } = api.support_ticket.getUnreadTicketsCount.useQuery();

  // Mutation untuk mark ticket as read
  const markAsReadMutation = api.support_ticket.markTicketAsRead.useMutation({
    onSuccess: () => {
      void utils?.support_ticket.getAllTickets.invalidate();
      void utils?.support_ticket.getTicketStats.invalidate();
      void utils?.support_ticket.getUnreadTicketsCount.invalidate();
    },
  });

  // Tambahkan createTicket mutation
  const createTicket = api.support_ticket.createTicket.useMutation({
    onSuccess: () => {
      setIsModalOpen(false);
      setForm({ userId: "", subject: "", priority: "MEDIUM" as const, category: "OTHER" as const, message: "" });
      setFormError("");
      void utils?.support_ticket.getAllTickets.invalidate();
      void utils?.support_ticket.getTicketStats.invalidate();
      void utils?.support_ticket.getUnreadTicketsCount.invalidate();
    },
    onError: (err) => {
      setFormError(err.message ?? "Failed to create ticket");
    },
  });

  // Tambahkan state dan mutation untuk respond ticket
  const [respondTicketId, setRespondTicketId] = useState<string|null>(null);
  const [isRespondModalOpen, setIsRespondModalOpen] = useState(false);
  const [newMessage, setNewMessage] = useState("");
  const [isSendingMessage, setIsSendingMessage] = useState(false);
  const [attachment, setAttachment] = useState<File|null>(null);
  const [attachmentPreview, setAttachmentPreview] = useState<string|null>(null);

  const respondTicketQuery = api.support_ticket.getTicketById.useQuery(
    { id: respondTicketId! },
    { enabled: !!respondTicketId && isRespondModalOpen }
  );

  const addMessageMutation = api.support_ticket.addMessage.useMutation({
    onSuccess: () => {
      setNewMessage("");
      void respondTicketQuery.refetch();
      void utils?.support_ticket.getAllTickets.invalidate();
      void utils?.support_ticket.getTicketStats.invalidate();
      void utils?.support_ticket.getUnreadTicketsCount.invalidate();
    },
    onError: (err) => {
      alert(err.message || "Failed to send message");
    },
  });

  // Handle file input change
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setAttachment(file);
    if (file && file.type.startsWith('image/')) {
      setAttachmentPreview(URL.createObjectURL(file));
    } else {
      setAttachmentPreview(null);
    }
  };

  // Update handleSendMessage
  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if ((!newMessage.trim() && !attachment) || !respondTicketId) return;
    setIsSendingMessage(true);
    let attachmentUrl: string | undefined = undefined;
    if (attachment) {
      const formData = new FormData();
      formData.append('file', attachment);
      formData.append('ticketId', respondTicketId);
      const res = await fetch('/api/upload-support-attachment', {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();
      if (data.url) {
        attachmentUrl = data.url;
      }
    }
    await addMessageMutation.mutateAsync({
      ticketId: respondTicketId,
      message: newMessage.trim() || "Attachment",
      senderType: "ADMIN",
      attachmentUrl,
    });
    setIsSendingMessage(false);
    setNewMessage("");
    setAttachment(null);
    setAttachmentPreview(null);
  };

  // viewTicketQuery dan updateStatusMutation tetap di bawah deklarasi state terkait
  const viewTicketQuery = api.support_ticket.getTicketById.useQuery(
    { id: viewTicketId! },
    { enabled: !!viewTicketId && isViewModalOpen }
  );
  const updateStatusMutation = api.support_ticket.updateTicketStatus.useMutation({
    onSuccess: () => {
      void utils?.support_ticket.getAllTickets.invalidate();
      void utils?.support_ticket.getTicketStats.invalidate();
      void viewTicketQuery.refetch();
      // Tutup modal setelah berhasil update
      setIsViewModalOpen(false);
      setViewTicketId(null);
    },
  });

  const archiveTicketMutation = api.support_ticket.archiveTicket.useMutation({
    onSuccess: () => {
      void utils?.support_ticket.getAllTickets.invalidate();
      void utils?.support_ticket.getTicketStats.invalidate();
      void utils?.support_ticket.getUnreadTicketsCount.invalidate();
    },
  });
  const unarchiveTicketMutation = api.support_ticket.unarchiveTicket.useMutation({
    onSuccess: () => {
      void utils?.support_ticket.getAllTickets.invalidate();
      void utils?.support_ticket.getTicketStats.invalidate();
      void utils?.support_ticket.getUnreadTicketsCount.invalidate();
    },
  });

  // Reset page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [statusFilter, priorityFilter, dateFromFilter, dateToFilter, debouncedSearch]);

  // Tambahkan deklarasi hasActiveFilters sebelum return
  const hasActiveFilters = !!statusFilter || !!priorityFilter || !!dateFromFilter || !!dateToFilter || !!debouncedSearch;

  // Tambahkan fungsi handleSubmit sebelum return
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");
    if (!form.userId || !form.subject) {
      setFormError("User and subject are required");
      return;
    }
    setIsSubmitting(true);
    await createTicket.mutateAsync(form);
    setIsSubmitting(false);
  };

  // Tambahkan fungsi handleClearFilters
  const handleClearFilters = () => {
    setStatusFilter("");
    setPriorityFilter("");
    setDateFromFilter("");
    setDateToFilter("");
    setSearch("");
    setCurrentPage(1);
  };

  // Tambahkan fungsi getPriorityColor
  const getPriorityColor = (priority: string) => {
    switch(priority.toLowerCase()) {
      case 'critical': return 'bg-red-100 text-red-800 border-red-200'
      case 'high': return 'bg-orange-100 text-orange-800 border-orange-200'
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200'
      case 'low': return 'bg-green-100 text-green-800 border-green-200'
      default: return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  // Tambahkan fungsi getStatusColor
  const getStatusColor = (status: string) => {
    switch(status.toLowerCase()) {
      case 'open': return 'bg-blue-100 text-blue-800'
      case 'in_progress': return 'bg-yellow-100 text-yellow-800'
      case 'answered': return 'bg-green-100 text-green-800'
      case 'closed': return 'bg-gray-100 text-gray-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  // Fungsi untuk menandai tiket sebagai sudah dibaca
  const handleOpenViewModal = async (ticketId: string) => {
    setViewTicketId(ticketId);
    // Ambil data ticket dari tickets (jika sudah ada di cache) atau biarkan query jalan
    const ticket = tickets.find(t => t.id === ticketId);
    if (ticket) {
      setSelectedStatus(ticket.status);
    } else {
      setSelectedStatus("");
    }
    setIsViewModalOpen(true);
    // Mark ticket as read when admin opens it
    await markAsReadMutation.mutateAsync({
      ticketId,
      readerType: "ADMIN",
    });
  };

  const handleOpenRespondModal = async (ticketId: string) => {
    setRespondTicketId(ticketId);
    setIsRespondModalOpen(true);
    // Mark ticket as read when admin opens it
    await markAsReadMutation.mutateAsync({
      ticketId,
      readerType: "ADMIN",
    });
  };

  // Pisahkan tickets menjadi active dan archived
  const activeTickets = tickets.filter(t => !t.archived);
  const archivedTickets = tickets.filter(t => t.archived);

  // Tambahkan useEffect untuk update selectedStatus jika data ticket detail sudah didapat dari query
  useEffect(() => {
    if (isViewModalOpen && viewTicketQuery.data?.status) {
      setSelectedStatus(viewTicketQuery.data.status);
    }

  }, [viewTicketQuery.data?.status, isViewModalOpen]);

  // Pada form create ticket, filter users yang role-nya BRAND_MANAGER
  const brandManagerUsers = users.filter(u => u.role === 'BRAND_MANAGER');

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-800">Client Support Center</h1>
        <p className="text-gray-600 mt-2">Manage and resolve brand client complaints and issues</p>
      </div>

      {/* Support Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center">
                <MessageCircle className="h-6 w-6 text-white" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-800">{ticketStats?.byStatus?.OPEN ?? 0}</p>
                <p className="text-sm text-gray-600">Open Tickets</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-yellow-500 rounded-lg flex items-center justify-center">
                <Clock className="h-6 w-6 text-white" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-800">
                  {avgResponseData?.averageHours ? `${avgResponseData.averageHours}h` : '0h'}
                </p>
                <p className="text-sm text-gray-600">Avg Response</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center">
                <CheckCircle className="h-6 w-6 text-white" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-800">{ticketStats?.resolvedToday || 0}</p>
                <p className="text-sm text-gray-600">Resolved Today</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-red-500 rounded-lg flex items-center justify-center">
                <AlertTriangle className="h-6 w-6 text-white" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-800">{ticketStats?.byPriority?.CRITICAL || 0}</p>
                <p className="text-sm text-gray-600">Critical Issues</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-3">
          {/* Support Tickets */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  Client Support Tickets
                  {unreadCount && unreadCount.unreadTickets > 0 && (
                    <Badge variant="destructive" className="text-xs">
                      {unreadCount.unreadTickets} new
                    </Badge>
                  )}
                </CardTitle>
                <div className="flex items-center gap-2">
                  {/* Search Input */}
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      placeholder="Search tickets..."
                      className="w-64 pl-10 pr-4"
                      value={search}
                      onChange={e => setSearch(e.target.value)}
                    />
                    {search && (
                      <button
                        onClick={() => setSearch("")}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 hover:text-gray-600"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    )}
                  </div>

                  {/* Filter Popover */}
                  <Popover open={isFilterOpen} onOpenChange={setIsFilterOpen}>
                    <PopoverTrigger asChild>
                      <Button variant="outline" className="flex items-center gap-2">
                        <Filter className="h-4 w-4" />
                        Filter
                        {hasActiveFilters && (
                          <Badge variant="secondary" className="h-5 w-5 p-0 text-xs">
                            {[statusFilter, priorityFilter, dateFromFilter, dateToFilter, debouncedSearch].filter(Boolean).length}
                          </Badge>
                        )}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-80" align="end">
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <h4 className="font-medium">Filter Tickets</h4>
                          {hasActiveFilters && (
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => {
                                handleClearFilters();
                                setIsFilterOpen(false);
                              }}
                              className="h-6 px-2 text-xs"
                            >
                              Clear All
                            </Button>
                          )}
                        </div>

                        {/* Status Filter */}
                        <div className="space-y-2">
                          <Label className="text-sm font-medium">Status</Label>
                          <Select value={statusFilter} onValueChange={(value) => setStatusFilter(value as "OPEN"|"IN_PROGRESS"|"ANSWERED"|"CLOSED"|"")}>
                            <SelectTrigger>
                              <SelectValue placeholder="All statuses" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="OPEN">Open</SelectItem>
                              <SelectItem value="IN_PROGRESS">In Progress</SelectItem>
                              <SelectItem value="ANSWERED">Answered</SelectItem>
                              <SelectItem value="CLOSED">Closed</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        {/* Priority Filter */}
                        <div className="space-y-2">
                          <Label className="text-sm font-medium">Priority</Label>
                          <Select value={priorityFilter} onValueChange={(value) => setPriorityFilter(value as "CRITICAL"|"HIGH"|"MEDIUM"|"LOW"|"")}>
                            <SelectTrigger>
                              <SelectValue placeholder="All priorities" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="CRITICAL">Critical</SelectItem>
                              <SelectItem value="HIGH">High</SelectItem>
                              <SelectItem value="MEDIUM">Medium</SelectItem>
                              <SelectItem value="LOW">Low</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        {/* Date Range Filter */}
                        <div className="space-y-2">
                          <Label className="text-sm font-medium">Date Range</Label>
                          <div className="grid grid-cols-2 gap-2">
                            <div>
                              <Label className="text-xs text-gray-500">From Date</Label>
                              <Input
                                type="date"
                                value={dateFromFilter.split('T')[0] || ''}
                                onChange={(e) => {
                                  const time = dateFromFilter.split('T')[1] || '00:00';
                                  setDateFromFilter(`${e.target.value}T${time}`);
                                }}
                                className="h-8 text-xs"
                              />
                            </div>
                            <div>
                              <Label className="text-xs text-gray-500">From Time</Label>
                              <Input
                                type="time"
                                value={dateFromFilter.split('T')[1] || '00:00'}
                                onChange={(e) => {
                                  const date = dateFromFilter.split('T')[0] || '';
                                  setDateFromFilter(`${date}T${e.target.value}`);
                                }}
                                className="h-8 text-xs"
                              />
                            </div>
                          </div>
                          <div className="grid grid-cols-2 gap-2">
                            <div>
                              <Label className="text-xs text-gray-500">To Date</Label>
                              <Input
                                type="date"
                                value={dateToFilter.split('T')[0] || ''}
                                onChange={(e) => {
                                  const time = dateToFilter.split('T')[1] || '23:59';
                                  setDateToFilter(`${e.target.value}T${time}`);
                                }}
                                className="h-8 text-xs"
                              />
                            </div>
                            <div>
                              <Label className="text-xs text-gray-500">To Time</Label>
                              <Input
                                type="time"
                                value={dateToFilter.split('T')[1] || '23:59'}
                                onChange={(e) => {
                                  const date = dateToFilter.split('T')[0] || '';
                                  setDateToFilter(`${date}T${e.target.value}`);
                                }}
                                className="h-8 text-xs"
                              />
                            </div>
                          </div>
                        </div>

                        {/* Apply Filters */}
                        <div className="flex gap-2 pt-2">
                          <Button
                            size="sm"
                            className="flex-1"
                            onClick={() => {
                              setIsFilterOpen(false);
                              setCurrentPage(1);
                            }}
                          >
                            Apply Filters
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setIsFilterOpen(false)}
                          >
                            Cancel
                          </Button>
                        </div>
                      </div>
                    </PopoverContent>
                  </Popover>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {(isLoading || isFiltering) ? (
                  Array.from({ length: 4 }).map((_, i) => (
                    <div key={i} className="border rounded-lg p-4 hover:bg-gray-50">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <Skeleton className="h-4 w-24" />
                            <Skeleton className="h-4 w-16" />
                            <Skeleton className="h-4 w-16" />
                            <Skeleton className="h-4 w-20" />
                          </div>
                          <Skeleton className="h-5 w-48 mb-2" />
                          <div className="flex items-center gap-4 text-sm text-gray-600">
                            <Skeleton className="h-4 w-32" />
                            <Skeleton className="h-4 w-24" />
                            <Skeleton className="h-4 w-20" />
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Skeleton className="h-8 w-16" />
                          <Skeleton className="h-8 w-20" />
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <>
                    <div className="flex gap-2 mb-4">
                      <Button variant={showArchived ? "outline" : "default"} onClick={() => setShowArchived(false)}>Active Tickets</Button>
                      <Button variant={showArchived ? "default" : "outline"} onClick={() => setShowArchived(true)}>Archived Tickets</Button>
                    </div>
                    {showArchived ? (
                      tickets.length === 0 ? (
                        <div className="text-center text-gray-500 py-8">No archived tickets.</div>
                      ) : (
                        tickets.map((ticket) => (
                          <div key={ticket.id} className="border rounded-lg p-4 hover:bg-gray-50">
                            <div className="flex items-start justify-between">
                              <div className="flex-1">
                                <div className="flex items-center gap-3 mb-2">
                                  <span className="font-mono text-sm font-medium">{ticket.id.slice(0,8).toUpperCase()}</span>
                                  <Badge className={getPriorityColor(ticket.priority)}>
                                    {ticket.priority.toLowerCase()}
                                  </Badge>
                                  <Badge className={getStatusColor(ticket.status)}>
                                    {ticket.status.toLowerCase().replace('_',' ')}
                                  </Badge>
                                  <span className="text-sm text-gray-500">{ticket.category.replace('_',' ')}</span>
                                </div>
                                <h4 className="font-medium text-gray-800 mb-2">{ticket.subject}</h4>
                                <div className="flex items-center gap-4 text-sm text-gray-600">
                                  <span className="flex items-center gap-1">
                                    <Building2 className="h-4 w-4" />
                                    {ticket.user?.brand?.name || '-'}
                                  </span>
                                  <span className="flex items-center gap-1">
                                    <User className="h-4 w-4" />
                                    {ticket.user?.name || '-'}
                                  </span>
                                  <span className="flex items-center gap-1">
                                    <Clock className="h-4 w-4" />
                                    {formatDistanceToNow(new Date(ticket.createdAt), { addSuffix: true })}
                                  </span>
                                </div>
                              </div>
                              <div className="flex flex-col gap-2 items-end">
                                <Button size="sm" variant="outline" onClick={() => handleOpenViewModal(ticket.id)}>
                                  View
                                </Button>
                                <Button
                                  size="sm"
                                  variant="default"
                                  onClick={() => unarchiveTicketMutation.mutate({ id: ticket.id })}
                                >
                                  Unarchive
                                </Button>
                              </div>
                            </div>
                          </div>
                        ))
                      )
                    ) : (
                      tickets.length === 0 ? (
                        <div className="text-center text-gray-500 py-8">No tickets found.</div>
                      ) : (
                        tickets.map((ticket) => (
                          <div key={ticket.id} className="border rounded-lg p-4 hover:bg-gray-50">
                            <div className="flex items-start justify-between">
                              <div className="flex-1">
                                <div className="flex items-center gap-3 mb-2">
                                  <span className="font-mono text-sm font-medium">{ticket.id.slice(0,8).toUpperCase()}</span>
                                  <Badge className={getPriorityColor(ticket.priority)}>
                                    {ticket.priority.toLowerCase()}
                                  </Badge>
                                  <Badge className={getStatusColor(ticket.status)}>
                                    {ticket.status.toLowerCase().replace('_',' ')}
                                  </Badge>
                                  <span className="text-sm text-gray-500">{ticket.category.replace('_',' ')}</span>
                                </div>
                                <h4 className="font-medium text-gray-800 mb-2">{ticket.subject}</h4>
                                <div className="flex items-center gap-4 text-sm text-gray-600">
                                  <span className="flex items-center gap-1">
                                    <Building2 className="h-4 w-4" />
                                    {ticket.user?.brand?.name || '-'}
                                  </span>
                                  <span className="flex items-center gap-1">
                                    <User className="h-4 w-4" />
                                    {ticket.user?.name || '-'}
                                  </span>
                                  <span className="flex items-center gap-1">
                                    <Clock className="h-4 w-4" />
                                    {formatDistanceToNow(new Date(ticket.createdAt), { addSuffix: true })}
                                  </span>
                                </div>
                              </div>
                              <div className="flex items-center gap-2">
                                <Button size="sm" variant="outline" onClick={() => handleOpenViewModal(ticket.id)}>
                                  View
                                </Button>
                                {ticket.status !== 'CLOSED' && (
                                  <Button size="sm" className="bg-blue-600 hover:bg-blue-700" onClick={() => handleOpenRespondModal(ticket.id)}>
                                    Respond
                                  </Button>
                                )}
                                <Button
                                  size="sm"
                                  variant="destructive"
                                  className="text-white"
                                  onClick={() => archiveTicketMutation.mutate({ id: ticket.id })}
                                >
                                  Archive
                                </Button>
                              </div>
                            </div>
                          </div>
                        ))
                      )
                    )}

                    {/* Pagination */}
                    {pagination && pagination.totalPages > 1 && (
                      <div className="flex items-center justify-between pt-4 border-t">
                        <div className="text-sm text-gray-600">
                          Showing {((currentPage - 1) * pageLimit) + 1} to {Math.min(currentPage * pageLimit, pagination.totalCount)} of {pagination.totalCount} tickets
                          {hasActiveFilters && (
                            <span className="ml-2 text-blue-600">
                              (filtered)
                            </span>
                          )}
                        </div>
                      <div className="flex items-center gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setCurrentPage(currentPage - 1)}
                            disabled={!pagination.hasPrev}
                          >
                            Previous
                          </Button>
                          <div className="flex items-center gap-1">
                            {Array.from({ length: Math.min(5, pagination.totalPages) }, (_, i) => {
                              const pageNum = i + 1;
                              return (
                                <Button
                                  key={pageNum}
                                  variant={currentPage === pageNum ? "default" : "outline"}
                                  size="sm"
                                  onClick={() => setCurrentPage(pageNum)}
                                  className="w-8 h-8 p-0"
                                >
                                  {pageNum}
                                </Button>
                              );
                            })}
                          </div>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setCurrentPage(currentPage + 1)}
                            disabled={!pagination.hasNext}
                          >
                            Next
                          </Button>
                        </div>
                      </div>
                    )}
                  </>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
        <div className="space-y-6">
          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageCircle className="h-5 w-5 text-blue-600" />
                Quick Actions
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button className="w-full bg-blue-600 hover:bg-blue-700" onClick={() => setIsModalOpen(true)}>
                Create New Ticket
              </Button>
              <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Create New Ticket</DialogTitle>
                  </DialogHeader>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <Label>User</Label>
                      <Select value={form.userId} onValueChange={v => setForm(f => ({ ...f, userId: v }))}>
                        <SelectTrigger className="w-full" disabled={isLoadingUsers}>
                          <SelectValue placeholder={isLoadingUsers ? "Loading..." : "Select user"} />
                        </SelectTrigger>
                        <SelectContent>
                          {brandManagerUsers.map((user) => (
                            <SelectItem key={user.id} value={user.id}>
                              {user.name} ({user.email})
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label>Subject</Label>
                      <Input value={form.subject} onChange={e => setForm(f => ({ ...f, subject: e.target.value }))} required maxLength={100} />
                    </div>
                    <div className="flex gap-2">
                      <div className="flex-1">
                        <Label>Priority</Label>
                        <Select value={form.priority} onValueChange={(v) => setForm(f => ({ ...f, priority: v as "CRITICAL"|"HIGH"|"MEDIUM"|"LOW" }))}>
                          <SelectTrigger className="w-full">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="CRITICAL">Critical</SelectItem>
                            <SelectItem value="HIGH">High</SelectItem>
                            <SelectItem value="MEDIUM">Medium</SelectItem>
                            <SelectItem value="LOW">Low</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="flex-1">
                        <Label>Category</Label>
                        <Select value={form.category} onValueChange={(v) => setForm(f => ({ ...f, category: v as "TECHNICAL"|"BILLING"|"INTEGRATION"|"AI_PERFORMANCE"|"FEATURE_REQUEST"|"OTHER" }))}>
                          <SelectTrigger className="w-full">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="TECHNICAL">Technical</SelectItem>
                            <SelectItem value="BILLING">Billing</SelectItem>
                            <SelectItem value="INTEGRATION">Integration</SelectItem>
                            <SelectItem value="AI_PERFORMANCE">AI Performance</SelectItem>
                            <SelectItem value="FEATURE_REQUEST">Feature Request</SelectItem>
                            <SelectItem value="OTHER">Other</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div>
                      <Label>Message (optional)</Label>
                      <Textarea value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))} maxLength={500} />
                    </div>
                    {formError && <div className="text-red-600 text-sm">{formError}</div>}
                    <DialogFooter>
                      <Button type="submit" className="bg-blue-600 hover:bg-blue-700 w-full" disabled={isSubmitting}>
                        {isSubmitting ? "Creating..." : "Create Ticket"}
                      </Button>
                    </DialogFooter>
                  </form>
                </DialogContent>
              </Dialog>
              <Button variant="outline" className="w-full">
                Escalate to Engineering
              </Button>
              <Button variant="outline" className="w-full">
                Send Broadcast Update
              </Button>
            </CardContent>
          </Card>
          {/* Documentation */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Book className="h-5 w-5 text-blue-600" />
                Support Resources
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <a href="#" className="block p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <p className="font-medium">Troubleshooting Guide</p>
                  <p className="text-sm text-gray-600">Common client issues</p>
                </a>
                <a href="#" className="block p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <p className="font-medium">Escalation Procedures</p>
                  <p className="text-sm text-gray-600">When to escalate issues</p>
                </a>
                <a href="#" className="block p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <p className="font-medium">Response Templates</p>
                  <p className="text-sm text-gray-600">Standard reply formats</p>
                </a>
              </div>
            </CardContent>
          </Card>
          {/* Emergency Contacts */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Mail className="h-5 w-5 text-blue-600" />
                Emergency Contacts
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span>Support Email</span>
                  <span className="font-mono text-sm">support@novagates.com</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Phone</span>
                  <span className="font-mono text-sm">+62 812-3456-7890</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
      {/* Modal View Ticket */}
      <Dialog open={isViewModalOpen} onOpenChange={open => { setIsViewModalOpen(open); if (!open) setViewTicketId(null); }}>
        <DialogContent className="max-w-4xl w-full h-auto max-h-[90vh] p-8 overflow-y-auto">
          <DialogHeader className="border-b pb-4">
            <DialogTitle className="flex items-center gap-2 text-xl font-semibold">
              <MessageSquare className="h-5 w-5 text-blue-600" />
              Ticket Details
            </DialogTitle>
          </DialogHeader>
          {viewTicketQuery.isLoading ? (
            <div className="flex items-center justify-center py-16">
              <Loader2 className="animate-spin w-8 h-8 text-gray-500" />
            </div>
          ) : viewTicketQuery.data ? (
            <div className="flex flex-col h-full space-y-6">
              {/* Compact Header */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="bg-blue-50 px-3 py-1.5 rounded-lg border">
                    <span className="font-mono text-sm font-semibold text-blue-700">
                      #{viewTicketQuery.data?.id.slice(0,8).toUpperCase() ?? ""}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge className={getPriorityColor(viewTicketQuery.data?.priority ?? "")}>
                      {viewTicketQuery.data?.priority?.toLowerCase() ?? ""}
                    </Badge>
                    <Badge className={getStatusColor(viewTicketQuery.data?.status ?? "")}>
                      {viewTicketQuery.data?.status?.toLowerCase().replace('_',' ') ?? ""}
                    </Badge>
                    {viewTicketQuery.data?.cancelled && (
                      <Badge variant="destructive" className="text-xs ml-2">Cancelled</Badge>
                    )}
                  </div>
                </div>
                <div className="text-sm text-gray-500">
                  {viewTicketQuery.data?.createdAt ? formatDistanceToNow(new Date(viewTicketQuery.data.createdAt), { addSuffix: true }) : ''}
                </div>
              </div>

              {/* Subject */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {viewTicketQuery.data?.subject ?? ""}
                </h3>
                <div className="flex items-center gap-4 text-sm text-gray-600">
                  <div className="flex items-center gap-1.5">
                    <Building2 className="h-4 w-4 text-gray-400" />
                    <span className="font-medium">Brand:</span>
                    <span>{viewTicketQuery.data?.user?.brand?.name ?? '-'}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <User className="h-4 w-4 text-gray-400" />
                    <span className="font-medium">User:</span>
                    <span>{viewTicketQuery.data?.user?.name ?? '-'}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Mail className="h-4 w-4 text-gray-400" />
                    <span className="font-medium">Email:</span>
                    <span className="font-mono text-xs">{viewTicketQuery.data?.user?.email ?? '-'}</span>
                  </div>
                </div>
              </div>

              {/* Status Update */}
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="flex items-center gap-3">
                  <Label className="font-medium text-gray-700 text-sm">Update Status:</Label>
                  <Select value={selectedStatus} onValueChange={v => setSelectedStatus(v)}>
                    <SelectTrigger className="w-40">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="OPEN">🟢 Open</SelectItem>
                      <SelectItem value="IN_PROGRESS">🟡 In Progress</SelectItem>
                      <SelectItem value="ANSWERED">🔵 Answered</SelectItem>
                      <SelectItem value="CLOSED">⚫ Closed</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button
                    size="sm"
                    className="bg-blue-600 hover:bg-blue-700"
                    disabled={selectedStatus === viewTicketQuery.data?.status || updateStatusMutation.isPending}
                    onClick={() => updateStatusMutation.mutate({ id: viewTicketQuery.data!.id, status: selectedStatus as any })}
                  >
                    {updateStatusMutation.isPending ? <Loader2 className="animate-spin w-4 h-4 mr-2" /> : null}
                    Update
                  </Button>
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 flex flex-col">
                <div className="flex items-center gap-2 mb-3">
                  <MessageCircle className="h-4 w-4 text-gray-500" />
                  <Label className="font-medium text-gray-700 text-sm">Conversation</Label>
                  <Badge variant="outline" className="text-xs">
                    {viewTicketQuery.data?.messages?.length ?? 0} messages
                  </Badge>
                </div>
                <div className="flex-1 border rounded-lg bg-gray-50 p-4 overflow-y-auto max-h-80">
                  {viewTicketQuery.data?.messages?.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-full text-gray-400">
                      <MessageSquare className="h-10 w-10 mb-2" />
                      <p className="text-sm">No messages yet.</p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {viewTicketQuery.data?.messages?.map((msg: any) => (
                        <div key={msg.id} className={`flex ${msg.senderType === 'ADMIN' ? 'justify-end' : 'justify-start'}`}>
                          <div className={`flex gap-2 max-w-[85%] ${msg.senderType === 'ADMIN' ? 'flex-row-reverse' : 'flex-row'}`}>
                            {/* Avatar */}
                            <div className={`flex flex-col items-center ${msg.senderType === 'ADMIN' ? 'ml-2' : 'mr-2'}`}>
                              <div className={`w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-medium ${
                                msg.senderType === 'ADMIN'
                                  ? 'bg-blue-600'
                                  : 'bg-gray-600'
                              }`}>
                                {msg.senderType === 'ADMIN' ? 'A' : (msg.sender?.name?.charAt(0) ?? 'U')}
                              </div>
                            </div>

                            {/* Message */}
                            <div className={`flex flex-col ${msg.senderType === 'ADMIN' ? 'items-end' : 'items-start'}`}>
                              <div className={`px-3 py-2 rounded-2xl shadow-sm max-w-full ${
                                msg.senderType === 'ADMIN'
                                  ? 'bg-blue-600 text-white rounded-br-md'
                                  : 'bg-white text-gray-800 border rounded-bl-md'
                              }`}>
                                <p className="text-sm whitespace-pre-wrap break-words">
                                  {msg.message}
                                </p>
                                {msg.attachmentUrl && (
                                  msg.attachmentUrl.match(/\.(jpg|jpeg|png|webp)$/i) ? (
                                    <a href={msg.attachmentUrl} target="_blank" rel="noopener noreferrer">
                                      <img src={msg.attachmentUrl} alt="attachment" className="mt-2 max-h-40 rounded border" />
                                    </a>
                                  ) : (
                                    <a href={msg.attachmentUrl} target="_blank" rel="noopener noreferrer" className="mt-2 block text-blue-200 underline text-xs">
                                      Open Attachment
                                    </a>
                                  )
                                )}
                              </div>
                              <div className={`text-xs text-gray-400 mt-1 ${msg.senderType === 'ADMIN' ? 'text-end' : 'text-start'}`}>
                                {msg.createdAt ? formatDistanceToNow(new Date(msg.createdAt), { addSuffix: true }) : ''}
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
              {viewTicketQuery.data?.cancelled && (
                <div className="text-red-600 font-semibold mt-2">This ticket has been cancelled and cannot be responded to.</div>
              )}
              {viewTicketQuery.data?.cancelled && viewTicketQuery.data?.cancelledReason && (
                <div className="text-sm text-gray-700 mt-1">Reason: <span className="font-semibold">{viewTicketQuery.data.cancelledReason}</span></div>
              )}
            </div>
          ) : (
            <div className="text-center text-gray-400 py-12">
              <MessageSquare className="h-12 w-12 mx-auto mb-3" />
              <p>Ticket not found.</p>
            </div>
          )}
        </DialogContent>
      </Dialog>
      {/* Modal Respond Ticket */}
      <Dialog open={isRespondModalOpen} onOpenChange={open => { setIsRespondModalOpen(open); if (!open) { setRespondTicketId(null); setNewMessage(""); setAttachment(null); setAttachmentPreview(null); } }}>
        <DialogContent className="max-w-4xl max-h-[95vh] p-8">
          <DialogHeader className="border-b pb-4">
            <DialogTitle className="flex items-center gap-2 text-xl font-semibold">
              <MessageCircle className="h-5 w-5 text-blue-600" />
              Respond to Ticket
            </DialogTitle>
          </DialogHeader>
          {respondTicketQuery.isLoading ? (
            <div className="flex items-center justify-center py-16">
              <Loader2 className="animate-spin w-8 h-8 text-gray-500" />
            </div>
          ) : respondTicketQuery.data ? (
            <div className="flex flex-col h-full space-y-6">
              {/* Compact Header */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="bg-blue-50 px-3 py-1.5 rounded-lg border">
                    <span className="font-mono text-sm font-semibold text-blue-700">
                      #{respondTicketQuery.data?.id.slice(0,8).toUpperCase() ?? ""}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge className={getPriorityColor(respondTicketQuery.data?.priority ?? "")}>
                      {respondTicketQuery.data?.priority?.toLowerCase() ?? ""}
                    </Badge>
                    <Badge className={getStatusColor(respondTicketQuery.data?.status ?? "")}>
                      {respondTicketQuery.data?.status?.toLowerCase().replace('_',' ') ?? ""}
                    </Badge>
                    <Badge variant="outline" className="text-xs">
                      {respondTicketQuery.data?.category.replace('_',' ') ?? ""}
                    </Badge>
                  </div>
                </div>
                <div className="text-sm text-gray-500">
                  {respondTicketQuery.data?.createdAt ? formatDistanceToNow(new Date(respondTicketQuery.data.createdAt), { addSuffix: true }) : ''}
                </div>
              </div>

              {/* Subject */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {respondTicketQuery.data?.subject ?? ""}
                </h3>
                <div className="flex items-center gap-4 text-sm text-gray-600">
                  <div className="flex items-center gap-1.5">
                    <Building2 className="h-4 w-4 text-gray-400" />
                    <span className="font-medium">Brand:</span>
                    <span>{respondTicketQuery.data?.user?.brand?.name ?? '-'}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <User className="h-4 w-4 text-gray-400" />
                    <span className="font-medium">User:</span>
                    <span>{respondTicketQuery.data?.user?.name ?? '-'}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Mail className="h-4 w-4 text-gray-400" />
                    <span className="font-medium">Email:</span>
                    <span className="font-mono text-xs">{respondTicketQuery.data?.user?.email ?? '-'}</span>
                  </div>
                </div>
              </div>

              {/* Messages/Chat Section */}
              <div className="flex-1 flex flex-col">
                <div className="flex items-center gap-2 mb-3">
                  <MessageCircle className="h-4 w-4 text-gray-500" />
                  <Label className="font-medium text-gray-700 text-sm">Conversation</Label>
                  <Badge variant="outline" className="text-xs">
                    {respondTicketQuery.data?.messages?.length ?? 0} messages
                  </Badge>
                </div>
                <div className="flex-1 border rounded-lg bg-gray-50 p-4 overflow-y-auto max-h-64">
                  {respondTicketQuery.data?.messages?.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-full text-gray-400">
                      <MessageSquare className="h-10 w-10 mb-2" />
                      <p className="text-sm">No messages yet.</p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {respondTicketQuery.data?.messages?.map((msg: any) => (
                        <div key={msg.id} className={`flex ${msg.senderType === 'ADMIN' ? 'justify-end' : 'justify-start'}`}>
                          <div className={`flex gap-2 max-w-[85%] ${msg.senderType === 'ADMIN' ? 'flex-row-reverse' : 'flex-row'}`}>
                            {/* Avatar */}
                            <div className={`flex flex-col items-center ${msg.senderType === 'ADMIN' ? 'ml-2' : 'mr-2'}`}>
                              <div className={`w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-medium ${
                                msg.senderType === 'ADMIN'
                                  ? 'bg-blue-600'
                                  : 'bg-gray-600'
                              }`}>
                                {msg.senderType === 'ADMIN' ? 'A' : (msg.sender?.name?.charAt(0) ?? 'U')}
                              </div>
                            </div>

                            {/* Message */}
                            <div className={`flex flex-col ${msg.senderType === 'ADMIN' ? 'items-end' : 'items-start'}`}>
                              <div className={`px-3 py-2 rounded-2xl shadow-sm max-w-full ${
                                msg.senderType === 'ADMIN'
                                  ? 'bg-blue-600 text-white rounded-br-md'
                                  : 'bg-white text-gray-800 border rounded-bl-md'
                              }`}>
                                <p className="text-sm whitespace-pre-wrap break-words">
                                  {msg.message}
                                </p>
                                {msg.attachmentUrl && (
                                  msg.attachmentUrl.match(/\.(jpg|jpeg|png|webp)$/i) ? (
                                    <a href={msg.attachmentUrl} target="_blank" rel="noopener noreferrer">
                                      <img src={msg.attachmentUrl} alt="attachment" className="mt-2 max-h-40 rounded border" />
                                    </a>
                                  ) : (
                                    <a href={msg.attachmentUrl} target="_blank" rel="noopener noreferrer" className="mt-2 block text-blue-200 underline text-xs">
                                      Open Attachment
                                    </a>
                                  )
                                )}
                              </div>
                              <div className={`text-xs text-gray-400 mt-1 ${msg.senderType === 'ADMIN' ? 'text-end' : 'text-start'}`}>
                                {msg.createdAt ? formatDistanceToNow(new Date(msg.createdAt), { addSuffix: true }) : ''}
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Message Input */}
              <div className="border-t pt-4">
                <form onSubmit={handleSendMessage} className="flex gap-3 items-end">
                  <div className="flex-1 flex flex-col gap-2 mb-3">
                    <Textarea
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      placeholder="Type your response..."
                      className="min-h-[60px] resize-none"
                      disabled={isSendingMessage || respondTicketQuery.data.status === 'CLOSED'}
                    />
                    <div className="flex items-center gap-2">
                      <Input type="file" accept="image/*,application/pdf,.docx,.zip" onChange={handleFileChange} disabled={isSendingMessage || respondTicketQuery.data.status === 'CLOSED'} />
                      {attachment && (
                        <span className="text-xs text-gray-600">{attachment.name}</span>
                      )}
                      {attachmentPreview && (
                        <img src={attachmentPreview} alt="preview" className="h-10 rounded border ml-2" />
                      )}
                      {attachment && (
                        <Button type="button" variant="outline" size="sm" onClick={() => { setAttachment(null); setAttachmentPreview(null); }}>
                          Remove
                        </Button>
                      )}
                    </div>
                  </div>
                  <Button
                    type="submit"
                    size="lg"
                    className="bg-blue-600 hover:bg-blue-700 px-6"
                    disabled={respondTicketQuery.data.status === 'CLOSED' || ((!newMessage.trim() && !attachment) || isSendingMessage)}
                  >
                    {isSendingMessage ? (
                      <Loader2 className="animate-spin w-5 h-5" />
                    ) : (
                      <Send className="w-5 h-5" />
                    )}
                  </Button>
                </form>
              </div>
            </div>
          ) : (
            <div className="text-center text-gray-400 py-12">
              <MessageSquare className="h-12 w-12 mx-auto mb-3" />
              <p>Ticket not found.</p>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
