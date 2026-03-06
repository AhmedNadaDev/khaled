"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Loader2, CheckCircle, AlertCircle, RefreshCw, X } from "lucide-react";
import { api } from "@/trpc/react";
import { useToast } from "@/hooks/use-toast";

interface SyncResult {
  subscriptionId: string;
  syncedFeatures: string[];
  count: number;
}

interface SyncData {
  message: string;
  totalSynced: number;
  results: SyncResult[];
  timestamp: string;
}

export function FeatureUsageSync() {
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncResult, setSyncResult] = useState<SyncData | null>(null);
  
  const { toast } = useToast();

  // Load saved sync result from localStorage on component mount
  useEffect(() => {
    const savedResult = localStorage.getItem('featureUsageSyncResult');
    if (savedResult) {
      try {
        const parsed = JSON.parse(savedResult);
        // Check if result is from today (within 24 hours)
        const resultDate = new Date(parsed.timestamp);
        const now = new Date();
        const hoursDiff = (now.getTime() - resultDate.getTime()) / (1000 * 60 * 60);
        
        if (hoursDiff < 24) {
          setSyncResult(parsed);
        } else {
          // Clear old results (older than 24 hours)
          localStorage.removeItem('featureUsageSyncResult');
        }
      } catch (error) {
        localStorage.removeItem('featureUsageSyncResult');
      }
    }
  }, []);

  const syncMutation = api.subscription.adminSyncAllFeatureUsage.useMutation({
    onSuccess: (data) => {
      const syncData: SyncData = {
        ...data,
        timestamp: new Date().toISOString()
      };
      
      setSyncResult(syncData);
      // Save to localStorage
      localStorage.setItem('featureUsageSyncResult', JSON.stringify(syncData));
      
      setIsSyncing(false);
      toast({
        title: "Sync Completed",
        description: data.message,
        variant: "default",
      });
    },
    onError: (error) => {
      setIsSyncing(false);
      toast({
        title: "Sync Failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const handleSync = async () => {
    setIsSyncing(true);
    
    try {
      await syncMutation.mutateAsync({});
    } catch (error) {
      // Error handling is done in onError
    }
  };

  const clearResult = () => {
    setSyncResult(null);
    localStorage.removeItem('featureUsageSyncResult');
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <RefreshCw className="h-5 w-5" />
          Feature Usage Synchronization
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
          <p className="text-sm text-blue-700 mb-3">
            This tool will synchronize missing feature usage records for all active subscriptions. 
            It ensures that all users have proper access to their plan features according to their subscription.
          </p>
          
          <Button 
            onClick={handleSync}
            disabled={isSyncing}
            className="w-full sm:w-auto"
          >
            {isSyncing ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Syncing...
              </>
            ) : (
              <>
                <RefreshCw className="mr-2 h-4 w-4" />
                Sync All Feature Usage
              </>
            )}
          </Button>
        </div>

        {syncResult && (
          <div className="space-y-4">
            <div className="p-4 bg-green-50 rounded-lg border border-green-200 relative">
              <Button
                variant="ghost"
                size="sm"
                onClick={clearResult}
                className="absolute top-2 right-2 h-6 w-6 p-0 hover:bg-green-100"
              >
                <X className="h-4 w-4" />
              </Button>
              
              <div className="flex items-center gap-2 mb-2">
                <CheckCircle className="h-5 w-5 text-green-600" />
                <h4 className="font-medium text-green-800">Sync Completed Successfully</h4>
              </div>
              <p className="text-sm text-green-700 mb-3">{syncResult.message}</p>
              
              <div className="flex items-center gap-4 text-sm">
                <Badge variant="secondary" className="bg-green-100 text-green-800">
                  Total Synced: {syncResult.totalSynced}
                </Badge>
                <Badge variant="outline" className="border-green-300 text-green-700">
                  Subscriptions: {syncResult.results.length}
                </Badge>
                <Badge variant="outline" className="border-green-300 text-green-700">
                  Last Sync: {new Date(syncResult.timestamp).toLocaleString()}
                </Badge>
              </div>
            </div>

            {syncResult.results.length > 0 && (
              <div className="space-y-3">
                <h5 className="font-medium text-gray-800">Sync Details:</h5>
                <div className="space-y-2">
                  {syncResult.results.map((result, index) => (
                    <div key={index} className="p-3 bg-gray-50 rounded-lg border">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-700">
                          Subscription: {result.subscriptionId.slice(0, 8)}...
                        </span>
                        <Badge variant="outline">{result.count} features</Badge>
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {result.syncedFeatures.map((feature, featureIndex) => (
                          <Badge 
                            key={featureIndex} 
                            variant="secondary" 
                            className="text-xs"
                          >
                            {feature}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {syncMutation.error && (
          <div className="p-4 bg-red-50 rounded-lg border border-red-200">
            <div className="flex items-center gap-2 mb-2">
              <AlertCircle className="h-5 w-5 text-red-600" />
              <h4 className="font-medium text-red-800">Sync Failed</h4>
            </div>
            <p className="text-sm text-red-700">{syncMutation.error.message}</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
