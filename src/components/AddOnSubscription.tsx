"use client";

import { useState } from "react";
import { Zap, Plus, Minus, CreditCard, Info, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { api } from "@/trpc/react";
import { toast } from "sonner";

interface AddOnSubscriptionProps {
  usage: {
    name: string;
    key: string;
    used: number;
    limit: number | string;
  };
  onUpdate: () => void;
  teamId?: string; // Support team-based subscriptions
}

export default function AddOnSubscription({ usage, onUpdate, teamId }: AddOnSubscriptionProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState('');
  const [quantity, setQuantity] = useState(1);
  
  // Ensure quantity is always a valid number
  const validQuantity = Math.max(1, quantity || 1);
  const [updating, setUpdating] = useState(false);

  // Check if already unlimited
  const isAlreadyUnlimited = usage.limit === 'unlimited';

  // Purchase add-on mutation
  const purchaseAddOnMutation = api.service.increaseUserTokenLimit.useMutation({
    onSuccess: () => {
      const selectedPlanData = addOnPlans.find(plan => plan.id === selectedPlan);
      const isUnlimited = selectedPlanData?.requests === 0;
      const subscriptionType = teamId ? 'team' : 'your';
      
      if (isUnlimited) {
        toast.success(`Unlimited add-on purchased successfully! ${subscriptionType === 'team' ? 'Team' : 'Your'} feature now has unlimited requests.`);
      } else {
        toast.success(`Add-on subscription purchased successfully for ${subscriptionType} plan!`);
      }
      setIsOpen(false);
      onUpdate();
    },
    onError: (error) => {
      toast.error(`Failed to purchase add-on subscription: ${error.message}`);
    }
  });

  // Mock add-on plans (in real app, this would come from API)
  const addOnPlans = [
    { id: 'addon-1', name: 'Basic Add-on', price: 10, requests: 1000, description: '1,000 additional requests' },
    { id: 'addon-2', name: 'Pro Add-on', price: 25, requests: 5000, description: '5,000 additional requests' },
    { id: 'addon-3', name: 'Enterprise Add-on', price: 50, requests: 15000, description: '15,000 additional requests' },
    { id: 'addon-unlimited', name: 'Unlimited Add-on', price: 100, requests: 0, description: 'Unlimited requests' },
  ];

  const handleAddOnPurchase = async () => {
    if (!selectedPlan) {
      toast.error('Please select an add-on plan');
      return;
    }

    setUpdating(true);
    try {
      const selectedPlanData = addOnPlans.find(plan => plan.id === selectedPlan);
      
      // For unlimited add-on, send 0 regardless of quantity
      const additionalTokens = selectedPlanData?.requests === 0 ? 0 : (selectedPlanData?.requests || 0) * validQuantity;
      
      await purchaseAddOnMutation.mutateAsync({
        featureGroupKey: usage.key, // 👈 Gunakan key langsung daripada mengubah name
        additionalTokens: additionalTokens,
        teamId: teamId // Pass teamId if available
      });
    } catch (error) {
      // Error is handled by mutation
    } finally {
      setUpdating(false);
    }
  };

  const selectedPlanData = addOnPlans.find(plan => plan.id === selectedPlan);
  const isUnlimited = selectedPlanData?.requests === 0;
  const totalPrice = selectedPlanData ? selectedPlanData.price * (isUnlimited ? 1 : validQuantity) : 0;
  const totalRequests = selectedPlanData && !isUnlimited && selectedPlanData.requests ? validQuantity * selectedPlanData.requests : 0;

  // If already unlimited, show disabled button with message
  if (isAlreadyUnlimited) {
    return (
      <Button variant="outline" size="sm" className="w-full text-xs" disabled>
        <Plus className="h-3 w-3" />
        Add-on (Unlimited)
      </Button>
    );
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" className="w-full text-xs">
          <Plus className="h-3 w-3" />
          Add-on
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Zap className="h-5 w-5 text-orange-500" />
            Add-on Subscription
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4">
          <div className="p-3 bg-blue-50 rounded-lg">
            <div className="flex items-center gap-2 text-sm text-blue-700">
              <Info className="h-4 w-4" />
              <span className="font-medium">{usage.name}</span>
            </div>
            <p className="text-xs text-blue-600 mt-1">
              Current usage: {usage.used} / {usage.limit} requests
            </p>
          </div>

          <div className="space-y-3">
            <div>
              <Label htmlFor="plan">Select Add-on Plan</Label>
              <Select value={selectedPlan} onValueChange={setSelectedPlan}>
                <SelectTrigger>
                  <SelectValue placeholder="Choose an add-on plan" />
                </SelectTrigger>
                <SelectContent>
                  {addOnPlans.map((plan) => (
                    <SelectItem key={plan.id} value={plan.id}>
                      <div className="flex flex-col">
                        <span className="font-medium">{plan.name}</span>
                        <span className="text-xs text-gray-500">{plan.description}</span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {selectedPlanData && (
              <div className="p-3 bg-gray-50 rounded-lg">
                {!isUnlimited && (
                  <>
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">Quantity:</span>
                      <div className="flex items-center gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setQuantity(Math.max(1, quantity - 1))}
                          disabled={quantity <= 1}
                        >
                          <Minus className="h-3 w-3" />
                        </Button>
                        <span className="w-8 text-center">{validQuantity}</span>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setQuantity(quantity + 1)}
                        >
                          <Plus className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                    <div className="mt-2 text-sm text-gray-600">
                      Total: {totalRequests.toLocaleString()} requests
                    </div>
                  </>
                )}
                {isUnlimited && (
                  <div className="text-center">
                    <div className="text-sm font-medium text-purple-600">Unlimited Requests</div>
                    <div className="text-xs text-gray-500 mt-1">No quantity selection needed</div>
                  </div>
                )}
              </div>
            )}

            {selectedPlanData && (
              <div className="p-3 bg-green-50 rounded-lg">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">Total Price:</span>
                  <span className="text-lg font-bold text-green-600">
                    ${totalPrice}
                  </span>
                </div>
              </div>
            )}
          </div>

          <div className="flex gap-2 pt-4">
            <Button
              variant="outline"
              onClick={() => setIsOpen(false)}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              onClick={handleAddOnPurchase}
              disabled={!selectedPlan || updating}
              className="flex-1"
            >
              {updating ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin mr-2" />
                  Processing...
                </>
              ) : (
                <>
                  <CreditCard className="h-4 w-4 mr-2" />
                  Purchase
                </>
              )}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
