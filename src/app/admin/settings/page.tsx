'use client'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Globe,
  Bell,
  Palette,
  Key,
  CheckCircle,
  AlertCircle,
  Plus,
  Save,
  Eye,
  EyeOff,
} from "lucide-react";
import { useEffect, useState } from "react";
import { api } from "@/trpc/react";
import { toast } from "@/components/ui/use-toast";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export default function PlatformSettings() {
  // State untuk Google SSO
  const { data: googleSso, refetch, isLoading } = api.sso.getGoogleSso.useQuery();
  const updateMutation = api.sso.updateGoogleSso.useMutation();
  const [enabled, setEnabled] = useState(false);
  const [clientId, setClientId] = useState("");
  const [clientSecret, setClientSecret] = useState("");
  const [connected, setConnected] = useState(false);
  const [hasChanges, setHasChanges] = useState(false);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [showClientSecret, setShowClientSecret] = useState(false);

  // Platform Settings API calls
  const { data: localizationData, isLoading: isLoadingLocalization } = api.platform.getLocalization.useQuery();
  const { data: brandingData, isLoading: isLoadingBranding } = api.platform.getBranding.useQuery();
  const { data: notificationsData, isLoading: isLoadingNotifications } = api.platform.getNotifications.useQuery();

  // Platform Settings mutations
  const saveLocalizationMutation = api.platform.saveLocalization.useMutation();
  const saveBrandingMutation = api.platform.saveBranding.useMutation();
  const saveNotificationsMutation = api.platform.saveNotifications.useMutation();

  // Platform Settings state
  const [localizationSettings, setLocalizationSettings] = useState({
    defaultLanguage: "en",
    timezone: "utc",
    enableRTL: false
  });

  const [brandingSettings, setBrandingSettings] = useState({
    platformName: "Novagates",
    supportEmail: "support@novagates.com",
    logoUrl: "",
    enableWhiteLabel: false
  });

  const [notificationSettings, setNotificationSettings] = useState({
    emailNotifications: true,
    smsNotifications: false,
    pushNotifications: true,
    webhookAlerts: true
  });

  const [hasLocalizationChanges, setHasLocalizationChanges] = useState(false);
  const [hasBrandingChanges, setHasBrandingChanges] = useState(false);
  const [hasNotificationChanges, setHasNotificationChanges] = useState(false);

  useEffect(() => {
    if (googleSso) {
      setEnabled(googleSso.isEnabled);
      setClientId(googleSso.clientId || "");
      setClientSecret(googleSso.clientSecret || "");
      setConnected(googleSso.connected ?? (googleSso.isEnabled && googleSso.clientId && googleSso.clientSecret));
      setHasChanges(false);
    }
  }, [googleSso]);

  // Update platform settings from backend data
  useEffect(() => {
    if (localizationData) {
      setLocalizationSettings({
        defaultLanguage: localizationData.defaultLanguage,
        timezone: localizationData.timezone,
        enableRTL: localizationData.enableRTL
      });
      setHasLocalizationChanges(false);
    }
  }, [localizationData]);

  useEffect(() => {
    if (brandingData) {
      setBrandingSettings({
        platformName: brandingData.platformName,
        supportEmail: brandingData.supportEmail,
        logoUrl: brandingData.logoUrl,
        enableWhiteLabel: brandingData.enableWhiteLabel
      });
      setHasBrandingChanges(false);
    }
  }, [brandingData]);

  useEffect(() => {
    if (notificationsData) {
      setNotificationSettings({
        emailNotifications: notificationsData.emailNotifications,
        smsNotifications: notificationsData.smsNotifications,
        pushNotifications: notificationsData.pushNotifications,
        webhookAlerts: notificationsData.webhookAlerts
      });
      setHasNotificationChanges(false);
    }
  }, [notificationsData]);

  // Check if there are changes
  useEffect(() => {
    if (googleSso) {
      const hasChanges =
        enabled !== googleSso.isEnabled ||
        clientId !== googleSso.clientId ||
        clientSecret !== googleSso.clientSecret;
      setHasChanges(hasChanges);
    }
  }, [enabled, clientId, clientSecret, googleSso]);

  // Check if credentials will change
  const willCredentialsChange = googleSso && (
    clientId !== googleSso.clientId ||
    clientSecret !== googleSso.clientSecret
  );

  // Handler untuk membuka dialog konfirmasi
  const handleUpdateClick = () => {
    setShowConfirmDialog(true);
  };

  // Handler untuk konfirmasi update
  const handleConfirmUpdate = () => {
    setShowConfirmDialog(false);
    handleUpdateGoogleSSO();
  };

  // Handler update DB
  const handleUpdateGoogleSSO = () => {
    const newData = {
      isEnabled: enabled,
      clientId,
      clientSecret,
    };

    updateMutation.mutate(newData, {
      onSuccess: (data) => {
        toast({
          title: "Success",
          description: "Google SSO settings updated successfully",
        });
        setHasChanges(false);
        refetch();
      },
      onError: (error) => {
        toast({
          title: "Error",
          description: error.message || "Failed to update Google SSO settings",
          variant: "destructive",
        });
      }
    });
  };

  // Platform Settings handlers
  const handleSaveLocalization = () => {
    saveLocalizationMutation.mutate(localizationSettings, {
      onSuccess: () => {
        toast({
          title: "Success",
          description: "Localization settings saved successfully",
        });
        setHasLocalizationChanges(false);
      },
      onError: (error) => {
        toast({
          title: "Error",
          description: error.message || "Failed to save localization settings",
          variant: "destructive",
        });
      }
    });
  };

  const handleSaveBranding = () => {
    saveBrandingMutation.mutate(brandingSettings, {
      onSuccess: () => {
        toast({
          title: "Success",
          description: "Branding settings saved successfully",
        });
        setHasBrandingChanges(false);
      },
      onError: (error) => {
        toast({
          title: "Error",
          description: error.message || "Failed to save branding settings",
          variant: "destructive",
        });
      }
    });
  };

  const handleSaveNotifications = () => {
    saveNotificationsMutation.mutate(notificationSettings, {
      onSuccess: () => {
        toast({
          title: "Success",
          description: "Notification settings saved successfully",
        });
        setHasNotificationChanges(false);
      },
      onError: (error) => {
        toast({
          title: "Error",
          description: error.message || "Failed to save notification settings",
          variant: "destructive",
        });
      }
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-800">Platform Settings</h1>
        <p className="text-gray-600 mt-2">
          Configure global platform settings and preferences
        </p>
      </div>

      {/* SSO Authentication Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Key className="h-5 w-5 text-blue-600" />
            SSO Authentication
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h4 className="font-medium text-gray-800">Google SSO</h4>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">
                  Enable Google Login
                </span>
                <Switch checked={enabled} onCheckedChange={setEnabled} disabled={isLoading} />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">
                  Client ID
                </label>
                <Input
                  value={clientId}
                  onChange={e => setClientId(e.target.value)}
                  placeholder={isLoading ? "Loading..." : "Enter Google Client ID"}
                  disabled={isLoading}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">
                  Client Secret
                </label>
                <div className="relative">
                  <Input
                    type={showClientSecret ? "text" : "password"}
                    value={clientSecret}
                    onChange={e => setClientSecret(e.target.value)}
                    placeholder={isLoading ? "Loading..." : "Enter Google Client Secret"}
                    className="pr-10"
                    disabled={isLoading}
                  />
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <button
                          type="button"
                          onClick={() => setShowClientSecret(!showClientSecret)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 focus:text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                          aria-label={showClientSecret ? "Hide client secret" : "Show client secret"}
                          disabled={isLoading}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              setShowClientSecret(!showClientSecret);
                            }
                          }}
                        >
                          {showClientSecret ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </button>
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>{showClientSecret ? "Hide client secret" : "Show client secret"}</p>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </div>
              </div>
              <div className="flex items-center justify-between">
              {connected ? (
                <Badge className="bg-green-100 text-green-800">
                  <CheckCircle className="h-3 w-3 mr-1" />
                  Connected
                </Badge>
              ) : (
                <Badge className="bg-gray-100 text-gray-600">
                  <AlertCircle className="h-3 w-3 mr-1" />
                  Not Connected
                </Badge>
              )}
                <Button
                  onClick={handleUpdateClick}
                  disabled={!hasChanges || updateMutation.isLoading || isLoading}
                  size="sm"
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  <Save className="h-4 w-4 mr-1" />
                  {updateMutation.isLoading ? "Updating..." : "Update"}
                </Button>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-medium text-gray-800">Microsoft SSO</h4>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">
                  Enable Microsoft Login
                </span>
                <Switch />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">
                  Application ID
                </label>
                <Input placeholder="Enter Microsoft Application ID" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">
                  Directory ID
                </label>
                <Input placeholder="Enter Directory (tenant) ID" />
              </div>
              <Badge className="bg-gray-100 text-gray-600">
                <AlertCircle className="h-3 w-3 mr-1" />
                Not Connected
              </Badge>
            </div>
          </div>

          {/* Other SSO Providers - Hidden for now */}
          {/* 
          <div className="border-t pt-4">
            <h4 className="font-medium text-gray-800 mb-3">
              Other SSO Providers
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Button variant="outline" className="justify-start">
                <Plus className="h-4 w-4 mr-2" />
                Add GitHub
              </Button>
              <Button variant="outline" className="justify-start">
                <Plus className="h-4 w-4 mr-2" />
                Add LinkedIn
              </Button>
              <Button variant="outline" className="justify-start">
                <Plus className="h-4 w-4 mr-2" />
                Add Custom SAML
              </Button>
            </div>
          </div>
          */}
        </CardContent>
      </Card>

      {/* General Platform Settings */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Globe className="h-5 w-5 text-blue-600" />
              Localization
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">
                Default Language
              </label>
              <Select 
                value={localizationSettings.defaultLanguage}
                onValueChange={(value) => {
                  setLocalizationSettings(prev => ({ ...prev, defaultLanguage: value }));
                  setHasLocalizationChanges(true);
                }}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select language" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="en">English</SelectItem>
                  <SelectItem value="id">Bahasa Indonesia</SelectItem>
                  <SelectItem value="es">Español</SelectItem>
                  <SelectItem value="fr">Français</SelectItem>
                  <SelectItem value="de">Deutsch</SelectItem>
                  <SelectItem value="ja">日本語</SelectItem>
                  <SelectItem value="ko">한국어</SelectItem>
                  <SelectItem value="ar">العربية</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">
                Timezone
              </label>
              <Select 
                value={localizationSettings.timezone}
                onValueChange={(value) => {
                  setLocalizationSettings(prev => ({ ...prev, timezone: value }));
                  setHasLocalizationChanges(true);
                }}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select timezone" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="utc">UTC</SelectItem>
                  <SelectItem value="asia/jakarta">Asia/Jakarta</SelectItem>
                  <SelectItem value="america/new_york">
                    America/New_York
                  </SelectItem>
                  <SelectItem value="europe/london">Europe/London</SelectItem>
                  <SelectItem value="asia/tokyo">Asia/Tokyo</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Enable RTL Support</span>
              <Switch 
                checked={localizationSettings.enableRTL}
                onCheckedChange={(checked) => {
                  setLocalizationSettings(prev => ({ ...prev, enableRTL: checked }));
                  setHasLocalizationChanges(true);
                }}
              />
            </div>
            {hasLocalizationChanges && (
              <div className="flex justify-end pt-2">
                <Button 
                  onClick={handleSaveLocalization}
                  disabled={saveLocalizationMutation.isPending}
                  size="sm"
                >
                  {saveLocalizationMutation.isPending ? "Saving..." : "Save Localization"}
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="h-5 w-5 text-blue-600" />
              Notifications
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Email Notifications</span>
              <Switch 
                checked={notificationSettings.emailNotifications}
                onCheckedChange={(checked) => {
                  setNotificationSettings(prev => ({ ...prev, emailNotifications: checked }));
                  setHasNotificationChanges(true);
                }}
              />
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">SMS Notifications</span>
              <Switch 
                checked={notificationSettings.smsNotifications}
                onCheckedChange={(checked) => {
                  setNotificationSettings(prev => ({ ...prev, smsNotifications: checked }));
                  setHasNotificationChanges(true);
                }}
              />
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Push Notifications</span>
              <Switch 
                checked={notificationSettings.pushNotifications}
                onCheckedChange={(checked) => {
                  setNotificationSettings(prev => ({ ...prev, pushNotifications: checked }));
                  setHasNotificationChanges(true);
                }}
              />
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Webhook Alerts</span>
              <Switch 
                checked={notificationSettings.webhookAlerts}
                onCheckedChange={(checked) => {
                  setNotificationSettings(prev => ({ ...prev, webhookAlerts: checked }));
                  setHasNotificationChanges(true);
                }}
              />
            </div>
            {hasNotificationChanges && (
              <div className="flex justify-end pt-2">
                <Button 
                  onClick={handleSaveNotifications}
                  disabled={saveNotificationsMutation.isPending}
                  size="sm"
                >
                  {saveNotificationsMutation.isPending ? "Saving..." : "Save Notifications"}
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Platform Branding */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Palette className="h-5 w-5 text-blue-600" />
            Platform Branding
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">
                Platform Name
              </label>
              <Input 
                value={brandingSettings.platformName}
                onChange={(e) => {
                  setBrandingSettings(prev => ({ ...prev, platformName: e.target.value }));
                  setHasBrandingChanges(true);
                }}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">
                Support Email
              </label>
              <Input 
                value={brandingSettings.supportEmail}
                onChange={(e) => {
                  setBrandingSettings(prev => ({ ...prev, supportEmail: e.target.value }));
                  setHasBrandingChanges(true);
                }}
              />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">
              Logo URL
            </label>
            <Input 
              value={brandingSettings.logoUrl}
              onChange={(e) => {
                setBrandingSettings(prev => ({ ...prev, logoUrl: e.target.value }));
                setHasBrandingChanges(true);
              }}
              placeholder="https://your-domain.com/logo.png" 
            />
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">
              Enable White-label Mode
            </span>
            <Switch 
              checked={brandingSettings.enableWhiteLabel}
              onCheckedChange={(checked) => {
                setBrandingSettings(prev => ({ ...prev, enableWhiteLabel: checked }));
                setHasBrandingChanges(true);
              }}
            />
          </div>
          {hasBrandingChanges && (
            <div className="flex justify-end pt-2">
              <Button 
                onClick={handleSaveBranding}
                disabled={saveBrandingMutation.isPending}
                size="sm"
              >
                {saveBrandingMutation.isPending ? "Saving..." : "Save Branding"}
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Individual save buttons are now shown within each section when changes are made */}

      {/* Confirmation Dialog */}
      <Dialog open={showConfirmDialog} onOpenChange={setShowConfirmDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Update Google SSO Settings</DialogTitle>
            <DialogDescription>
              {willCredentialsChange ? (
                <>
                  The Google Client ID or Client Secret has been changed. The backend server will be restarted in a few moments to apply the new configuration.
                  This may cause a brief interruption in service. Are you sure you want to proceed?
                </>
              ) : (
                <>
                  Only the enabled status has been changed. This update will not require a server restart.
                  Are you sure you want to proceed?
                </>
              )}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setShowConfirmDialog(false)}
              disabled={updateMutation.isLoading}
            >
              Cancel
            </Button>
            <Button
              onClick={handleConfirmUpdate}
              disabled={updateMutation.isLoading}
              className="bg-blue-600 hover:bg-blue-700"
            >
              {updateMutation.isLoading ? "Updating..." : "Yes, Update Settings"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}