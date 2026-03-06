"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Loader2, CheckCircle, AlertCircle, RefreshCw, Info } from "lucide-react";
import { api } from "@/trpc/react";
import { toast } from "sonner";

export function UserFeatureUsageSync() {
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncResult, setSyncResult] = useState<{
    message?: string;
    syncedFeatures?: string[];
  } | null>(null);

  const syncMutation = api.subscription.syncMissingFeatureUsage.useMutation({
    onSuccess: (data) => {
      setSyncResult(data);
      setIsSyncing(false);
      toast.success("Sync Completed", {
        description: data.message,
      });
    },
    onError: (error) => {
      setIsSyncing(false);
      toast.error("Sync Failed", {
        description: error.message,
      });
    },
  });

  const handleSync = async () => {
    setIsSyncing(true);
    setSyncResult(null);
    
    try {
      await syncMutation.mutateAsync();
    } catch (error) {
      // Error handling is done in onError
    }
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <RefreshCw className="h-5 w-5" />
          Sync My Feature Access
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
          <div className="flex items-start gap-2 mb-3">
            <Info className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
            <div className="text-sm text-blue-700">
              <p className="mb-2">
                If you're experiencing issues accessing your plan features, this tool will synchronize your feature access 
                according to your current subscription plan.
              </p>
              <p>
                This is useful if you recently upgraded your plan or if some features are not working properly.
              </p>
            </div>
          </div>
          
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
                Sync My Features
              </>
            )}
          </Button>
        </div>

        {syncResult && (
          <div className="p-4 bg-green-50 rounded-lg border border-green-200">
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle className="h-5 w-5 text-green-600" />
              <h4 className="font-medium text-green-800">Sync Completed Successfully</h4>
            </div>
            <p className="text-sm text-green-700 mb-3">{syncResult.message || 'Sync completed successfully'}</p>
            
            {syncResult.syncedFeatures && syncResult.syncedFeatures.length > 0 && (
              <div>
                <p className="text-sm text-green-700 mb-2">Features synced:</p>
                <div className="flex flex-wrap gap-1">
                  {syncResult.syncedFeatures.map((feature, index) => (
                    <Badge 
                      key={index} 
                      variant="secondary" 
                      className="text-xs bg-green-100 text-green-800"
                    >
                      {feature}
                    </Badge>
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
            <p className="text-sm text-red-700">{syncMutation.error?.message || 'Unknown error occurred'}</p>
            <div className="mt-2 text-xs text-red-600">
              <p>Error details: {syncMutation.error ? JSON.stringify(syncMutation.error, null, 2) : 'No error details'}</p>
            </div>
          </div>
        )}
        

      </CardContent>
    </Card>
  );
}
