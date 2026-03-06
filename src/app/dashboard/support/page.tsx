"use client"

import { useState, useEffect, useMemo, useRef, useCallback } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { MessageCircle, Mail, Phone, Search, Send, Clock, Book, Video, Download, ExternalLink, Filter, X, User, Building2, Loader2, MessageSquare } from "lucide-react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Skeleton } from "@/components/ui/skeleton"
import { api } from "@/trpc/react"
import { formatDistanceToNow } from "date-fns"
import { UnreadNotification } from "@/components/unread-notification";
import { toast } from "sonner";
import Link from "next/link";

export default function Support() {
  // State untuk search dan filter
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [pageLimit] = useState(5);
  const [statusFilter, setStatusFilter] = useState<"OPEN"|"IN_PROGRESS"|"ANSWERED"|"CLOSED"|"">("");
  const [priorityFilter, setPriorityFilter] = useState<"CRITICAL"|"HIGH"|"MEDIUM"|"LOW"|"">("");
  const [dateFromFilter, setDateFromFilter] = useState<string>("");
  const [dateToFilter, setDateToFilter] = useState<string>("");
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  // State untuk modal
  const [viewTicketId, setViewTicketId] = useState<string|null>(null);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [respondTicketId, setRespondTicketId] = useState<string|null>(null);
  const [isRespondModalOpen, setIsRespondModalOpen] = useState(false);
  const [newMessage, setNewMessage] = useState("");
  const [isSendingMessage, setIsSendingMessage] = useState(false);
  const [attachment, setAttachment] = useState<File|null>(null);
  const [attachmentPreview, setAttachmentPreview] = useState<string|null>(null);

  // State untuk form create ticket
  const [searchQuery, setSearchQuery] = useState("")
  const [ticketForm, setTicketForm] = useState({
    subject: "",
    category: "OTHER" as "TECHNICAL"|"BILLING"|"INTEGRATION"|"AI_PERFORMANCE"|"FEATURE_REQUEST"|"OTHER",
    priority: "MEDIUM" as "CRITICAL"|"HIGH"|"MEDIUM"|"LOW",
    description: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState("");

  // State untuk modal cancel
  const [isCancelModalOpen, setIsCancelModalOpen] = useState(false);
  const [cancelTicketId, setCancelTicketId] = useState<string|null>(null);
  const [cancelReason, setCancelReason] = useState<string>("");
  const cancelOptions = [
    "Issue resolved",
    "Created by mistake",
    "No longer needed",
    "Other"
  ];

  // Debounced search effect
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 300);
    return () => clearTimeout(timer);
  }, [search]);

  // Reset page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [statusFilter, priorityFilter, dateFromFilter, dateToFilter, debouncedSearch]);

  // API calls
  const utils = api.useUtils?.();

  const { data: ticketsData, isLoading } = api.support_ticket.getUserTickets.useQuery({
    page: currentPage,
    limit: pageLimit,
    status: statusFilter || undefined,
    priority: priorityFilter || undefined,
    dateFrom: dateFromFilter || undefined,
    dateTo: dateToFilter || undefined,
    search: debouncedSearch || undefined,
  });

  const { data: ticketStats } = api.support_ticket.getUserTicketStats.useQuery();

  const tickets = ticketsData?.tickets ?? [];
  const pagination = ticketsData?.pagination;

  // Query untuk view ticket
  const viewTicketQuery = api.support_ticket.getTicketById.useQuery(
    { id: viewTicketId! },
    { enabled: !!viewTicketId && isViewModalOpen }
  );

  // Query untuk respond ticket
  const respondTicketQuery = api.support_ticket.getTicketById.useQuery(
    { id: respondTicketId! },
    { enabled: !!respondTicketId && isRespondModalOpen }
  );

  // Query untuk unread tickets count
  const { data: unreadCount } = api.support_ticket.getUnreadTicketsCount.useQuery();

  // Mutation untuk mark ticket as read
  const markAsReadMutation = api.support_ticket.markTicketAsRead.useMutation({
    onSuccess: () => {
      void utils?.support_ticket.getUserTickets.invalidate();
      void utils?.support_ticket.getUserTicketStats.invalidate();
      void utils?.support_ticket.getUnreadTicketsCount.invalidate();
    },
    onError: (error) => {
      toast.error("Failed to mark ticket as read", {
        description: error.message || "Something went wrong while updating ticket status.",
      });
    },
  });

  // Mutation untuk create ticket
  const createTicket = api.support_ticket.createTicket.useMutation({
    onSuccess: () => {
      setTicketForm({
        subject: "",
        category: "OTHER",
        priority: "MEDIUM",
        description: "",
      });
      setFormError("");
      void utils?.support_ticket.getUserTickets.invalidate();
      void utils?.support_ticket.getUserTicketStats.invalidate();
      void utils?.support_ticket.getUnreadTicketsCount.invalidate();
      toast.success("Support ticket created successfully!", {
        description: "Your ticket has been submitted and our team will respond soon.",
      });
    },
    onError: (err) => {
      setFormError(err.message ?? "Failed to create ticket");
      toast.error("Failed to create ticket", {
        description: err.message || "Something went wrong while creating the ticket.",
      });
    },
  });

  // Mutation untuk add message
  const addMessageMutation = api.support_ticket.addMessage.useMutation({
    onSuccess: () => {
      setNewMessage("");
      void respondTicketQuery.refetch();
      void utils?.support_ticket.getUserTickets.invalidate();
      void utils?.support_ticket.getUserTicketStats.invalidate();
      void utils?.support_ticket.getUnreadTicketsCount.invalidate();
      toast.success("Message sent successfully!", {
        description: "Your response has been sent to the support team.",
      });
    },
    onError: (err) => {
      toast.error("Failed to send message", {
        description: err.message || "Something went wrong while sending the message.",
      });
    },
  });

  // Tambahkan mutation cancelTicket
  const cancelTicketMutation = api.support_ticket.cancelTicket.useMutation({
    onSuccess: () => {
      void utils?.support_ticket.getUserTickets.invalidate();
      void utils?.support_ticket.getUserTicketStats.invalidate();
      setIsViewModalOpen(false);
      setRespondTicketId(null);
      setViewTicketId(null);
      setIsCancelModalOpen(false);
      setCancelTicketId(null);
      setCancelReason("");
      toast.success("Ticket cancelled successfully!", {
        description: "Your support ticket has been cancelled.",
      });
    },
    onError: (error) => {
      toast.error("Failed to cancel ticket", {
        description: error.message || "Something went wrong while cancelling the ticket.",
      });
    },
  });

  // Functions
  const handleClearFilters = () => {
    setStatusFilter("");
    setPriorityFilter("");
    setDateFromFilter("");
    setDateToFilter("");
    setSearch("");
    setCurrentPage(1);
  };

  const hasActiveFilters = !!statusFilter || !!priorityFilter || !!dateFromFilter || !!dateToFilter || !!debouncedSearch;

  const handleSubmitTicket = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");
    if (!ticketForm.subject || !ticketForm.description) {
      setFormError("Subject and description are required");
      toast.error("Form validation failed", {
        description: "Subject and description are required.",
      });
      return;
    }
    setIsSubmitting(true);
    try {
      await createTicket.mutateAsync({
        subject: ticketForm.subject,
        priority: ticketForm.priority,
        category: ticketForm.category,
        message: ticketForm.description,
      });
    } catch (error) {
      // Error handling is done in onError
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if ((!newMessage.trim() && !attachment) || !respondTicketId) {
      toast.error("Message required", {
        description: "Please enter a message or attach a file.",
      });
      return;
    }

    setIsSendingMessage(true);
    let attachmentUrl: string | undefined = undefined;

    try {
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
        } else {
          throw new Error("Failed to upload attachment");
        }
      }

      await addMessageMutation.mutateAsync({
        ticketId: respondTicketId,
        message: newMessage.trim() || "Attachment",
        senderType: "USER",
        attachmentUrl,
      });

      setNewMessage("");
      setAttachment(null);
      setAttachmentPreview(null);
    } catch (error) {
      // Error handling is done in onError
    } finally {
      setIsSendingMessage(false);
    }
  };

  const handleOpenViewModal = async (ticketId: string) => {
    setViewTicketId(ticketId);
    setIsViewModalOpen(true);
    // Mark ticket as read when user opens it
    try {
      await markAsReadMutation.mutateAsync({
        ticketId,
        readerType: "USER",
      });
    } catch (error) {
      // Error handling is done in onError
    }
  };

  const handleOpenRespondModal = async (ticketId: string) => {
    setRespondTicketId(ticketId);
    setIsRespondModalOpen(true);
    // Mark ticket as read when user opens it
    try {
      await markAsReadMutation.mutateAsync({
        ticketId,
        readerType: "USER",
      });
    } catch (error) {
      // Error handling is done in onError
    }
  };

  const getPriorityColor = (priority: string) => {
    switch(priority.toLowerCase()) {
      case 'critical': return 'destructive'
      case 'high': return 'destructive'
      case 'medium': return 'secondary'
      case 'low': return 'outline'
      default: return 'outline'
    }
  }

  const getStatusColor = (status: string) => {
    switch(status.toLowerCase()) {
      case 'open': return 'default'
      case 'in_progress': return 'secondary'
      case 'answered': return 'default'
      case 'closed': return 'outline'
      default: return 'outline'
    }
  }

  const faqs = [
    {
      question: "How do I get started with the API?",
      answer:
        "To get started with our API, first create an account and obtain your API key from the Settings page. Then follow our Quick Start guide in the documentation to make your first API call.",
    },
    {
      question: "What are the rate limits for API calls?",
      answer:
        "Rate limits depend on your subscription plan. Starter plans have 100 requests per minute, Professional plans have 1000 requests per minute, and Enterprise plans have custom limits.",
    },
    {
      question: "How accurate is the skin tone analysis?",
      answer:
        "Our skin tone analysis has an accuracy rate of 95%+ in controlled lighting conditions. Accuracy may vary based on image quality, lighting, and other environmental factors.",
    },
    {
      question: "Can I use the API for commercial purposes?",
      answer:
        "Yes, all our paid plans include commercial usage rights. Please review our Terms of Service for specific usage guidelines and restrictions.",
    },
    {
      question: "How do I upgrade my subscription?",
      answer:
        "You can upgrade your subscription at any time from the Billing page in your dashboard. Changes take effect immediately and you'll be prorated for the current billing period.",
    },
    {
      question: "What image formats are supported?",
      answer:
        "We support JPEG, PNG, and WebP formats. Images should be at least 200x200 pixels for optimal analysis results. Maximum file size is 10MB.",
    },
  ]

  const resources = [
    {
      title: "API Documentation",
      description: "Complete API reference and integration guides",
      icon: Book,
      type: "documentation",
      link: "/documentation",
    },
    // {
    //   title: "Video Tutorials",
    //   description: "Step-by-step video guides for common tasks",
    //   icon: Video,
    //   type: "video",
    //   link: "#",
    // },
    {
      title: "SDK Downloads",
      description: "Official SDKs for popular programming languages",
      icon: Download,
      type: "download",
      link: "#",
    },
    // {
    //   title: "Community Forum",
    //   description: "Connect with other developers and get help",
    //   icon: MessageCircle,
    //   type: "external",
    //   link: "#",
    // },
  ]

  const filteredFaqs = faqs.filter(
    (faq) =>
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase()),
  )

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

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Support Center</h1>
        <p className="text-muted-foreground mt-2">
          Get help with your account, API integration, and technical questions
        </p>
      </div>

      <Tabs defaultValue="help" className="space-y-6">
        <TabsList>
          <TabsTrigger value="help">Help & FAQ</TabsTrigger>
          <TabsTrigger value="tickets">
            Support Tickets
            {unreadCount && unreadCount.unreadTickets > 0 && (
              <span className="ml-2 align-middle inline-flex"><UnreadNotification /></span>
            )}
          </TabsTrigger>
          <TabsTrigger value="contact">Contact Us</TabsTrigger>
          <TabsTrigger value="resources">Resources</TabsTrigger>
        </TabsList>

        <TabsContent value="help" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Search Help Articles</CardTitle>
              <CardDescription>Find answers to common questions and issues</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search for help articles..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Frequently Asked Questions</CardTitle>
            </CardHeader>
            <CardContent>
              <Accordion type="single" collapsible className="w-full">
                {filteredFaqs.map((faq, index) => (
                  <AccordionItem key={index} value={`item-${index}`}>
                    <AccordionTrigger>{faq.question}</AccordionTrigger>
                    <AccordionContent>{faq.answer}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="tickets" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            {(!ticketStats?.totalTickets || ticketStats.totalTickets === 0 ||
              (ticketStats.byStatus?.CLOSED && ticketStats.byStatus.CLOSED === ticketStats.totalTickets)) ? (
              <Card>
                <CardHeader>
                  <CardTitle>Create New Ticket</CardTitle>
                  <CardDescription>Submit a support request for technical assistance</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <form onSubmit={handleSubmitTicket}>
                    <div className="space-y-2">
                      <Label htmlFor="subject">Subject</Label>
                      <Input
                        id="subject"
                        placeholder="Brief description of your issue"
                        value={ticketForm.subject}
                        onChange={(e) => setTicketForm((prev) => ({ ...prev, subject: e.target.value }))}
                        required
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Category</Label>
                        <Select
                          value={ticketForm.category}
                          onValueChange={(value) => setTicketForm((prev) => ({ ...prev, category: value as "TECHNICAL"|"BILLING"|"INTEGRATION"|"AI_PERFORMANCE"|"FEATURE_REQUEST"|"OTHER" }))}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select category" />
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

                      <div className="space-y-2">
                        <Label>Priority</Label>
                        <Select
                          value={ticketForm.priority}
                          onValueChange={(value) => setTicketForm((prev) => ({ ...prev, priority: value as "CRITICAL"|"HIGH"|"MEDIUM"|"LOW" }))}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select priority" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="LOW">Low</SelectItem>
                            <SelectItem value="MEDIUM">Medium</SelectItem>
                            <SelectItem value="HIGH">High</SelectItem>
                            <SelectItem value="CRITICAL">Critical</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="description">Description</Label>
                      <Textarea
                        id="description"
                        placeholder="Provide detailed information about your issue..."
                        rows={4}
                        value={ticketForm.description}
                        onChange={(e) => setTicketForm((prev) => ({ ...prev, description: e.target.value }))}
                        required
                      />
                    </div>

                    {formError && <div className="text-red-600 text-sm">{formError}</div>}

                    <Button type="submit" className="w-full mt-2" disabled={isSubmitting}>
                      <Send className="h-4 w-4 mr-2" />
                      {isSubmitting ? "Submitting..." : "Submit Ticket"}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            ) : (
              <Card>
                <CardHeader>
                  <CardTitle>Active Ticket</CardTitle>
                  <CardDescription>You have an open ticket that needs attention</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <p className="text-sm text-blue-800 font-medium">Active Ticket Available</p>
                    </div>
                    <p className="text-sm text-blue-700 mt-1">
                      You currently have {ticketStats?.totalTickets - (ticketStats?.byStatus?.CLOSED ?? 0)} active ticket(s). Please respond to your existing ticket before creating a new one.
                    </p>
                  </div>
                </CardContent>
              </Card>
            )}

            <Card>
              <CardHeader>
                <CardTitle>Support Statistics</CardTitle>
                <CardDescription>Your support activity overview</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div>
                    <p className="text-2xl font-bold">{ticketStats?.totalTickets ?? 0}</p>
                    <p className="text-sm text-muted-foreground">Total Tickets</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{ticketStats?.byStatus?.OPEN ?? 0}</p>
                    <p className="text-sm text-muted-foreground">Open Tickets</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{ticketStats?.averageHours ? `${ticketStats.averageHours}h` : '0h'}</p>
                    <p className="text-sm text-muted-foreground">Avg Response</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{ticketStats?.resolvedToday ?? 0}</p>
                    <p className="text-sm text-muted-foreground">Resolved Today</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    Your Support Tickets
                    {unreadCount && unreadCount.unreadTickets > 0 && (
                      <Badge variant="destructive" className="text-xs">
                        {unreadCount.unreadTickets} new
                      </Badge>
                    )}
                  </CardTitle>
                  <CardDescription>View and manage your support requests</CardDescription>
                </div>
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
                            {[statusFilter, priorityFilter, dateFromFilter, dateToFilter].filter(Boolean).length}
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
                                value={dateFromFilter.split('T')[0] ?? ''}
                                onChange={(e) => {
                                  const time = dateFromFilter.split('T')[1] ?? '00:00';
                                  setDateFromFilter(`${e.target.value}T${time}`);
                                }}
                                className="h-8 text-xs"
                              />
                            </div>
                            <div>
                              <Label className="text-xs text-gray-500">From Time</Label>
                              <Input
                                type="time"
                                value={dateFromFilter.split('T')[1] ?? '00:00'}
                                onChange={(e) => {
                                  const date = dateFromFilter.split('T')[0] ?? '';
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
                                value={dateToFilter.split('T')[0] ?? ''}
                                onChange={(e) => {
                                  const time = dateToFilter.split('T')[1] ?? '23:59';
                                  setDateToFilter(`${e.target.value}T${time}`);
                                }}
                                className="h-8 text-xs"
                              />
                            </div>
                            <div>
                              <Label className="text-xs text-gray-500">To Time</Label>
                              <Input
                                type="time"
                                value={dateToFilter.split('T')[1] ?? '23:59'}
                                onChange={(e) => {
                                  const date = dateToFilter.split('T')[0] ?? '';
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
                {isLoading ? (
                  Array.from({ length: 3 }).map((_, i) => (
                    <div key={i} className="border rounded-lg p-4">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <Skeleton className="h-4 w-24" />
                            <Skeleton className="h-4 w-16" />
                            <Skeleton className="h-4 w-16" />
                          </div>
                          <Skeleton className="h-5 w-48 mb-2" />
                          <div className="flex items-center gap-4 text-sm text-gray-600">
                            <Skeleton className="h-4 w-32" />
                            <Skeleton className="h-4 w-24" />
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Skeleton className="h-8 w-16" />
                          <Skeleton className="h-8 w-20" />
                        </div>
                      </div>
                    </div>
                  ))
                ) : tickets.length === 0 ? (
                  <div className="text-center text-gray-500 py-8">
                    {hasActiveFilters ? "No tickets found matching your filters." : "No tickets found."}
                  </div>
                ) : (
                  <>
                    {tickets.map((ticket) => (
                      <div key={ticket.id} className="border rounded-lg p-4 hover:bg-gray-50">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <span className="font-mono text-sm font-medium">{ticket.id.slice(0,8).toUpperCase()}</span>
                              <Badge variant={getPriorityColor(ticket.priority)}>
                                {ticket.priority.toLowerCase()}
                              </Badge>
                              <Badge variant={getStatusColor(ticket.status)}>
                                {ticket.status.toLowerCase().replace('_',' ')}
                              </Badge>
                              <span className="text-sm text-gray-500">{ticket.category.replace('_',' ')}</span>
                              {ticket.hasUnreadMessages && (
                                <Badge variant="destructive" className="text-xs">
                                  New
                                </Badge>
                              )}
                              {ticket.cancelled && (
                                <Badge variant="destructive" className="text-xs">Cancelled</Badge>
                              )}
                            </div>
                            <h4 className="font-medium text-gray-800 mb-2">{ticket.subject}</h4>
                            <div className="flex items-center gap-4 text-sm text-gray-600">
                              <span className="flex items-center gap-1">
                                <Clock className="h-4 w-4" />
                                {formatDistanceToNow(new Date(ticket.createdAt), { addSuffix: true })}
                              </span>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            {(ticket.status === "CLOSED" || ticket.cancelled) && (
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => handleOpenViewModal(ticket.id)}
                              >
                                View
                              </Button>
                            )}
                            {(ticket.status !== "CLOSED" && !ticket.cancelled) && (
                              <Button
                                size="sm"
                                className="bg-blue-600 hover:bg-blue-700"
                                onClick={() => handleOpenRespondModal(ticket.id)}
                              >
                                Respond
                              </Button>
                            )}
                            {ticket.status !== "CLOSED" && !ticket.cancelled && (
                              <Button
                                size="sm"
                                variant="destructive"
                                className="text-white"
                                onClick={() => {
                                  setCancelTicketId(ticket.id);
                                  setIsCancelModalOpen(true);
                                }}
                              >
                                Cancel Ticket
                              </Button>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}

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
        </TabsContent>

        <TabsContent value="contact" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            {/* <Card>
              <CardHeader className="text-center">
                <MessageCircle className="h-12 w-12 mx-auto mb-4 text-primary" />
                <CardTitle>Live Chat</CardTitle>
                <CardDescription>Get instant help from our support team</CardDescription>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-sm text-muted-foreground mb-4">Available 24/7 for urgent issues</p>
                <Button className="w-full">Start Chat</Button>
              </CardContent>
            </Card> */}

            <Card>
              <CardHeader className="text-center">
                <Mail className="h-12 w-12 mx-auto mb-4 text-primary" />
                <CardTitle>Email Support</CardTitle>
                <CardDescription>Send us a detailed message</CardDescription>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-sm text-muted-foreground mb-4">Response within 4 hours</p>
                <Button variant="outline" className="w-full bg-transparent">
                  Send Email
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="text-center">
                <Phone className="h-12 w-12 mx-auto mb-4 text-primary" />
                <CardTitle>Phone Support</CardTitle>
                <CardDescription>Speak directly with our team</CardDescription>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-sm text-muted-foreground mb-4">Enterprise customers only</p>
                <Button variant="outline" className="w-full bg-transparent">
                  Schedule Call
                </Button>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Contact Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <h3 className="font-medium mb-2">General Support</h3>
                  <p className="text-sm text-muted-foreground">
                    Email: support@novagates.com
                    <br />
                    Hours: 24/7 (Chat & Email)
                  </p>
                </div>
                <div>
                  <h3 className="font-medium mb-2">Sales Inquiries</h3>
                  <p className="text-sm text-muted-foreground">
                    Email: sales@novagates.com
                    <br />
                    Phone: +1 (555) 123-4567
                  </p>
                </div>
                <div>
                  <h3 className="font-medium mb-2">Technical Support</h3>
                  <p className="text-sm text-muted-foreground">
                    Email: tech@novagates.com
                    <br />
                    Priority response for paid plans
                  </p>
                </div>
                <div>
                  <h3 className="font-medium mb-2">Billing Support</h3>
                  <p className="text-sm text-muted-foreground">
                    Email: billing@novagates.com
                    <br />
                    Response within 2 business hours
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="resources" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            {resources.map((resource, index) => {
              const IconComponent = resource.icon
              return (
                <Card key={index}>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-3">
                      <IconComponent className="h-6 w-6 text-primary" />
                      <span>{resource.title}</span>
                    </CardTitle>
                    <CardDescription>{resource.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Link href={resource.link}>
                      <Button variant="outline" className="w-full bg-transparent">
                        {resource.type === "external" ? (
                          <>
                            Visit Forum
                            <ExternalLink className="h-4 w-4 ml-2" />
                          </>
                        ) : resource.type === "download" ? (
                          <>
                            Download SDKs
                            <Download className="h-4 w-4 ml-2" />
                          </>
                        ) : (
                          <>
                            View {resource.type === "video" ? "Videos" : "Docs"}
                            <ExternalLink className="h-4 w-4 ml-2" />
                          </>
                        )}
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Developer Resources</CardTitle>
              <CardDescription>Additional resources for developers</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <h3 className="font-medium">Quick Links</h3>
                  <ul className="space-y-1 text-sm">
                    <li>
                      <Link href="/documentation" className="text-primary hover:underline">
                        API Reference
                      </Link>
                    </li>
                    <li>
                      <Link href="/documentation" className="text-primary hover:underline">
                        Authentication Guide
                      </Link>
                    </li>
                    <li>
                      <Link href="/documentation" className="text-primary hover:underline">
                        Rate Limiting
                      </Link>
                    </li>
                    <li>
                      <Link href="/documentation" className="text-primary hover:underline">
                        Error Codes
                      </Link>
                    </li>
                  </ul>
                </div>
                <div className="space-y-2">
                  <h3 className="font-medium">Code Examples</h3>
                  <ul className="space-y-1 text-sm">
                    <li>
                      <Link href="/documentation" className="text-primary hover:underline">
                        JavaScript Examples
                      </Link>
                    </li>
                    <li>
                      <Link href="/documentation" className="text-primary hover:underline">
                        Postman Collection
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Modal View Ticket */}
      <Dialog open={isViewModalOpen} onOpenChange={open => { setIsViewModalOpen(open); if (!open) setViewTicketId(null); }}>
        <DialogContent className="max-w-4xl max-h-[95vh] p-8">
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
                    <Badge variant={getPriorityColor(viewTicketQuery.data?.priority ?? "")}>
                      {viewTicketQuery.data?.priority?.toLowerCase() ?? ""}
                    </Badge>
                    <Badge variant={getStatusColor(viewTicketQuery.data?.status ?? "")}>
                      {viewTicketQuery.data?.status?.toLowerCase().replace('_',' ') ?? ""}
                    </Badge>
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
                        <div key={msg.id} className={`flex ${msg.senderType === 'USER' ? 'justify-end' : 'justify-start'}`}>
                          <div className={`flex gap-2 max-w-[85%] ${msg.senderType === 'USER' ? 'flex-row-reverse' : 'flex-row'}`}>
                            {/* Avatar */}
                            <div className={`flex flex-col items-center ${msg.senderType === 'USER' ? 'ml-2' : 'mr-2'}`}>
                              <div className={`w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-medium ${
                                msg.senderType === 'USER'
                                  ? 'bg-gray-600'
                                  : 'bg-blue-600'
                              }`}>
                                {msg.senderType === 'USER' ? (msg.sender?.name?.charAt(0) ?? 'U') : 'A'}
                              </div>
                            </div>

                            {/* Message */}
                            <div className={`flex flex-col ${msg.senderType === 'USER' ? 'items-end' : 'items-start'}`}>
                              <div className={`px-3 py-2 rounded-2xl shadow-sm max-w-full ${
                                msg.senderType === 'USER'
                                  ? 'bg-gray-600 text-white rounded-br-md'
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
                                    <a href={msg.attachmentUrl} target="_blank" rel="noopener noreferrer" className="mt-2 block text-blue-600 underline text-xs">
                                      Open Attachment
                                    </a>
                                  )
                                )}
                              </div>
                              <div className={`text-xs text-gray-400 mt-1 ${msg.senderType === 'USER' ? 'text-end' : 'text-start'}`}>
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
              {viewTicketQuery.data && viewTicketQuery.data.status !== "CLOSED" && !viewTicketQuery.data.cancelled && (
                <Button
                  size="sm"
                  variant="destructive"
                  className="text-white"
                  onClick={() => {
                    setCancelTicketId(viewTicketQuery.data.id);
                    setIsCancelModalOpen(true);
                  }}
                >
                  Cancel Ticket
                </Button>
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
                    <Badge variant={getPriorityColor(respondTicketQuery.data?.priority ?? "")}>
                      {respondTicketQuery.data?.priority?.toLowerCase() ?? ""}
                    </Badge>
                    <Badge variant={getStatusColor(respondTicketQuery.data?.status ?? "")}>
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
                        <div key={msg.id} className={`flex ${msg.senderType === 'USER' ? 'justify-end' : 'justify-start'}`}>
                          <div className={`flex gap-2 max-w-[85%] ${msg.senderType === 'USER' ? 'flex-row-reverse' : 'flex-row'}`}>
                            {/* Avatar */}
                            <div className={`flex flex-col items-center ${msg.senderType === 'USER' ? 'ml-2' : 'mr-2'}`}>
                              <div className={`w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-medium ${
                                msg.senderType === 'USER'
                                  ? 'bg-gray-600'
                                  : 'bg-blue-600'
                              }`}>
                                {msg.senderType === 'USER' ? (msg.sender?.name?.charAt(0) ?? 'U') : 'A'}
                              </div>
                            </div>

                            {/* Message */}
                            <div className={`flex flex-col ${msg.senderType === 'USER' ? 'items-end' : 'items-start'}`}>
                              <div className={`px-3 py-2 rounded-2xl shadow-sm max-w-full ${
                                msg.senderType === 'USER'
                                  ? 'bg-gray-600 text-white rounded-br-md'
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
                                    <a href={msg.attachmentUrl} target="_blank" rel="noopener noreferrer" className="mt-2 block text-blue-600 underline text-xs">
                                      Open Attachment
                                    </a>
                                  )
                                )}
                              </div>
                              <div className={`text-xs text-gray-400 mt-1 ${msg.senderType === 'USER' ? 'text-end' : 'text-start'}`}>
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
              {(respondTicketQuery.data?.status === 'CLOSED' || respondTicketQuery.data?.cancelled) ? (
                <div className="border-t pt-4">
                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                      <p className="text-sm text-yellow-800 font-medium">
                        {respondTicketQuery.data?.status === 'CLOSED' ? 'Ticket Closed' : 'Ticket Not Open'}
                      </p>
                    </div>
                    <p className="text-sm text-yellow-700 mt-1">
                      {respondTicketQuery.data?.status === 'CLOSED'
                        ? 'This ticket has been closed and cannot receive new responses. You can only view the conversation.'
                        : 'This ticket is not in OPEN status and cannot receive new responses. You can only view the conversation.'
                      }
                    </p>
                  </div>
                </div>
              ) : (
                <div className="border-t pt-4">
                  <form onSubmit={handleSendMessage} className="flex gap-3 items-end">
                    <div className="flex-1 flex flex-col gap-2">
                      <Textarea
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        placeholder="Type your response..."
                        className="min-h-[60px] resize-none"
                        disabled={isSendingMessage}
                      />
                      <div className="flex items-center gap-2">
                        <Input type="file" accept="image/*,application/pdf,.docx,.zip" onChange={handleFileChange} disabled={isSendingMessage} />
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
                      disabled={(!newMessage.trim() && !attachment) || isSendingMessage}
                    >
                      {isSendingMessage ? (
                        <Loader2 className="animate-spin w-5 h-5" />
                      ) : (
                        <Send className="w-5 h-5" />
                      )}
                    </Button>
                  </form>
                </div>
              )}
              {respondTicketQuery.data?.cancelled && (
                <div className="text-red-600 font-semibold mt-2">This ticket has been cancelled and cannot be responded to.</div>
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

      {/* Modal Cancel Ticket */}
      <Dialog open={isCancelModalOpen} onOpenChange={setIsCancelModalOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Cancel Ticket</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="cancel-reason">Select a reason for cancelling this ticket:</Label>
              <Select value={cancelReason} onValueChange={setCancelReason}>
                <SelectTrigger id="cancel-reason">
                  <SelectValue placeholder="Choose reason" />
                </SelectTrigger>
                <SelectContent>
                  {cancelOptions.map(opt => (
                    <SelectItem key={opt} value={opt}>{opt}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setIsCancelModalOpen(false)}>Cancel</Button>
              <Button
                variant="destructive"
                className="text-white"
                disabled={!cancelReason}
                onClick={async () => {
                  if (cancelTicketId && cancelReason) {
                    try {
                      await cancelTicketMutation.mutateAsync({ id: cancelTicketId, reason: cancelReason });
                      setIsCancelModalOpen(false);
                      setCancelTicketId(null);
                      setCancelReason("");
                    } catch (error) {
                      // Error handling is done in onError
                    }
                  }
                }}
              >
                Confirm Cancel
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
