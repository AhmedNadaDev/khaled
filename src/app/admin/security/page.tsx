'use client'
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Shield, Lock, Eye, AlertTriangle, CheckCircle, Users, Key, Globe, Pencil, Trash2, Plus, Check } from "lucide-react";
import { api } from "@/trpc/react";
import React from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/components/ui/use-toast";
import { useRouter } from "next/navigation";

export default function SecurityCenter() {
  const router = useRouter();
  
  // Ambil metrik dari backend
  const { data: metrics, isLoading: loadingMetrics } = api.security.getMetrics.useQuery();
  // Ambil konfigurasi dari backend
  const { data: config, isLoading: loadingConfig } = api.security.getConfig.useQuery();
  // Untuk update konfigurasi
  const updateConfig = api.security.updateConfig.useMutation();
  const [localConfig, setLocalConfig] = useState({
    enforce2FA: false,
    apiRateLimit: false,
    suspiciousActivityMonitoring: false,
    ipWhitelisting: false,
  });

  // Ambil recent security events (limit 3)
  const { data: securityEvents, isLoading: loadingEvents } = api.security.getRecentSecurityEvents.useQuery({ limit: 3 });
  // State modal
  const [openModal, setOpenModal] = useState(false);
  // Ambil semua security events untuk modal
  const { data: allEvents, isLoading: loadingAllEvents } = api.security.getAllSecurityEvents.useQuery(undefined, { enabled: openModal });

  const { toast } = useToast();
  // State modal IP Whitelist
  const [openWhitelistModal, setOpenWhitelistModal] = useState(false);
  const [editIp, setEditIp] = useState(null as null | { id: string, ipAddress: string, description?: string, enabled: boolean });
  const [ipForm, setIpForm] = useState({ ipAddress: "", description: "", enabled: true });
  const [ipError, setIpError] = useState("");
  const [ipSuccess, setIpSuccess] = useState("");
  const { data: ipWhitelist, refetch: refetchIpWhitelist, isLoading: loadingIpWhitelist } = api.security.getAllIpWhitelist.useQuery(undefined, { enabled: openWhitelistModal });
  const createIp = api.security.createIpWhitelist.useMutation();
  const updateIp = api.security.updateIpWhitelist.useMutation();
  const deleteIp = api.security.deleteIpWhitelist.useMutation();
  const [loadingSubmit, setLoadingSubmit] = useState(false);
  const [showEmergencyDialog, setShowEmergencyDialog] = useState(false);

  const validateIp = (ip: string) => {
    // Simple IPv4/IPv6 regex
    return /^((25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$|^([a-fA-F0-9:]+:+)+[a-fA-F0-9]+$/.test(ip);
  };

  // Sync config dari backend ke state lokal
  React.useEffect(() => {
    if (config) {
      setLocalConfig({
        enforce2FA: config.enforce2FA,
        apiRateLimit: config.apiRateLimit,
        suspiciousActivityMonitoring: config.suspiciousActivityMonitoring,
        ipWhitelisting: config.ipWhitelisting,
      });
    }
  }, [config]);

  const handleSwitch = (key: keyof typeof localConfig) => {
    const newConfig = { ...localConfig, [key]: !localConfig[key] };
    setLocalConfig(newConfig);
    updateConfig.mutate(newConfig);
  };

  const handleIpFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setIpForm(f => ({ ...f, [e.target.name]: e.target.value }));
  };
  const handleIpFormSwitch = (v: boolean) => setIpForm(f => ({ ...f, enabled: v }));

  const handleSubmitIp = async (e: React.FormEvent) => {
    e.preventDefault();
    setIpError(""); setIpSuccess("");
    if (!validateIp(ipForm.ipAddress)) {
      setIpError("Invalid IP address format.");
      return;
    }
    setLoadingSubmit(true);
    try {
      if (editIp) {
        await updateIp.mutateAsync({ id: editIp.id, ...ipForm });
        setIpSuccess("IP updated successfully.");
      } else {
        await createIp.mutateAsync(ipForm);
        setIpSuccess("IP added successfully.");
      }
      setIpForm({ ipAddress: "", description: "", enabled: true });
      setEditIp(null);
      refetchIpWhitelist();
    } catch (err: any) {
      setIpError(err?.message || "Failed to save IP.");
    } finally {
      setLoadingSubmit(false);
    }
  };
  const handleEditIp = (ip: any) => {
    setEditIp(ip);
    setIpForm({ ipAddress: ip.ipAddress, description: ip.description ?? "", enabled: ip.enabled });
    setIpError(""); setIpSuccess("");
  };
  const handleDeleteIp = async (id: string) => {
    setLoadingSubmit(true);
    setIpError(""); setIpSuccess("");
    try {
      await deleteIp.mutateAsync({ id });
      setIpSuccess("IP deleted.");
      refetchIpWhitelist();
    } catch (err: any) {
      setIpError(err?.message || "Failed to delete IP.");
    } finally {
      setLoadingSubmit(false);
    }
  };
  const handleNewIp = () => {
    setEditIp(null);
    setIpForm({ ipAddress: "", description: "", enabled: true });
    setIpError(""); setIpSuccess("");
  };

  const handleEmergencyLockdown = () => {
    setShowEmergencyDialog(true);
  };

  const confirmEmergencyLockdown = () => {
    // TODO: Implement emergency lockdown logic
    toast({
      title: "Emergency Lockdown Activated",
      description: "System has been locked down. All non-essential services have been disabled.",
      variant: "destructive",
    });
    setShowEmergencyDialog(false);
  };

  const securityMetrics = [
    { title: "Failed Login Attempts", value: metrics?.failedLoginAttempts ?? "-", status: "warning", icon: Eye },
    { title: "Active Sessions", value: metrics?.activeSessions ?? "-", status: "normal", icon: Users },
    { title: "API Key Compromises", value: metrics?.apiKeyCompromises ?? "-", status: "success", icon: Key },
    { title: "Suspicious Activities", value: metrics?.suspiciousActivities ?? "-", status: "warning", icon: AlertTriangle }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'success':
        return 'text-green-600'
      case 'warning':
        return 'text-orange-600'
      case 'error':
        return 'text-red-600'
      default:
        return 'text-blue-600'
    }
  }

  const getStatusBg = (status: string) => {
    switch (status) {
      case 'success':
        return 'bg-green-100'
      case 'warning':
        return 'bg-orange-100'
      case 'error':
        return 'bg-red-100'
      default:
        return 'bg-blue-100'
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-800">Security Center</h1>
        <p className="text-gray-600 mt-2">Monitor security events and manage platform security settings</p>
      </div>

      {/* Security Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {securityMetrics.map((metric, index) => (
          <Card key={index}>
            <CardContent className="pt-6">
              <div className="flex items-center gap-2">
                <metric.icon className={`h-5 w-5 ${getStatusColor(metric.status)}`} />
                <div>
                  <p className={`text-2xl font-bold ${getStatusColor(metric.status)}`}>{metric.value}</p>
                  <p className="text-sm text-gray-600">{metric.title}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Security Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="h-5 w-5" />
            Security Configuration
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-medium">Enforce 2FA for all admin accounts</h3>
                <p className="text-sm text-gray-600">Require two-factor authentication for enhanced security</p>
              </div>
              <Switch checked={localConfig.enforce2FA} onCheckedChange={() => handleSwitch('enforce2FA')} />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-medium">API Rate Limiting</h3>
                <p className="text-sm text-gray-600">Automatically limit requests to prevent abuse</p>
              </div>
              <Switch checked={localConfig.apiRateLimit} onCheckedChange={() => handleSwitch('apiRateLimit')} />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-medium">Suspicious Activity Monitoring</h3>
                <p className="text-sm text-gray-600">Monitor and alert on unusual account activity</p>
              </div>
              <Switch checked={localConfig.suspiciousActivityMonitoring} onCheckedChange={() => handleSwitch('suspiciousActivityMonitoring')} />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-medium">IP Whitelisting</h3>
                <p className="text-sm text-gray-600">Restrict access to specific IP addresses</p>
              </div>
              <Switch checked={localConfig.ipWhitelisting} onCheckedChange={() => handleSwitch('ipWhitelisting')} />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Recent Security Events */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5" />
            Recent Security Events
          </CardTitle>
          <Button variant="ghost" size="sm" className="ml-auto" onClick={() => setOpenModal(true)}>
            View All
          </Button>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {loadingEvents ? (
              <div className="text-gray-500">Loading...</div>
            ) : securityEvents && securityEvents.length > 0 ? (
              securityEvents.map((event, index) => (
                <div key={event.id} className="p-4 border rounded-lg">
                  <div className="flex items-start gap-3">
                    <div className={`w-2 h-2 rounded-full mt-2 bg-blue-100`}></div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium text-gray-800">{event.action}</h4>
                        <span className="text-sm text-gray-500">{new Date(event.createdAt).toLocaleString()}</span>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600">
                        <div>
                          <span className="font-medium">User:</span> {event.userId ?? '-'}
                        </div>
                        <div>
                          <span className="font-medium">IP Address:</span> {event.ipAddress ?? '-'}
                        </div>
                        <div>
                          <span className="font-medium">Deskripsi:</span> {event.description ?? '-'}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-gray-500">No recent security events.</div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Modal untuk semua security events */}
      <Dialog open={openModal} onOpenChange={setOpenModal}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>All Security Events</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 max-h-[60vh] overflow-y-auto">
            {loadingAllEvents ? (
              <div className="text-gray-500">Loading...</div>
            ) : allEvents && allEvents.length > 0 ? (
              allEvents.map((event) => (
                <div key={event.id} className="p-4 border rounded-lg">
                  <div className="flex items-start gap-3">
                    <div className={`w-2 h-2 rounded-full mt-2 bg-blue-100`}></div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium text-gray-800">{event.action}</h4>
                        <span className="text-sm text-gray-500">{new Date(event.createdAt).toLocaleString()}</span>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600">
                        <div>
                          <span className="font-medium">User:</span> {event.userId ?? '-'}
                        </div>
                        <div>
                          <span className="font-medium">IP Address:</span> {event.ipAddress ?? '-'}
                        </div>
                        <div>
                          <span className="font-medium">Deskripsi:</span> {event.description ?? '-'}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-gray-500">No security events found.</div>
            )}
          </div>
        </DialogContent>
      </Dialog>

      {/* Security Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Lock className="h-5 w-5" />
              Access Control
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button 
              className="w-full bg-blue-600 hover:bg-blue-700"
              onClick={() => router.push('/admin/users')}
            >
              Manage User Permissions
            </Button>
            <Button 
              variant="outline" 
              className="w-full"
              onClick={() => router.push('/admin/users')}
            >
              Review Admin Access
            </Button>
            <Button 
              variant="outline" 
              className="w-full"
              onClick={() => router.push('/admin/logs')}
            >
              Audit System Log
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Globe className="h-5 w-5" />
              Network Security
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button 
              className="w-full bg-purple-600 hover:bg-purple-700"
              onClick={() => router.push('/admin/settings')}
            >
              Configure Firewall
            </Button>
            <Button 
              variant="outline" 
              className="w-full" 
              onClick={() => setOpenWhitelistModal(true)}
            >
              IP Whitelist Management
            </Button>
            <Button 
              variant="outline" 
              className="w-full text-red-600 hover:text-red-700"
              onClick={handleEmergencyLockdown}
            >
              Emergency Lockdown
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Compliance Status */}
      <Card>
        <CardHeader>
          <CardTitle>Compliance Status</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex items-center gap-3">
              <CheckCircle className="h-5 w-5 text-green-600" />
              <div>
                <p className="font-medium">GDPR Compliant</p>
                <p className="text-sm text-gray-600">Data protection standards met</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <CheckCircle className="h-5 w-5 text-green-600" />
              <div>
                <p className="font-medium">SOC 2 Type II</p>
                <p className="text-sm text-gray-600">Security controls verified</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <CheckCircle className="h-5 w-5 text-green-600" />
              <div>
                <p className="font-medium">ISO 27001</p>
                <p className="text-sm text-gray-600">Information security certified</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Modal IP Whitelist Management */}
      <Dialog open={openWhitelistModal} onOpenChange={setOpenWhitelistModal}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>IP Whitelist Management</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 max-h-[60vh] overflow-y-auto">
            <form className="space-y-2" onSubmit={handleSubmitIp}>
              <div className="flex gap-2 items-center">
                <Input name="ipAddress" value={ipForm.ipAddress} onChange={handleIpFormChange} placeholder="IP Address" required className="flex-1" />
                <Input name="description" value={ipForm.description} onChange={handleIpFormChange} placeholder="Description (optional)" className="flex-1" />
                <Switch checked={ipForm.enabled} onCheckedChange={handleIpFormSwitch} />
                <Button type="submit" disabled={loadingSubmit} variant={editIp ? "default" : "secondary"}>
                  {loadingSubmit ? (editIp ? <Check className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4 animate-spin" />) : (editIp ? <><Check className="w-4 h-4 mr-1" />Update</> : <><Plus className="w-4 h-4 mr-1" />Add</>)}
                </Button>
                {editIp && <Button type="button" variant="outline" onClick={handleNewIp} disabled={loadingSubmit}>Cancel</Button>}
              </div>
              {ipError && <div className="text-red-500 text-sm ml-2">{ipError}</div>}
              {ipSuccess && <div className="text-green-600 text-sm ml-2">{ipSuccess}</div>}
            </form>
            <div className="space-y-2">
              {loadingIpWhitelist ? (
                <div className="text-gray-500">Loading...</div>
              ) : ipWhitelist && ipWhitelist.length > 0 ? (
                ipWhitelist.map(ip => (
                  <div key={ip.id} className="flex items-center gap-2 border rounded p-2">
                    <div className="flex-1">
                      <div className="font-mono text-sm">{ip.ipAddress}</div>
                      <div className="text-xs text-gray-500">{ip.description}</div>
                    </div>
                    <Switch checked={ip.enabled} onCheckedChange={v => { updateIp.mutate({ id: ip.id, enabled: v }); refetchIpWhitelist(); }} />
                    <Button size="sm" variant="outline" onClick={() => handleEditIp(ip)} disabled={loadingSubmit}><Pencil className="w-4 h-4 mr-1" />Edit</Button>
                    <Button size="sm" variant="destructive" onClick={() => handleDeleteIp(ip.id)} disabled={loadingSubmit}>
                      <Trash2 className="w-4 h-4 mr-1 text-white" />Delete
                    </Button>
                  </div>
                ))
              ) : (
                <div className="text-gray-500">No IP whitelist entries.</div>
              )}
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Emergency Lockdown Confirmation Dialog */}
      <Dialog open={showEmergencyDialog} onOpenChange={setShowEmergencyDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-red-600">
              <AlertTriangle className="h-5 w-5" />
              Emergency Lockdown
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <h3 className="font-semibold text-red-800 mb-2">⚠️ Warning: Emergency Lockdown</h3>
              <p className="text-red-700 text-sm">
                This action will immediately:
              </p>
              <ul className="text-red-700 text-sm mt-2 space-y-1">
                <li>• Disable all non-essential services</li>
                <li>• Block all incoming connections except whitelisted IPs</li>
                <li>• Suspend all user sessions</li>
                <li>• Enable maximum security protocols</li>
              </ul>
              <p className="text-red-700 text-sm mt-3 font-medium">
                This action cannot be easily undone. Are you absolutely sure you want to proceed?
              </p>
            </div>
            <div className="flex justify-end space-x-2">
              <Button 
                variant="outline" 
                onClick={() => setShowEmergencyDialog(false)}
              >
                Cancel
              </Button>
              <Button 
                variant="destructive" 
                onClick={confirmEmergencyLockdown}
                className="bg-red-600 hover:bg-red-700"
              >
                Activate Emergency Lockdown
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}