"use client";

import { useState } from "react";
import { BarChart3, AlertTriangle, Check, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Progress } from "@/components/ui/progress";

interface LimitManagementProps {
  usage: {
    name: string;
    used: number;
    limit: number | string;
  };
  onUpdate: () => void;
}

export default function LimitManagement({ usage, onUpdate }: LimitManagementProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [updating, setUpdating] = useState(false);

  const usagePercentage = usage.limit !== 'unlimited' && usage.limit > 0 ? (usage.used / usage.limit) * 100 : 0;
  const isNearLimit = usagePercentage >= 80;
  const isOverLimit = usagePercentage >= 100;
  const isCurrentlyUnlimited = usage.limit === 'unlimited';

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" className="w-full text-xs">
          <BarChart3 className="h-3 w-3" />
          View Details
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5 text-blue-500" />
            Usage Details
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4">
          <div className="p-3 bg-blue-50 rounded-lg">
            <div className="flex items-center gap-2 text-sm text-blue-700">
              <Info className="h-4 w-4" />
              <span className="font-medium">{usage.name}</span>
            </div>
            <div className="mt-2 space-y-2">
              <div className="flex justify-between text-sm">
                <span>Current Usage:</span>
                <span className="font-medium">{usage.used.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Current Limit:</span>
                <span className="font-medium">
                  {isCurrentlyUnlimited ? 'Unlimited' : usage.limit.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Usage Percentage:</span>
                <span className={`font-medium ${isCurrentlyUnlimited ? 'text-green-600' : isOverLimit ? 'text-red-600' : isNearLimit ? 'text-orange-600' : 'text-green-600'}`}>
                  {isCurrentlyUnlimited ? 'N/A' : `${usagePercentage.toFixed(1)}%`}
                </span>
              </div>
            </div>
            {!isCurrentlyUnlimited && (
              <div className="mt-3">
                <Progress value={Math.min(usagePercentage, 100)} className="h-2" />
              </div>
            )}
          </div>

          {isOverLimit && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
              <div className="flex items-center gap-2 text-red-700">
                <AlertTriangle className="h-4 w-4" />
                <span className="text-sm font-medium">Limit Exceeded</span>
              </div>
              <p className="text-xs text-red-600 mt-1">
                Current usage exceeds the limit. Consider purchasing an add-on to continue using this feature.
              </p>
            </div>
          )}

          {isNearLimit && !isOverLimit && (
            <div className="p-3 bg-orange-50 border border-orange-200 rounded-lg">
              <div className="flex items-center gap-2 text-orange-700">
                <AlertTriangle className="h-4 w-4" />
                <span className="text-sm font-medium">Near Limit</span>
              </div>
              <p className="text-xs text-orange-600 mt-1">
                Usage is approaching the limit. Consider purchasing an add-on to avoid interruption.
              </p>
            </div>
          )}

          {isCurrentlyUnlimited && (
            <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
              <div className="flex items-center gap-2 text-green-700">
                <Check className="h-4 w-4" />
                <span className="text-sm font-medium">Unlimited Usage</span>
              </div>
              <p className="text-xs text-green-600 mt-1">
                You have unlimited requests for this feature. No limits to worry about!
              </p>
            </div>
          )}

          <div className="p-3 bg-gray-50 rounded-lg">
            <div className="flex justify-between text-sm">
              <span>Remaining Requests:</span>
              <span className="font-medium text-green-600">
                {isCurrentlyUnlimited ? 'Unlimited' : (usage.limit - usage.used).toLocaleString()}
              </span>
            </div>
          </div>
        </div>

        <div className="flex gap-2 pt-4">
          <Button
            variant="outline"
            onClick={() => setIsOpen(false)}
            className="flex-1"
          >
            Close
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
