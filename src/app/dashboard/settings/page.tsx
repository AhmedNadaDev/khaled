"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Copy, User, Book } from "lucide-react"
import { useSession } from "next-auth/react";
import { useEffect, useState, useRef } from "react";
import { api } from "@/trpc/react";
import { toast } from "sonner";
import { useActiveTeam } from "@/hooks/use-active-team";

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import * as React from "react";

import Link from "next/link"
import { UserFeatureUsageSync } from "@/components/UserFeatureUsageSync"
import { CopyButton } from "@/components/CopyButton"
import { CopyInputField } from "@/components/CopyInputField"



interface listIntegration {
  id?: number,
  name?: string
  description?: string
  connected: boolean
  icon?: string
  apiKey: string
  secretKey: string
}
export default function SettingsPage() {
  const { data: session } = useSession();
  const { activeTeam } = useActiveTeam(); // Get active team from context
  const utils = api.useUtils();

  console.log('Session data:', session);
  const brandQuery = api.brand.getMyBrand.useQuery(undefined, { enabled: !!session?.user });
  const updateBrand = api.brand.updateBrand.useMutation();
  const [brandForm, setBrandForm] = useState({ name: "", description: "", website: "", logo: "", brandColor: "#3B82F6" });
  const [logoPreview, setLogoPreview] = useState<string>("");
  const [uploading, setUploading] = useState(false);
  // Hapus state brandMsg
  // const [brandMsg, setBrandMsg] = useState("");
  const [openSuccessDialog, setOpenSuccessDialog] = useState(false);
  const [showBrandForm, setShowBrandForm] = useState(false);

  const userQuery = api.auth.getMyProfile.useQuery(undefined, { enabled: !!session?.user });
  const updateProfile = api.auth.updateProfile.useMutation();
  const updateNotificationPreferences = api.auth.updateNotificationPreferences.useMutation();
  const updateAppearanceSettings = api.auth.updateAppearanceSettings.useMutation();

  // Integration mutations
  const getUserIntegrations = api.auth.getUserIntegrations.useQuery(undefined, { 
    enabled: !!session?.user,
    staleTime: 5 * 60 * 1000, // Data considered fresh for 5 minutes
    cacheTime: 10 * 60 * 1000, // Cache for 10 minutes
    refetchOnWindowFocus: false, // Don't refetch when window gains focus
    refetchOnMount: false, // Don't refetch when component mounts again
  });
  const connectIntegration = api.auth.connectIntegration.useMutation();
  const disconnectIntegration = api.auth.disconnectIntegration.useMutation();
  const updateIntegrationCredentials = api.auth.updateIntegrationCredentials.useMutation();
  const initializeUserIntegrations = api.auth.initializeUserIntegrations.useMutation();
  const [profileForm, setProfileForm] = useState({ firstName: "", lastName: "", email: "", bio: "", timezone: "utc" });
  const [profileImage, setProfileImage] = useState<string>("");
  const [isUploading, setIsUploading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Notification preferences state
  const [notificationPreferences, setNotificationPreferences] = useState({
    emailNotifications: true,
    pushNotifications: true,
    salesAlerts: true,
    weeklyReports: true,
    lowStockAlerts: true,
  });
  const [isSavingNotifications, setIsSavingNotifications] = useState(false);

  // Appearance preferences state
  const [appearanceSettings, setAppearanceSettings] = useState({
    theme: 'system' as 'light' | 'dark' | 'system',
    accentColor: '#3B82F6',
    compactMode: false,
  });
  const [isSavingAppearance, setIsSavingAppearance] = useState(false);

  // Integration setup modal state
  const [showSetupModal, setShowSetupModal] = useState(false);
  const [selectedIntegration, setSelectedIntegration] = useState<listIntegration | null>(null);
  const [setupForm, setSetupForm] = useState({
    apiKey: '',
    secretKey: '',
    additionalField1: '',
    additionalField2: '',
  });

  useEffect(() => {
    if (userQuery.data) {
      console.log('User query data:', userQuery.data);
      const [firstName, ...lastNameArr] = (userQuery.data.name || "").split(" ");
      setProfileForm({
        firstName: firstName || "",
        lastName: lastNameArr.join(" ") || "",
        email: userQuery.data.email || "",
        bio: userQuery.data.bio || "",
        timezone: userQuery.data.timezone || "utc",
      });
      setProfileImage(userQuery.data.image || "");

      // Initialize notification preferences
      setNotificationPreferences({
        emailNotifications: userQuery.data.emailNotifications ?? true,
        pushNotifications: userQuery.data.pushNotifications ?? true,
        salesAlerts: userQuery.data.salesAlerts ?? true,
        weeklyReports: userQuery.data.weeklyReports ?? true,
        lowStockAlerts: userQuery.data.lowStockAlerts ?? true,
      });

      // Initialize appearance preferences
      setAppearanceSettings({
        theme: (userQuery.data.theme as 'light' | 'dark' | 'system') ?? 'system',
        accentColor: userQuery.data.accentColor ?? '#3B82F6',
        compactMode: userQuery.data.compactMode ?? false,
      });
    }
  }, [userQuery.data]);

  const handleProfileInput = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setProfileForm(f => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleNotificationChange = (field: keyof typeof notificationPreferences, value: boolean) => {
    setNotificationPreferences(prev => ({ ...prev, [field]: value }));
  };

  const handleSaveNotificationPreferences = async () => {
    setIsSavingNotifications(true);
    try {
      await updateNotificationPreferences.mutateAsync(notificationPreferences);
      toast.success("Notification preferences updated successfully!");
    } catch (error: any) {
      console.error('Update notification error:', error);
      toast.error(`Update failed: ${error.message || "Failed to update notification preferences"}`);
    } finally {
      setIsSavingNotifications(false);
    }
  };

  const handleAppearanceChange = (field: keyof typeof appearanceSettings, value: any) => {
    setAppearanceSettings(prev => ({ ...prev, [field]: value }));
  };

  const handleSaveAppearanceSettings = async () => {
    setIsSavingAppearance(true);
    try {
      await updateAppearanceSettings.mutateAsync(appearanceSettings);
      toast.success("Appearance settings updated successfully!");
    } catch (error: any) {
      console.error('Update appearance error:', error);
      toast.error(`Update failed: ${error.message || "Failed to update appearance settings"}`);
    } finally {
      setIsSavingAppearance(false);
    }
  };

  const handleIntegrationAction = async (integration: listIntegration, action: 'connect' | 'disconnect') => {
    try {
      if (action === 'connect') {
        if (integration.name === "Developer Keys") {
          // Reconnect Developer Keys - generate new valid keys
          if (!apiKey?.id) {
            toast.error("No API key found. Please check your subscription.");
            return;
          }

          const result = await reconnectApiKey.mutateAsync({
            id: apiKey.id
          });

          // Update local state with new keys
          setIntegration(prev =>
            prev.map(item =>
              item.name === "Developer Keys"
                ? { ...item, connected: true, apiKey: result.key, secretKey: result.secret }
                : item
            )
          );

          // Refresh API key data
          refetchApiKey();

          toast.success("Developer Keys reconnected successfully with new keys!");
        } else {
          // Connect other integrations
          await connectIntegration.mutateAsync({
            integrationName: integration.name || "",
            apiKey: integration.apiKey,
            secretKey: integration.secretKey,
          });
          toast.success(`${integration.name} connected successfully!`);
        }
      } else {
        if (integration.name === "Developer Keys") {
          // Disconnect Developer Keys - invalidate keys
          if (!apiKey?.id) {
            toast.error("No API key found. Please check your subscription.");
            return;
          }

          const result = await disconnectApiKey.mutateAsync({
            id: apiKey.id
          });

          // Update local state with invalid keys
          setIntegration(prev =>
            prev.map(item =>
              item.name === "Developer Keys"
                ? { ...item, connected: false, apiKey: result.key, secretKey: result.secret }
                : item
            )
          );

          // Hide credentials
          setShowCredentials(null);

          // Refresh API key data
          refetchApiKey();

          toast.success("Developer Keys disconnected! API keys are now invalid.");
        } else {
          // Disconnect other integrations
          await disconnectIntegration.mutateAsync({
            integrationName: integration.name || "",
          });
          toast.success(`${integration.name} disconnected successfully!`);

          // Only reset credentials view if we're disconnecting the currently shown integration
          if (showCredentials !== null) {
            setShowCredentials(null);
          }
        }
      }

      // Refresh integrations data
      getUserIntegrations.refetch();
    } catch (error: any) {
      console.error(`Integration ${action} error:`, error);
      toast.error(`${action === 'connect' ? 'Connection' : 'Disconnection'} failed: ${error.message}`);
    }
  };

  const toggleCredentials = (index: number) => {
    setShowCredentials(showCredentials === index ? null : index);
  };

  const isApiKeyValid = (key: string | undefined) => {
    return key && !key.startsWith('DISCONNECTED_');
  };

  const handleRegenerateKeys = async (integration: listIntegration) => {
    try {
      // Only regenerate Developer Keys API keys
      if (integration.name !== "Developer Keys") {
        toast.error("Only Developer Keys can be regenerated");
        return;
      }

      // Debug: Log API key data
      console.log('API Key data:', apiKey);
      console.log('API Key ID:', apiKey?.id);
      console.log('API Key Key:', apiKey?.key);
      console.log('API Key Secret:', apiKey?.secret);

      // Get current API key ID - try multiple approaches
      const apiKeyId = apiKey?.id;

      if (!apiKeyId) {
        // Fallback: try to get from subscription data
        console.log('No API key ID found, trying alternative approach...');

        // For now, show error with more details
        toast.error(`API Key ID not found. Data: ${JSON.stringify(apiKey)}`);
        return;
      }

      // Call the correct regenerate function for API keys
      const result = await regenerateApiKey.mutateAsync({
        id: apiKeyId
      });

      // Update local state with real regenerated keys
      setIntegration(prev =>
        prev.map(item =>
          item.name === "Developer Keys"
            ? { ...item, apiKey: result.key, secretKey: result.secret }
            : item
        )
      );

      toast.success("Developer Keys regenerated successfully!");

      // Refresh API key data
      refetchApiKey();
    } catch (error: any) {
      console.error('Regenerate keys error:', error);
      toast.error(`Failed to regenerate keys: ${error.message}`);
    }
  };

  const handleSetupIntegration = (integration: listIntegration) => {
    setSelectedIntegration(integration);
    setSetupForm({
      apiKey: '',
      secretKey: '',
      additionalField1: '',
      additionalField2: '',
    });
    setShowSetupModal(true);
  };

  const handleSetupSubmit = async () => {
    if (!selectedIntegration) return;

    try {
      // For now, just show success message (backend not implemented yet)
      toast.success(`${selectedIntegration.name} setup completed successfully!`);

      // Update local state to show as connected
      setIntegration(prev =>
        prev.map(item =>
          item.name === selectedIntegration.name
            ? {
                ...item,
                connected: true,
                apiKey: setupForm.apiKey,
                secretKey: setupForm.secretKey
              }
            : item
        )
      );

      setShowSetupModal(false);
      setSelectedIntegration(null);
      setSetupForm({ apiKey: '', secretKey: '', additionalField1: '', additionalField2: '' });

      // Reset credentials view to show newly connected integration
      setShowCredentials(null);
    } catch (error: any) {
      console.error('Setup integration error:', error);
      toast.error(`Setup failed: ${error.message}`);
    }
  };

  const getSetupFields = (integrationName: string) => {
    switch (integrationName) {
      case 'Shopify':
        return [
          { name: 'apiKey', label: 'API Key', placeholder: 'Enter your Shopify API key' },
          { name: 'secretKey', label: 'API Secret', placeholder: 'Enter your Shopify API secret' },
          { name: 'additionalField1', label: 'Store URL', placeholder: 'https://your-store.myshopify.com' },
          { name: 'additionalField2', label: 'API Version', placeholder: '2024-01' }
        ];
      case 'Google Analytics':
        return [
          { name: 'apiKey', label: 'Service Account Email', placeholder: 'analytics@project.iam.gserviceaccount.com' },
          { name: 'secretKey', label: 'Private Key', placeholder: '-----BEGIN PRIVATE KEY-----...' },
          { name: 'additionalField1', label: 'Property ID', placeholder: '123456789' },
          { name: 'additionalField2', label: 'View ID', placeholder: '123456789' }
        ];
      case 'Mailchimp':
        return [
          { name: 'apiKey', label: 'API Key', placeholder: 'Enter your Mailchimp API key' },
          { name: 'secretKey', label: 'Server Prefix', placeholder: 'us1' },
          { name: 'additionalField1', label: 'Audience ID', placeholder: 'Enter audience/list ID' },
          { name: 'additionalField2', label: 'Webhook URL', placeholder: 'https://your-domain.com/webhook' }
        ];
      case 'Stripe':
        return [
          { name: 'apiKey', label: 'Publishable Key', placeholder: 'pk_test_...' },
          { name: 'secretKey', label: 'Secret Key', placeholder: 'sk_test_...' },
          { name: 'additionalField1', label: 'Webhook Secret', placeholder: 'whsec_...' },
          { name: 'additionalField2', label: 'Account ID', placeholder: 'acct_...' }
        ];
      default:
        return [
          { name: 'apiKey', label: 'API Key', placeholder: 'Enter your API key' },
          { name: 'secretKey', label: 'Secret Key', placeholder: 'Enter your secret key' }
        ];
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    console.log('File input changed:', e.target.files);
    const file = e.target.files?.[0];
    if (!file) {
      console.log('No file selected');
      return;
    }
    console.log('File selected:', file.name, file.type, file.size);

    // Validate file type
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif'];
    if (!allowedTypes.includes(file.type)) {
      toast.error("Invalid file type. Only JPG, PNG, and GIF files are allowed.");
      return;
    }

    // Validate file size (1MB max)
    if (file.size > 1024 * 1024) {
      toast.error("File too large. Maximum file size is 1MB.");
      return;
    }

    setIsUploading(true);
    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('userId', session?.user?.id || '');

      const response = await fetch('/api/upload-profile-image', {
        method: 'POST',
        body: formData,
      });

      const result = await response.json();

      if (result.url) {
        setProfileImage(result.url);
        toast.success("Profile image uploaded successfully!");
      } else {
        throw new Error(result.error || 'Upload failed');
      }
    } catch (error) {
      console.error('Upload error:', error);
      toast.error(`Upload failed: ${error instanceof Error ? error.message : "Failed to upload image"}`);
    } finally {
      setIsUploading(false);
    }
  };

  const handleSaveProfile = async () => {
    if (!profileForm.firstName.trim() || !profileForm.lastName.trim() || !profileForm.email.trim()) {
      toast.error("Please fill in all required fields.");
      return;
    }

    console.log('Saving profile with data:', {
      firstName: profileForm.firstName.trim(),
      lastName: profileForm.lastName.trim(),
      email: profileForm.email.trim(),
      bio: profileForm.bio?.trim() || "",
      timezone: profileForm.timezone,
      image: profileImage,
    });

    setIsSaving(true);
    try {
      await updateProfile.mutateAsync({
        firstName: profileForm.firstName.trim(),
        lastName: profileForm.lastName.trim(),
        email: profileForm.email.trim(),
        bio: profileForm.bio?.trim() || "",
        timezone: profileForm.timezone,
        image: profileImage,
      });

      toast.success("Profile updated successfully!");

      // Refetch user data
      await userQuery.refetch();
    } catch (error: any) {
      console.error('Update error:', error);
      toast.error(`Update failed: ${error.message || "Failed to update profile"}`);
    } finally {
      setIsSaving(false);
    }
  };

  useEffect(() => {
    if (brandQuery.data) {
      setBrandForm({
        name: brandQuery.data.name || "",
        description: brandQuery.data.description || "",
        website: brandQuery.data.website || "",
        logo: brandQuery.data.logo || "",
        brandColor: brandQuery.data.brandColor || localStorage.getItem('brandColor') || "#3B82F6",
      });
      setLogoPreview(brandQuery.data.logo || "");
    }
  }, [brandQuery.data]);

  const handleBrandInput = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    let value = e.target.value;

    // Auto-format hex color input
    if (e.target.name === 'brandColor') {
      // Remove any non-hex characters
      value = value.replace(/[^0-9A-Fa-f#]/g, '');

      // Ensure it starts with #
      if (value && !value.startsWith('#')) {
        value = '#' + value;
      }

      // Limit length to 7 characters (#RRGGBB)
      if (value.length > 7) {
        value = value.substring(0, 7);
      }

      // Save to localStorage for persistence
      if (value && value.length >= 4) {
        localStorage.setItem('brandColor', value);
      }
    }

    setBrandForm(f => ({ ...f, [e.target.name]: value }));
  };
  const handleBrandLogo = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !session?.user?.id) return;
    setUploading(true);
    const formData = new FormData();
    formData.append("file", file);
    formData.append("userId", session.user.id);
    const res = await fetch("/api/upload-brand-logo", { method: "POST", body: formData });
    const data = await res.json();
    setUploading(false);
    if (data.url) {
      setBrandForm(f => ({ ...f, logo: data.url }));
      setLogoPreview(data.url);
    } else {
      toast.error(`Logo upload failed: ${data.error || "Failed to upload logo"}`);
    }
  };
  const handleBrandSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validate brand color
    const hexColorRegex = /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/;
    if (!hexColorRegex.test(brandForm.brandColor)) {
      toast.error("Invalid Brand Color. Please enter a valid hex color code (e.g., #3B82F6)");
      return;
    }

    // Ensure brandColor is included in the form data
    const formData = {
      ...brandForm,
      id: brandQuery.data?.id || "",
    };
    updateBrand.mutate(formData, {
      onSuccess: () => {
        toast.success(`Brand Updated Successfully! 🎨\nYour brand "${brandForm.name}" has been updated with the new color scheme.`);
      },
      onError: err => {
        toast.error(`Update Failed: ${err.message || "Failed to update brand. Please try again."}`);
      },
    });
  };



  // Get API key based on active team
  const { data: apiKey, isLoading: isApiKey, error, refetch: refetchApiKey } = api.licenseKey.getTeamApiKey.useQuery(
    { teamId: activeTeam?.id || "" },
    { 
      enabled: !!activeTeam?.id,
      retry: false,
      staleTime: 5 * 60 * 1000,
      cacheTime: 10 * 60 * 1000,
      refetchOnWindowFocus: false,
      refetchOnMount: false,
      onError: (error) => {
        console.log("No API key found for active team:", error.message);
      }
    }
  );
  const regenerateApiKey = api.licenseKey.regenerate.useMutation();
  const disconnectApiKey = api.licenseKey.disconnect.useMutation();
  const reconnectApiKey = api.licenseKey.reconnect.useMutation();
  const [showCredentials, setShowCredentials] = useState<number | null>(null);
  const length = 20
  const [integrations, setIntegration] = useState<listIntegration[]>([
    {
      id: 1,
      name: "Developer Keys",
      description: "Manage your API keys and secret tokens for secure integration.",
      connected: true,
      icon: "🧩",
      apiKey: "",
      secretKey: "",
    },
    {
      id: 2,
      name: "Shopify",
      description: "Sync your Shopify store data",
      connected: false,
      icon: "🛍️",
      apiKey: "",
      secretKey: "",
    },
    {
      id: 3,
      name: "Google Analytics",
      description: "Track website analytics",
      connected: false,
      icon: "📊",
      apiKey: "",
      secretKey: "",
    },
    {
      id: 4,
      name: "Mailchimp",
      description: "Email marketing integration",
      connected: false,
      icon: "📧",
      apiKey: "",
      secretKey: "",
    },
    {
      id: 5,
      name: "Stripe",
      description: "Payment processing",
      connected: false,
      icon: "💳",
      apiKey: "",
      secretKey: "",
    },
  ])

  // Single useEffect to manage all integration states
  useEffect(() => {
    if (getUserIntegrations.data) {
      const dbIntegrations = getUserIntegrations.data;
      setIntegration((prev) =>
        prev.map((item) => {
          const dbIntegration = dbIntegrations.find(db => db.integrationName === item.name || "");

          if (item.name === "Developer Keys") {
            // Developer Keys: Check if API key is valid
            const isValid = isApiKeyValid(apiKey?.key || "");
            return {
              ...item,
              connected: isValid, // Connected only if API key is valid
              apiKey: apiKey?.key || "",
              secretKey: apiKey?.secret || "",
            };
          } else if (dbIntegration && item.name) {
            // Other integrations: Use database data
            return {
              ...item,
              connected: dbIntegration.isConnected || false,
              apiKey: dbIntegration.apiKey || "",
              secretKey: dbIntegration.secretKey || "",
            };
          }
          // Default return with safe values
          return {
            ...item,
            connected: false,
            apiKey: "",
            secretKey: "",
          };
        })
      );
    }
  }, [getUserIntegrations.data, apiKey]);

  // Initialize integrations on mount
  useEffect(() => {
    if (session?.user && !getUserIntegrations.isLoading && !getUserIntegrations.data) {
      initializeUserIntegrations.mutate(undefined, {
        onSuccess: () => {
          // Invalidate cache to trigger refetch
          utils.auth.getUserIntegrations.invalidate();
        }
      });
    }
  }, [session?.user, getUserIntegrations.isLoading, getUserIntegrations.data, initializeUserIntegrations, utils.auth.getUserIntegrations]);

  // Security settings state
  const { data: securitySettings, refetch: refetchSecuritySettings, isLoading: loadingSecurity } = api.auth.getSecuritySettings.useQuery(undefined, { enabled: !!session?.user });
  const updateSecuritySettings = api.auth.updateSecuritySettings.useMutation();
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);
  const [loginNotifEnabled, setLoginNotifEnabled] = useState(true);

  useEffect(() => {
    if (securitySettings) {
      setTwoFactorEnabled(securitySettings.twoFactorEnabled);
      setLoginNotifEnabled(securitySettings.loginNotificationEnabled);
    }
  }, [securitySettings]);

  const handleUpdateSecurity = async (field: "twoFactorEnabled" | "loginNotificationEnabled", value: boolean) => {
    await updateSecuritySettings.mutateAsync({ [field]: value });
    refetchSecuritySettings();
    toast.success("Security settings updated");
  };

  // State untuk form ganti password
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [passwordSuccess, setPasswordSuccess] = useState("");
  const updatePassword = api.auth.updatePassword.useMutation();

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordError("");
    setPasswordSuccess("");
    if (!newPassword || !confirmPassword) {
      setPasswordError("Please fill all password fields.");
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordError("New password and confirmation do not match.");
      return;
    }
    if (newPassword.length < 6) {
      setPasswordError("Password must be at least 6 characters.");
      return;
    }
    try {
      await updatePassword.mutateAsync({ password: newPassword });
      setPasswordSuccess("Password updated successfully.");
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (err: any) {
      setPasswordError(err?.message || "Failed to update password.");
    }
  };


  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground">Manage your account settings and preferences</p>
      </div>

      <Tabs defaultValue="profile" className="space-y-4">
          <TabsList className="grid w-full grid-cols-2 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-7 gap-1">
          <TabsTrigger value="profile" className="text-xs sm:text-sm">Profile</TabsTrigger>
          <TabsTrigger value="notifications" className="text-xs sm:text-sm">Notifications</TabsTrigger>
          <TabsTrigger value="security" className="text-xs sm:text-sm">Security</TabsTrigger>
          <TabsTrigger value="appearance" className="text-xs sm:text-sm">Appearance</TabsTrigger>
          <TabsTrigger value="integrations" className="text-xs sm:text-sm">Integrations</TabsTrigger>

          <TabsTrigger value="brand" className="text-xs sm:text-sm">Brand</TabsTrigger>
          <TabsTrigger value="system" className="text-xs sm:text-sm">System</TabsTrigger>
        </TabsList>

        <TabsContent value="profile" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Profile Information</CardTitle>
              <CardDescription>Update your personal information and profile settings</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center space-x-4">
                <Avatar className="h-20 w-20">
                  <AvatarImage src={profileImage || userQuery.data?.image || "/placeholder.svg?height=80&width=80"} alt="Profile" />
                  <AvatarFallback>
                    <User className="h-8 w-8" />
                  </AvatarFallback>
                </Avatar>
                <div className="space-y-2">
                  <input
                    ref={fileInputRef}
                    type="file"
                    id="profile-image-upload"
                    accept="image/jpeg,image/jpg,image/png,image/gif"
                    onChange={handleImageUpload}
                    style={{ display: 'none' }}
                  />
                  <Button
                    variant="outline"
                    disabled={isUploading}
                    onClick={() => {
                      console.log('Button clicked, triggering file input');
                      if (fileInputRef.current) {
                        fileInputRef.current.click();
                      } else {
                        console.error('File input ref not found');
                      }
                    }}
                    className="cursor-pointer"
                  >
                    {isUploading ? "Uploading..." : "Change Avatar"}
                  </Button>


                  <p className="text-sm text-muted-foreground">JPG, GIF or PNG. 1MB max.</p>
                </div>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="firstName">First Name</Label>
                    <Input id="firstName" name="firstName" placeholder="Enter your first name" value={profileForm.firstName} onChange={handleProfileInput} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Last Name</Label>
                    <Input id="lastName" name="lastName" placeholder="Enter your last name" value={profileForm.lastName} onChange={handleProfileInput} />
                  </div>
                </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                  <Input id="email" name="email" type="email" placeholder="Enter your email" value={profileForm.email} onChange={handleProfileInput} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="bio">Bio</Label>
                  <Textarea id="bio" name="bio" placeholder="Tell us about yourself" className="min-h-[100px]" value={profileForm.bio} onChange={handleProfileInput} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="timezone">Timezone</Label>
                  <Select value={profileForm.timezone} onValueChange={val => setProfileForm(f => ({ ...f, timezone: val }))}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select timezone" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="utc">UTC</SelectItem>
                    <SelectItem value="est">Eastern Time</SelectItem>
                    <SelectItem value="pst">Pacific Time</SelectItem>
                    <SelectItem value="cet">Central European Time</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex gap-2">
                <Button
                  onClick={handleSaveProfile}
                  disabled={isSaving}
                  className="w-full sm:w-auto"
                >
                  {isSaving ? "Saving..." : "Save Changes"}
                </Button>


              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Notification Preferences</CardTitle>
              <CardDescription>Choose what notifications you want to receive</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Email Notifications</Label>
                    <p className="text-sm text-muted-foreground">Receive notifications via email</p>
                  </div>
                  <Switch
                    checked={notificationPreferences.emailNotifications}
                    onCheckedChange={(value) => handleNotificationChange('emailNotifications', value)}
                  />
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Push Notifications</Label>
                    <p className="text-sm text-muted-foreground">Receive push notifications in your browser</p>
                  </div>
                  <Switch
                    checked={notificationPreferences.pushNotifications}
                    onCheckedChange={(value) => handleNotificationChange('pushNotifications', value)}
                  />
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Sales Alerts</Label>
                    <p className="text-sm text-muted-foreground">Get notified about new sales and orders</p>
                  </div>
                  <Switch
                    checked={notificationPreferences.salesAlerts}
                    onCheckedChange={(value) => handleNotificationChange('salesAlerts', value)}
                  />
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Weekly Reports</Label>
                    <p className="text-sm text-muted-foreground">Receive weekly performance reports</p>
                  </div>
                  <Switch
                    checked={notificationPreferences.weeklyReports}
                    onCheckedChange={(value) => handleNotificationChange('weeklyReports', value)}
                  />
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Low Stock Alerts</Label>
                    <p className="text-sm text-muted-foreground">Get notified when products are running low</p>
                  </div>
                  <Switch
                    checked={notificationPreferences.lowStockAlerts}
                    onCheckedChange={(value) => handleNotificationChange('lowStockAlerts', value)}
                  />
                </div>
              </div>

              <Button
                onClick={handleSaveNotificationPreferences}
                disabled={isSavingNotifications}
              >
                {isSavingNotifications ? "Saving..." : "Save Preferences"}
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="security" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Security Settings</CardTitle>
              <CardDescription>Manage your account security and authentication</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <form className="space-y-4" onSubmit={handlePasswordChange} autoComplete="off">
                <div>
                  <Label htmlFor="currentPassword">Current Password</Label>
                  <Input id="currentPassword" type="password" placeholder="Enter current password" value={currentPassword} onChange={e => setCurrentPassword(e.target.value)} autoComplete="off" />
                </div>
                <div>
                  <Label htmlFor="newPassword">New Password</Label>
                  <Input id="newPassword" type="password" placeholder="Enter new password" value={newPassword} onChange={e => setNewPassword(e.target.value)} autoComplete="off" />
                </div>
                <div>
                  <Label htmlFor="confirmPassword">Confirm New Password</Label>
                  <Input id="confirmPassword" type="password" placeholder="Confirm new password" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} autoComplete="off" />
                </div>
                {passwordError && <div className="text-red-500 text-sm">{passwordError}</div>}
                {passwordSuccess && <div className="text-green-600 text-sm">{passwordSuccess}</div>}
                <Button type="submit" disabled={updatePassword.isPending}>{updatePassword.isPending ? "Updating..." : "Change Password"}</Button>
              </form>

              <Separator />

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Two-Factor Authentication</Label>
                    <p className="text-sm text-muted-foreground">Add an extra layer of security to your account</p>
                  </div>
                  <Switch checked={twoFactorEnabled} onCheckedChange={v => { setTwoFactorEnabled(v); handleUpdateSecurity("twoFactorEnabled", v); }} />
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Login Notifications</Label>
                    <p className="text-sm text-muted-foreground">Get notified of new login attempts</p>
                  </div>
                  <Switch checked={loginNotifEnabled} onCheckedChange={v => { setLoginNotifEnabled(v); handleUpdateSecurity("loginNotificationEnabled", v); }} />
                </div>
              </div>

            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="appearance" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Appearance Settings</CardTitle>
              <CardDescription>Customize the look and feel of your dashboard</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div>
                  <Label>Theme</Label>
                  <p className="text-sm text-muted-foreground mb-3">Choose your preferred theme</p>
                  <div className="grid grid-cols-3 gap-4">
                    <div
                      className={`cursor-pointer rounded-lg border-2 p-4 text-center transition-all ${
                        appearanceSettings.theme === 'light'
                          ? 'border-primary bg-primary/5'
                          : 'border-muted hover:border-muted/60'
                      }`}
                      onClick={() => handleAppearanceChange('theme', 'light')}
                    >
                      <div className="mb-2 h-8 w-full rounded bg-background"></div>
                      <p className="text-sm font-medium">Light</p>
                    </div>
                    <div
                      className={`cursor-pointer rounded-lg border-2 p-4 text-center transition-all ${
                        appearanceSettings.theme === 'dark'
                          ? 'border-primary bg-primary/5'
                          : 'border-muted hover:border-muted/60'
                      }`}
                      onClick={() => handleAppearanceChange('theme', 'dark')}
                    >
                      <div className="mb-2 h-8 w-full rounded bg-slate-900"></div>
                      <p className="text-sm font-medium">Dark</p>
                    </div>
                    <div
                      className={`cursor-pointer rounded-lg border-2 p-4 text-center transition-all ${
                        appearanceSettings.theme === 'system'
                          ? 'border-primary bg-primary/5'
                          : 'border-muted hover:border-muted/60'
                      }`}
                      onClick={() => handleAppearanceChange('theme', 'system')}
                    >
                      <div className="mb-2 h-8 w-full rounded bg-gradient-to-r from-nova-dark to-slate-900"></div>
                      <p className="text-sm font-medium">System</p>
                    </div>
                  </div>
                </div>

                <Separator />

                <div className="space-y-2">
                  <Label>Accent Color</Label>
                  <p className="text-sm text-muted-foreground mb-3">Choose your preferred accent color</p>
                  <div className="flex space-x-2">
                    {[
                      { name: "Blue", value: "#3B82F6", class: "bg-blue-500" },
                      { name: "Green", value: "#10B981", class: "bg-green-500" },
                      { name: "Purple", value: "#8B5CF6", class: "bg-purple-500" },
                      { name: "Pink", value: "#EC4899", class: "bg-pink-500" },
                      { name: "Orange", value: "#F97316", class: "bg-orange-500" },
                      { name: "Red", value: "#EF4444", class: "bg-red-500" },
                      { name: "Teal", value: "#14B8A6", class: "bg-teal-500" },
                      { name: "Indigo", value: "#6366F1", class: "bg-indigo-500" }
                    ].map((color) => (
                      <div
                        key={color.value}
                        className={`h-8 w-8 rounded-full cursor-pointer border-2 transition-all hover:scale-110 ${
                          appearanceSettings.accentColor === color.value
                            ? "border-white ring-2 ring-primary ring-offset-2"
                            : "border-muted hover:border-muted/60"
                        } ${color.class}`}
                        onClick={() => handleAppearanceChange('accentColor', color.value)}
                        title={color.name}
                      />
                    ))}
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-muted/30 rounded-lg">
                    <div
                      className="w-10 h-10 rounded-lg border-2 border-muted shadow-sm"
                      style={{ backgroundColor: appearanceSettings.accentColor }}
                    />
                    <div className="flex-1">
                      <Input
                        value={appearanceSettings.accentColor}
                        onChange={(e) => handleAppearanceChange('accentColor', e.target.value)}
                        placeholder="#3B82F6"
                        className="max-w-[140px] font-mono text-sm"
                      />
                    </div>
                    <span className="text-xs text-muted-foreground whitespace-nowrap">HEX color</span>
                  </div>
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Compact Mode</Label>
                    <p className="text-sm text-muted-foreground">Use a more compact layout</p>
                  </div>
                  <Switch
                    checked={appearanceSettings.compactMode}
                    onCheckedChange={(value) => handleAppearanceChange('compactMode', value)}
                  />
                </div>
              </div>

              <Button
                onClick={handleSaveAppearanceSettings}
                disabled={isSavingAppearance}
              >
                {isSavingAppearance ? "Saving..." : "Save Appearance Settings"}
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="integrations" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Integrations</CardTitle>
              <CardDescription>
                Connect your account with third-party services
                {activeTeam && (
                  <div className="mt-2 text-sm text-blue-600 dark:text-blue-400">
                    📋 Active Team: <strong>{activeTeam.name}</strong>
                    {error && (
                      <div className="mt-2 text-sm text-orange-600 dark:text-orange-400">
                        ⚠️ {error.message}
                      </div>
                    )}
                    {apiKey && (
                      <div className="mt-1 text-sm text-green-600 dark:text-green-400">
                        ✅ API Key available for this team
                      </div>
                    )}
                  </div>
                )}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                {integrations.map((integration, index) => (
                  <div
                    key={index}
                    className="border rounded-lg overflow-hidden"
                  >
                    {/* Main Integration Item */}
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between p-4 space-y-2 md:space-y-0">
                      <div className="flex items-center space-x-3">
                        <div className="text-2xl">{integration.icon}</div>
                        <div>
                          <h4 className="font-medium">{integration.name}</h4>
                          <p className="text-sm text-muted-foreground">
                            {integration.description}
                          </p>

                        </div>
                      </div>
                      <div className="flex flex-col md:flex-row md:items-center space-y-2 md:space-y-0 md:space-x-2">

                        <Button
                          variant="outline"
                          size="sm"
                          className="cursor-pointer"
                          onClick={() => handleIntegrationAction(integration, integration.connected ? 'disconnect' : 'connect')}
                          disabled={connectIntegration.isPending || disconnectIntegration.isPending || error}
                        >
                          {error 
                            ? "Subscribe Required"
                            : integration.name === "Developer Keys" && !isApiKeyValid(integration.apiKey)
                              ? "Reconnect"
                              : integration.connected
                                ? "Disconnect"
                                : "Connect"
                          }
                        </Button>
                        {integration.name === "Developer Keys" && integration.connected && (
                          <Button
                            variant="ghost"
                            size="sm"
                            className="cursor-pointer"
                            onClick={() => toggleCredentials(index)}
                          >
                            {showCredentials === index
                              ? "Hide Credentials"
                              : "Show Credentials"}
                          </Button>
                        )}

                        {/* Show status */}
                        {integration.name === "Developer Keys" && (
                          <Badge variant={integration.connected ? "outline" : "destructive"} className="text-xs">
                            {integration.connected ? "✅ Connected" : "🔴 Disconnected"}
                          </Badge>
                        )}
                      </div>
                    </div>

                    {/* Credentials Section - Collapsible - Only for Developer Keys */}
                    {showCredentials === index && integration.name === "Developer Keys" && integration.connected && integration.apiKey && (
                      <div className="border-t bg-gray-50 dark:bg-gray-800/50">
                        <div className="p-4 space-y-4">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <div className={`w-2 h-2 rounded-full ${isApiKeyValid(integration.apiKey) ? 'bg-blue-500' : 'bg-red-500'}`}></div>
                              <h5 className="text-sm font-medium text-gray-700 dark:text-gray-300">
                                API Credentials
                              </h5>
                              <Badge variant={isApiKeyValid(integration.apiKey) ? "outline" : "destructive"} className="text-xs">
                                {isApiKeyValid(integration.apiKey) ? "Production" : "Disconnected"}
                              </Badge>
                              {apiKey?.teamName && (
                                <Badge variant="secondary" className="text-xs">
                                  Team: {apiKey.teamName}
                                </Badge>
                              )}
                            </div>
                            <div className="text-xs text-gray-500 dark:text-gray-400">
                              {isApiKeyValid(integration.apiKey) ? "Connected" : "Disconnected"}
                            </div>
                          </div>

                          {/* No API Key Warning */}
                          {error && (
                            <div className="bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-800 rounded-lg p-3">
                              <div className="flex items-center gap-2 text-orange-700 dark:text-orange-300">
                                <span>⚠️</span>
                                <span className="text-sm font-medium">No API Key Found</span>
                              </div>
                              <p className="text-xs text-orange-600 dark:text-orange-400 mt-1">
                                {error.message}
                              </p>
                              <div className="mt-2">
                                <Link href="/dashboard/technology-subscriptions">
                                  <Button size="sm" variant="outline" className="text-xs">
                                    Subscribe for {activeTeam?.name}
                                  </Button>
                                </Link>
                              </div>
                            </div>
                          )}

                          {/* Disconnected Warning */}
                          {!error && !isApiKeyValid(integration.apiKey) && (
                            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-3">
                              <div className="flex items-center gap-2 text-red-700 dark:text-red-300">
                                <span>⚠️</span>
                                <span className="text-sm font-medium">API Keys are Invalid</span>
                              </div>
                              <p className="text-xs text-red-600 dark:text-red-400 mt-1">
                                Your API keys have been disconnected and are no longer valid.
                                Connect again to generate new valid keys.
                              </p>
                            </div>
                          )}

                                                    {/* API Key */}
                          <CopyInputField
                            value={integration.apiKey}
                            label="API Key"
                            placeholder="API Key will appear here"
                            showToast={true}
                            isSecret={true}
                          />
                          <p className="text-xs text-gray-500 dark:text-gray-400">
                            Use this key to authenticate your API requests
                          </p>


                          {/* Additional Actions */}
                          <div className="flex items-center gap-4 pt-2 border-t border-gray-200 dark:border-gray-700">
                            {/* SDK Download Link */}
                            <Link
                              href="/dashboard/sdk-download"
                              className="inline-flex items-center gap-2 text-sm text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 hover:underline"
                            >
                              <span>📦</span>
                              SDK Download
                            </Link>

                            {/* Documentation Link */}
                            <Link
                              href="/docs/api"
                              className="inline-flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-300 hover:underline"
                            >
                              <span>📚</span>
                              API Documentation
                            </Link>

                            {/* Regenerate Key Button */}
                            {integration.name === "Developer Keys" && (
                              <Button
                                variant="outline"
                                size="sm"
                                className="text-xs"
                                onClick={() => handleRegenerateKeys(integration)}
                                disabled={regenerateApiKey.isPending}
                              >
                                {regenerateApiKey.isPending ? "🔄 Regenerating..." : "🔄 Regenerate"}
                              </Button>
                            )}
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Connection Info for Disconnected Integrations */}
                    {!integration.connected && (
                      <div className="border-t bg-gray-50 dark:bg-gray-800/50">
                        <div className="p-4">
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center gap-2">
                              <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
                              <h5 className="text-sm font-medium text-gray-700 dark:text-gray-300">
                                Connection Required
                              </h5>
                            </div>
                            <div className="text-xs text-gray-500 dark:text-gray-400">
                              Never connected
                            </div>
                          </div>
                          <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                            Connect your {integration.name} account to enable this integration.
                          </p>
                          <div className="flex items-center gap-2">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleSetupIntegration(integration)}
                            >
                              Setup Integration
                            </Button>
                            <Link
                              href={`/docs/integrations/${(integration.name || "").toLowerCase().replace(/\s+/g, '-')}`}
                              className="text-sm text-blue-600 dark:text-blue-400 hover:underline"
                            >
                              View Setup Guide
                            </Link>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>



          <TabsContent value="brand" className="space-y-4">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Brand Management</CardTitle>
                    <CardDescription>Manage your brand information and logo</CardDescription>
                  </div>
                  {brandForm.brandColor && (
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-gray-600">Active Color:</span>
                      <div
                        className="w-8 h-8 rounded-lg border-2 border-gray-200 shadow-sm"
                        style={{ backgroundColor: brandForm.brandColor }}
                        title={brandForm.brandColor}
                      />
                    </div>
                  )}
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                {(!brandQuery.data?.name) && !showBrandForm ? (
                  <div className="flex flex-col items-center justify-center py-8">
                    <p className="mb-4 text-gray-600">You don't have a brand yet.</p>
                    <Button onClick={() => setShowBrandForm(true)}>
                      Create your brand now
                    </Button>
                  </div>
                ) : (
                  <form className="space-y-4" onSubmit={handleBrandSubmit}>
                    <div className="space-y-2">
                      <Label htmlFor="brand-name">Brand Name</Label>
                      <Input id="brand-name" name="name" value={brandForm.name} onChange={handleBrandInput} required placeholder="Enter your brand name" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="brand-desc">Description</Label>
                      <Textarea id="brand-desc" name="description" value={brandForm.description} onChange={handleBrandInput} placeholder="Describe your brand (optional)" />
                    </div>
                    <div className="space-y-2">
                      <Label>Brand Preview</Label>
                      <div className="p-6 border rounded-lg bg-gradient-to-br from-gray-50 to-white shadow-sm">
                        <div className="flex items-center gap-4">
                          <div
                            className="w-20 h-20 rounded-xl border-2 border-gray-200 shadow-lg flex items-center justify-center"
                            style={{
                              backgroundColor: brandForm.brandColor,
                              boxShadow: `0 4px 14px 0 ${brandForm.brandColor}40`
                            }}
                          >
                            {brandForm.logo ? (
                              <img src={brandForm.logo} alt="Brand Logo" className="w-12 h-12 rounded-lg object-cover" />
                            ) : (
                              <span className="text-white text-2xl font-bold">
                                {brandForm.name ? brandForm.name.charAt(0).toUpperCase() : "B"}
                              </span>
                            )}
                          </div>
                          <div className="flex-1">
                            <h3 className="font-bold text-xl mb-1" style={{ color: brandForm.brandColor }}>
                              {brandForm.name || "Your Brand Name"}
                            </h3>
                            <p className="text-sm text-gray-600 mb-2">
                              {brandForm.description || "Brand description will appear here"}
                            </p>
                            {brandForm.website && (
                              <p className="text-xs text-gray-500">
                                🌐 {brandForm.website}
                              </p>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="brand-website">Website (optional)</Label>
                      <Input id="brand-website" name="website" value={brandForm.website} onChange={handleBrandInput} placeholder="https://yourbrand.com" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="brand-logo">Logo (optional)</Label>
                      <div className="w-full flex flex-col items-center justify-center border-2 border-dashed border-gray-400 rounded-lg p-4 bg-white dark:bg-gray-900 cursor-pointer relative group" onClick={() => document.getElementById('brand-logo-input')?.click()}>
                        <input
                          id="brand-logo-input"
                          type="file"
                          accept="image/jpeg,image/png,image/webp"
                          className="hidden"
                          onChange={handleBrandLogo}
                          disabled={uploading}
                        />
                        {logoPreview ? (
                          <img src={logoPreview} alt="Logo Preview" className="h-24 mb-2 rounded object-contain" />
                        ) : (
                          <>
                            <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto mb-2 text-gray-400" width="40" height="40" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 16.5V7a2 2 0 012-2h14a2 2v9.5M3 16.5l4.5-4.5a2 2 0 012.828 0l2.172 2.172a2 2 0 002.828 0L21 10.5M3 16.5V19a2 2 0 002 2h14a2 2 0 002-2v-2.5" /></svg>
                            <span className="text-gray-400 text-xs mb-2">Drag & drop or click this box to upload logo (JPG, PNG, WEBP)</span>
                          </>
                        )}
                        {brandForm.logo && !uploading && (
                          <div className="text-green-600 text-xs mt-1">Logo uploaded</div>
                        )}
                        {uploading && (
                          <div className="absolute inset-0 flex items-center justify-center bg-white/70 dark:bg-gray-900/70 z-10">
                            <span className="text-blue-600 text-sm">Uploading...</span>
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="brand-color">Brand Color</Label>
                      <div className="space-y-4">
                        <div className="grid grid-cols-5 sm:grid-cols-6 lg:grid-cols-5 gap-3 sm:gap-4">
                          {[
                            { name: "Blue", value: "#3B82F6", class: "bg-blue-500" },
                            { name: "Purple", value: "#8B5CF6", class: "bg-purple-500" },
                            { name: "Teal", value: "#14B8A6", class: "bg-teal-500" },
                            { name: "Orange", value: "#F97316", class: "bg-orange-500" },
                            { name: "Red", value: "#EF4444", class: "bg-red-500" },
                            { name: "Green", value: "#10B981", class: "bg-green-500" },
                            { name: "Pink", value: "#EC4899", class: "bg-pink-500" },
                            { name: "Indigo", value: "#6366F1", class: "bg-indigo-500" },
                            { name: "Yellow", value: "#EAB308", class: "bg-yellow-500" },
                            { name: "Gray", value: "#6B7280", class: "bg-gray-500" },
                            { name: "Emerald", value: "#059669", class: "bg-emerald-500" },
                            { name: "Cyan", value: "#06B6D4", class: "bg-cyan-500" },
                            { name: "Rose", value: "#F43F5E", class: "bg-rose-500" },
                            { name: "Violet", value: "#7C3AED", class: "bg-violet-500" },
                            { name: "Amber", value: "#F59E0B", class: "bg-amber-500" }
                          ].map((color) => (
                            <div key={color.value} className="flex flex-col items-center gap-2">
                              <button
                                type="button"
                                onClick={() => {
                                  setBrandForm(f => ({ ...f, brandColor: color.value }));
                                  localStorage.setItem('brandColor', color.value);
                                }}
                                className={`w-14 h-14 rounded-xl border-2 transition-all duration-200 hover:scale-105 ${
                                  brandForm.brandColor === color.value
                                    ? 'border-white ring-2 ring-blue-500 ring-offset-2 shadow-lg'
                                    : 'border-gray-300 hover:border-gray-400 hover:shadow-md'
                                } ${color.class}`}
                                title={color.name}
                              />
                              <span className="text-xs text-gray-600 font-medium">{color.name}</span>
                            </div>
                          ))}
                        </div>
                        <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                          <div className="w-10 h-10 rounded-lg border-2 border-gray-300 shadow-sm" style={{ backgroundColor: brandForm.brandColor }} />
                          <div className="flex-1">
                            <Input
                              id="brand-color"
                              name="brandColor"
                              value={brandForm.brandColor}
                              onChange={handleBrandInput}
                              placeholder="#3B82F6"
                              className="max-w-[140px] font-mono text-sm"
                            />
                          </div>
                          <span className="text-xs text-gray-500 whitespace-nowrap">HEX color</span>
                        </div>
                        <p className="text-xs text-gray-500 text-center">
                          Choose a color that represents your brand identity. This color will be used across your application.
                        </p>
                      </div>
                    </div>
                    {/* Hapus notifikasi card brandMsg */}
                    {/* {brandMsg && <div className="text-center text-sm text-blue-600">{brandMsg}</div>} */}
                    <Button type="submit" disabled={updateBrand.isPending}>Save Brand</Button>
                  </form>
                )}
              </CardContent>
            </Card>
          </TabsContent>

        <TabsContent value="system" className="space-y-4">
          <UserFeatureUsageSync />
        </TabsContent>
      </Tabs>

      {/* Integration Setup Modal */}
      <Dialog open={showSetupModal} onOpenChange={setShowSetupModal}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Setup {selectedIntegration?.name} Integration</DialogTitle>
            <DialogDescription>
              Enter your {selectedIntegration?.name} credentials to connect this integration.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={(e) => { e.preventDefault(); handleSetupSubmit(); }} className="space-y-4">
            {selectedIntegration && getSetupFields(selectedIntegration.name || "").map((field) => (
              <div key={field.name} className="space-y-2">
                <Label htmlFor={field.name}>{field.label}</Label>
                <Input
                  id={field.name}
                  name={field.name}
                  value={setupForm[field.name as keyof typeof setupForm]}
                  onChange={(e) => setSetupForm(prev => ({ ...prev, [field.name]: e.target.value }))}
                  placeholder={field.placeholder}
                  required={field.name === 'apiKey' || field.name === 'secretKey'}
                />
              </div>
            ))}

            <div className="flex items-center justify-end space-x-2 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => setShowSetupModal(false)}
              >
                Cancel
              </Button>
              <Button type="submit">
                Connect Integration
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}

