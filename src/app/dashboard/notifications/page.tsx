"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { Bell, Mail, Smartphone, Globe, Check, X, AlertCircle, Info, CheckCircle, XCircle, Clock, Trash2 } from "lucide-react"
import { api } from "@/trpc/react"
import { toast } from "sonner"
import { formatDistanceToNow } from "date-fns"

type NotificationSettings = {
  email: {
    enabled: boolean
    apiAlerts: boolean
    usageAlerts: boolean
    billingAlerts: boolean
    securityAlerts: boolean
    productUpdates: boolean
    marketing: boolean
  }
  push: {
    enabled: boolean
    apiAlerts: boolean
    usageAlerts: boolean
    billingAlerts: boolean
    securityAlerts: boolean
  }
  webhook: {
    enabled: boolean
    url: string
    events: string[]
  }
}

export default function Notifications() {
  const [settings, setSettings] = useState<NotificationSettings>({
    email: {
      enabled: true,
      apiAlerts: true,
      usageAlerts: true,
      billingAlerts: true,
      securityAlerts: true,
      productUpdates: false,
      marketing: false,
    },
    push: {
      enabled: true,
      apiAlerts: true,
      usageAlerts: false,
      billingAlerts: true,
      securityAlerts: true,
    },
    webhook: {
      enabled: false,
      url: "",
      events: [],
    },
  })

  // Load settings from backend
  const { data: notificationSettings, isLoading: loadingSettings } = api.notification.getNotificationSettings.useQuery();

  // Update local state when backend data loads
  useEffect(() => {
    if (notificationSettings) {
      setSettings(notificationSettings);
    }
  }, [notificationSettings]);

  // State for pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [pageLimit] = useState(10);

  // API calls
  const utils = api.useUtils?.();

  const { data: notificationsData, isLoading } = api.notification.getUserNotifications.useQuery({
    page: currentPage,
    limit: pageLimit,
  });

  const { data: unreadCount } = api.notification.getUnreadCount.useQuery();

  const { data: notificationStats } = api.notification.getNotificationStats.useQuery();

  const notifications = notificationsData?.notifications ?? [];
  const pagination = notificationsData?.pagination;

  const webhookEvents = [
    { id: "analysis.completed", name: "Analysis Completed", description: "Triggered when an analysis is finished" },
    { id: "analysis.failed", name: "Analysis Failed", description: "Triggered when an analysis fails" },
    { id: "usage.threshold", name: "Usage Threshold", description: "Triggered when usage reaches certain thresholds" },
    { id: "billing.invoice", name: "Billing Invoice", description: "Triggered when a new invoice is generated" },
    { id: "security.alert", name: "Security Alert", description: "Triggered for security-related events" },
  ]

  // Mutations
  const markAsReadMutation = api.notification.markAsRead.useMutation({
    onSuccess: () => {
      void utils?.notification.getUserNotifications.invalidate();
      void utils?.notification.getUnreadCount.invalidate();
      void utils?.notification.getNotificationStats.invalidate();
      toast.success("Notification marked as read");
    },
    onError: (error) => {
      toast.error("Failed to mark notification as read", {
        description: error.message,
      });
    },
  });

  const markAllAsReadMutation = api.notification.markAllAsRead.useMutation({
    onSuccess: () => {
      void utils?.notification.getUserNotifications.invalidate();
      void utils?.notification.getUnreadCount.invalidate();
      void utils?.notification.getNotificationStats.invalidate();
      toast.success("All notifications marked as read");
    },
    onError: (error) => {
      toast.error("Failed to mark all notifications as read", {
        description: error.message,
      });
    },
  });

  const deleteNotificationMutation = api.notification.deleteNotification.useMutation({
    onSuccess: () => {
      void utils?.notification.getUserNotifications.invalidate();
      void utils?.notification.getUnreadCount.invalidate();
      void utils?.notification.getNotificationStats.invalidate();
      toast.success("Notification deleted");
    },
    onError: (error) => {
      toast.error("Failed to delete notification", {
        description: error.message,
      });
    },
  });

  const deleteAllReadMutation = api.notification.deleteAllRead.useMutation({
    onSuccess: () => {
      void utils?.notification.getUserNotifications.invalidate();
      void utils?.notification.getUnreadCount.invalidate();
      void utils?.notification.getNotificationStats.invalidate();
      toast.success("All read notifications deleted");
    },
    onError: (error) => {
      toast.error("Failed to delete read notifications", {
        description: error.message,
      });
    },
  });

  const updateNotificationSettingsMutation = api.notification.updateNotificationSettings.useMutation({
    onSuccess: () => {
      void utils?.notification.getNotificationSettings.invalidate();
      toast.success("Notification settings updated successfully!");
    },
    onError: (error) => {
      toast.error("Failed to update notification settings", {
        description: error.message,
      });
    },
  });

  const createTestNotificationMutation = api.notification.createTestNotificationForAllUsers.useMutation({
    onSuccess: (data) => {
      void utils?.notification.getUserNotifications.invalidate();
      void utils?.notification.getUnreadCount.invalidate();
      void utils?.notification.getNotificationStats.invalidate();
      toast.success(data.message);
    },
    onError: (error) => {
      toast.error("Failed to create test notification", {
        description: error.message,
      });
    },
  });

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "SUCCESS":
        return <CheckCircle className="h-5 w-5 text-green-500" />
      case "WARNING":
        return <AlertCircle className="h-5 w-5 text-yellow-500" />
      case "ERROR":
        return <XCircle className="h-5 w-5 text-red-500" />
      case "INFO":
        return <Info className="h-5 w-5 text-blue-500" />
      default:
        return <Bell className="h-5 w-5 text-gray-500" />
    }
  }

  const markAsRead = (id: string) => {
    // Optimistic update
    utils?.notification.getUserNotifications.setData(
      { page: currentPage, limit: pageLimit },
      (oldData) => {
        if (!oldData) return oldData;
        return {
          ...oldData,
          notifications: oldData.notifications.map((notification) =>
            notification.id === id
              ? { ...notification, read: true, readAt: new Date() }
              : notification
          ),
        };
      }
    );
    
    // Optimistic update for unread count
    utils?.notification.getUnreadCount.setData(undefined, (oldData) => {
      if (!oldData) return oldData;
      return { unreadCount: Math.max(0, oldData.unreadCount - 1) };
    });

    // Optimistic update for stats
    utils?.notification.getNotificationStats.setData(undefined, (oldData) => {
      if (!oldData) return oldData;
      return {
        ...oldData,
        unreadCount: Math.max(0, oldData.unreadCount - 1),
        readCount: oldData.readCount + 1,
      };
    });

    markAsReadMutation.mutate({ id });
  }

  const markAllAsRead = () => {
    // Optimistic update
    utils?.notification.getUserNotifications.setData(
      { page: currentPage, limit: pageLimit },
      (oldData) => {
        if (!oldData) return oldData;
        return {
          ...oldData,
          notifications: oldData.notifications.map((notification) => ({
            ...notification,
            read: true,
            readAt: new Date(),
          })),
        };
      }
    );
    
    // Optimistic update for unread count
    utils?.notification.getUnreadCount.setData(undefined, () => ({ unreadCount: 0 }));

    // Optimistic update for stats
    utils?.notification.getNotificationStats.setData(undefined, (oldData) => {
      if (!oldData) return oldData;
      return {
        ...oldData,
        unreadCount: 0,
        readCount: oldData.totalCount,
      };
    });

    markAllAsReadMutation.mutate();
  }

  const deleteNotification = (id: string) => {
    // Optimistic update
    utils?.notification.getUserNotifications.setData(
      { page: currentPage, limit: pageLimit },
      (oldData) => {
        if (!oldData) return oldData;
        const deletedNotification = oldData.notifications.find(n => n.id === id);
        const wasUnread = deletedNotification?.read === false;
        
        return {
          ...oldData,
          notifications: oldData.notifications.filter((notification) => notification.id !== id),
          pagination: {
            ...oldData.pagination,
            totalCount: oldData.pagination.totalCount - 1,
          },
        };
      }
    );
    
    // Optimistic update for unread count if deleted notification was unread
    utils?.notification.getUserNotifications.setData(
      { page: currentPage, limit: pageLimit },
      (oldData) => {
        if (!oldData) return oldData;
        const deletedNotification = oldData.notifications.find(n => n.id === id);
        const wasUnread = deletedNotification?.read === false;
        
        if (wasUnread) {
          utils?.notification.getUnreadCount.setData(undefined, (oldUnreadData) => {
            if (!oldUnreadData) return oldUnreadData;
            return { unreadCount: Math.max(0, oldUnreadData.unreadCount - 1) };
          });
        }
        
        return oldData;
      }
    );

    // Optimistic update for stats
    utils?.notification.getNotificationStats.setData(undefined, (oldData) => {
      if (!oldData) return oldData;
      const deletedNotification = oldData.notifications?.find(n => n.id === id);
      const wasUnread = deletedNotification?.read === false;
      
      return {
        ...oldData,
        totalCount: oldData.totalCount - 1,
        unreadCount: wasUnread ? Math.max(0, oldData.unreadCount - 1) : oldData.unreadCount,
        readCount: wasUnread ? oldData.readCount : Math.max(0, oldData.readCount - 1),
      };
    });

    deleteNotificationMutation.mutate({ id });
  }

  const deleteAllRead = () => {
    deleteAllReadMutation.mutate();
  }

  const saveSettings = () => {
    updateNotificationSettingsMutation.mutate(settings);
  }

  const createTestNotification = () => {
    createTestNotificationMutation.mutate({
      type: "INFO",
      category: "SYSTEM",
      title: "Test Notification",
      message: "This is a test notification created by admin to verify the notification system is working properly.",
    });
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Notifications</h1>
          <p className="text-muted-foreground mt-2">Manage your notification preferences and view recent alerts</p>
        </div>
        <div className="flex items-center gap-2">
          {/* Hidden test button - uncomment to show */}
          {/* <Button 
            onClick={createTestNotification}
            variant="outline"
            disabled={createTestNotificationMutation.isPending}
          >
            {createTestNotificationMutation.isPending ? "Creating..." : "Test Notification"}
          </Button> */}
        </div>
      </div>

      <Tabs defaultValue="inbox" className="space-y-6">
        <TabsList>
          <TabsTrigger value="inbox">
            Inbox
            <Badge variant="secondary" className="ml-2">
              {unreadCount?.unreadCount ?? 0}
            </Badge>
          </TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="inbox" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Bell className="h-5 w-5" />
                  <span>Recent Notifications</span>
                </div>
                <div className="flex items-center space-x-2">
                  {/* Hidden test button - uncomment to show */}
                  {/* <Button
                    variant="outline"
                    size="sm"
                    onClick={createTestNotification}
                    disabled={createTestNotificationMutation.isPending}
                  >
                    {createTestNotificationMutation.isPending ? "Creating..." : "Test Notification"}
                  </Button> */}
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={markAllAsRead}
                    disabled={markAllAsReadMutation.isPending}
                  >
                    {markAllAsReadMutation.isPending ? "Marking..." : "Mark All Read"}
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={deleteAllRead}
                    disabled={deleteAllReadMutation.isPending}
                  >
                    {deleteAllReadMutation.isPending ? "Deleting..." : "Delete Read"}
                  </Button>
                </div>
              </CardTitle>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <div className="space-y-4">
                  {Array.from({ length: 3 }).map((_, i) => (
                    <div key={i} className="flex items-start space-x-4 p-4 rounded-lg border animate-pulse">
                      <div className="w-5 h-5 bg-gray-200 rounded-full"></div>
                      <div className="flex-1 space-y-2">
                        <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                        <div className="h-3 bg-gray-200 rounded w-full"></div>
                        <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : notifications.length === 0 ? (
                <div className="text-center py-8">
                  <Bell className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No notifications</h3>
                  <p className="text-gray-500">You're all caught up! No new notifications.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {notifications.map((notification) => (
                    <div
                      key={notification.id}
                      className={`flex items-start space-x-4 p-4 rounded-lg border ${
                        !notification.read ? "bg-muted/50" : ""
                      }`}
                    >
                      <div className="flex-shrink-0 mt-1">{getNotificationIcon(notification.type)}</div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between">
                          <div>
                            <h3 className="font-medium">{notification.title}</h3>
                            <p className="text-sm text-muted-foreground mt-1">{notification.message}</p>
                            <div className="flex items-center space-x-2 mt-2">
                              <Clock className="h-3 w-3 text-muted-foreground" />
                              <span className="text-xs text-muted-foreground">
                                {formatDistanceToNow(new Date(notification.createdAt), { addSuffix: true })}
                              </span>
                            </div>
                          </div>
                          <div className="flex items-center space-x-2">
                            {!notification.read && (
                              <Badge variant="secondary" className="text-xs">
                                New
                              </Badge>
                            )}
                            {!notification.read && (
                              <Button 
                                variant="ghost" 
                                size="sm" 
                                onClick={() => markAsRead(notification.id)}
                                disabled={markAsReadMutation.isPending}
                              >
                                <Check className="h-4 w-4" />
                              </Button>
                            )}
                            <Button 
                              variant="ghost" 
                              size="sm" 
                              onClick={() => deleteNotification(notification.id)}
                              disabled={deleteNotificationMutation.isPending}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                  
                  {/* Pagination */}
                  {pagination && pagination.totalPages > 1 && (
                    <div className="flex items-center justify-between pt-4 border-t">
                      <div className="text-sm text-gray-600">
                        Showing {((pagination.page - 1) * pagination.limit) + 1} to {Math.min(pagination.page * pagination.limit, pagination.totalCount)} of {pagination.totalCount} notifications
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
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="settings" className="space-y-6">
          {loadingSettings ? (
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <div className="h-6 bg-gray-200 rounded animate-pulse"></div>
                  <div className="h-4 bg-gray-200 rounded w-2/3 animate-pulse"></div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-3 gap-4">
                    {Array.from({ length: 3 }).map((_, i) => (
                      <div key={i} className="text-center">
                        <div className="h-8 bg-gray-200 rounded animate-pulse mb-2"></div>
                        <div className="h-4 bg-gray-200 rounded animate-pulse"></div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
              <div className="grid gap-6 md:grid-cols-2">
                {Array.from({ length: 2 }).map((_, i) => (
                  <Card key={i}>
                    <CardHeader>
                      <div className="h-6 bg-gray-200 rounded animate-pulse mb-2"></div>
                      <div className="h-4 bg-gray-200 rounded w-3/4 animate-pulse"></div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {Array.from({ length: 4 }).map((_, j) => (
                        <div key={j} className="flex items-center justify-between">
                          <div className="flex-1">
                            <div className="h-4 bg-gray-200 rounded w-1/2 animate-pulse mb-1"></div>
                            <div className="h-3 bg-gray-200 rounded w-3/4 animate-pulse"></div>
                          </div>
                          <div className="w-12 h-6 bg-gray-200 rounded animate-pulse"></div>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          ) : (
            <>
              {/* Statistics Card */}
              <Card>
            <CardHeader>
              <CardTitle>Notification Statistics</CardTitle>
              <CardDescription>Overview of your notification activity</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <p className="text-2xl font-bold">{notificationStats?.totalCount ?? 0}</p>
                  <p className="text-sm text-muted-foreground">Total</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-blue-600">{notificationStats?.unreadCount ?? 0}</p>
                  <p className="text-sm text-muted-foreground">Unread</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-green-600">{notificationStats?.readCount ?? 0}</p>
                  <p className="text-sm text-muted-foreground">Read</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Mail className="h-5 w-5" />
                  <span>Email Notifications</span>
                </CardTitle>
                <CardDescription>Configure which email notifications you want to receive</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label htmlFor="email-enabled">Enable Email Notifications</Label>
                  <Switch
                    id="email-enabled"
                    checked={settings.email.enabled}
                    onCheckedChange={(checked) =>
                      setSettings((prev) => ({
                        ...prev,
                        email: { ...prev.email, enabled: checked },
                      }))
                    }
                  />
                </div>

                <Separator />

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="api-alerts">API Alerts</Label>
                      <p className="text-sm text-muted-foreground">Notifications about API status and errors</p>
                    </div>
                    <Switch
                      id="api-alerts"
                      checked={settings.email.apiAlerts}
                      disabled={!settings.email.enabled}
                      onCheckedChange={(checked) =>
                        setSettings((prev) => ({
                          ...prev,
                          email: { ...prev.email, apiAlerts: checked },
                        }))
                      }
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="usage-alerts">Usage Alerts</Label>
                      <p className="text-sm text-muted-foreground">Notifications about usage limits and quotas</p>
                    </div>
                    <Switch
                      id="usage-alerts"
                      checked={settings.email.usageAlerts}
                      disabled={!settings.email.enabled}
                      onCheckedChange={(checked) =>
                        setSettings((prev) => ({
                          ...prev,
                          email: { ...prev.email, usageAlerts: checked },
                        }))
                      }
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="billing-alerts">Billing Alerts</Label>
                      <p className="text-sm text-muted-foreground">Notifications about payments and invoices</p>
                    </div>
                    <Switch
                      id="billing-alerts"
                      checked={settings.email.billingAlerts}
                      disabled={!settings.email.enabled}
                      onCheckedChange={(checked) =>
                        setSettings((prev) => ({
                          ...prev,
                          email: { ...prev.email, billingAlerts: checked },
                        }))
                      }
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="security-alerts">Security Alerts</Label>
                      <p className="text-sm text-muted-foreground">Important security notifications</p>
                    </div>
                    <Switch
                      id="security-alerts"
                      checked={settings.email.securityAlerts}
                      disabled={!settings.email.enabled}
                      onCheckedChange={(checked) =>
                        setSettings((prev) => ({
                          ...prev,
                          email: { ...prev.email, securityAlerts: checked },
                        }))
                      }
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="product-updates">Product Updates</Label>
                      <p className="text-sm text-muted-foreground">New features and product announcements</p>
                    </div>
                    <Switch
                      id="product-updates"
                      checked={settings.email.productUpdates}
                      disabled={!settings.email.enabled}
                      onCheckedChange={(checked) =>
                        setSettings((prev) => ({
                          ...prev,
                          email: { ...prev.email, productUpdates: checked },
                        }))
                      }
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="marketing">Marketing</Label>
                      <p className="text-sm text-muted-foreground">Promotional content and newsletters</p>
                    </div>
                    <Switch
                      id="marketing"
                      checked={settings.email.marketing}
                      disabled={!settings.email.enabled}
                      onCheckedChange={(checked) =>
                        setSettings((prev) => ({
                          ...prev,
                          email: { ...prev.email, marketing: checked },
                        }))
                      }
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Smartphone className="h-5 w-5" />
                  <span>Push Notifications</span>
                </CardTitle>
                <CardDescription>Configure browser push notifications</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label htmlFor="push-enabled">Enable Push Notifications</Label>
                  <Switch
                    id="push-enabled"
                    checked={settings.push.enabled}
                    onCheckedChange={(checked) =>
                      setSettings((prev) => ({
                        ...prev,
                        push: { ...prev.push, enabled: checked },
                      }))
                    }
                  />
                </div>

                <Separator />

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="push-api-alerts">API Alerts</Label>
                      <p className="text-sm text-muted-foreground">Critical API notifications</p>
                    </div>
                    <Switch
                      id="push-api-alerts"
                      checked={settings.push.apiAlerts}
                      disabled={!settings.push.enabled}
                      onCheckedChange={(checked) =>
                        setSettings((prev) => ({
                          ...prev,
                          push: { ...prev.push, apiAlerts: checked },
                        }))
                      }
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="push-usage-alerts">Usage Alerts</Label>
                      <p className="text-sm text-muted-foreground">Usage threshold notifications</p>
                    </div>
                    <Switch
                      id="push-usage-alerts"
                      checked={settings.push.usageAlerts}
                      disabled={!settings.push.enabled}
                      onCheckedChange={(checked) =>
                        setSettings((prev) => ({
                          ...prev,
                          push: { ...prev.push, usageAlerts: checked },
                        }))
                      }
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="push-billing-alerts">Billing Alerts</Label>
                      <p className="text-sm text-muted-foreground">Payment and billing notifications</p>
                    </div>
                    <Switch
                      id="push-billing-alerts"
                      checked={settings.push.billingAlerts}
                      disabled={!settings.push.enabled}
                      onCheckedChange={(checked) =>
                        setSettings((prev) => ({
                          ...prev,
                          push: { ...prev.push, billingAlerts: checked },
                        }))
                      }
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="push-security-alerts">Security Alerts</Label>
                      <p className="text-sm text-muted-foreground">Security-related notifications</p>
                    </div>
                    <Switch
                      id="push-security-alerts"
                      checked={settings.push.securityAlerts}
                      disabled={!settings.push.enabled}
                      onCheckedChange={(checked) =>
                        setSettings((prev) => ({
                          ...prev,
                          push: { ...prev.push, securityAlerts: checked },
                        }))
                      }
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Globe className="h-5 w-5" />
                <span>Webhook Notifications</span>
              </CardTitle>
              <CardDescription>Configure webhook endpoints for real-time notifications</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <Label htmlFor="webhook-enabled">Enable Webhooks</Label>
                <Switch
                  id="webhook-enabled"
                  checked={settings.webhook.enabled}
                  onCheckedChange={(checked) =>
                    setSettings((prev) => ({
                      ...prev,
                      webhook: { ...prev.webhook, enabled: checked },
                    }))
                  }
                />
              </div>

              {settings.webhook.enabled && (
                <>
                  <div className="space-y-2">
                    <Label htmlFor="webhook-url">Webhook URL</Label>
                    <Input
                      id="webhook-url"
                      placeholder="https://your-app.com/webhook"
                      value={settings.webhook.url}
                      onChange={(e) =>
                        setSettings((prev) => ({
                          ...prev,
                          webhook: { ...prev.webhook, url: e.target.value },
                        }))
                      }
                    />
                    <p className="text-sm text-muted-foreground">
                      The endpoint where webhook notifications will be sent
                    </p>
                  </div>

                  <div className="space-y-3">
                    <Label>Events to Subscribe</Label>
                    {webhookEvents.map((event) => (
                      <div key={event.id} className="flex items-start space-x-3">
                        <input
                          type="checkbox"
                          id={event.id}
                          className="mt-1"
                          checked={settings.webhook.events.includes(event.id)}
                          onChange={(e) => {
                            const checked = e.target.checked
                            setSettings((prev) => ({
                              ...prev,
                              webhook: {
                                ...prev.webhook,
                                events: checked
                                  ? [...prev.webhook.events, event.id]
                                  : prev.webhook.events.filter((id) => id !== event.id),
                              },
                            }))
                          }}
                        />
                        <div className="flex-1">
                          <Label htmlFor={event.id} className="cursor-pointer">
                            {event.name}
                          </Label>
                          <p className="text-sm text-muted-foreground">{event.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <Button>Test Webhook</Button>
                </>
              )}
            </CardContent>
          </Card>

          <div className="flex justify-end">
            <Button 
              onClick={saveSettings}
              disabled={updateNotificationSettingsMutation.isPending}
            >
              {updateNotificationSettingsMutation.isPending ? "Saving..." : "Save Settings"}
            </Button>
          </div>
            </>
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}
