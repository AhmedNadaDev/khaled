"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Building2, CreditCard, Users, Calendar, DollarSign, Activity } from "lucide-react";

interface BrandDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  brand: any; // TODO: Add proper type
}

export function BrandDetailsModal({ isOpen, onClose, brand }: BrandDetailsModalProps) {
  if (!brand) return null;

  // Helper function untuk format data
  const formatDate = (dateString: string) => {
    if (!dateString) return "Not available";
    return new Date(dateString).toLocaleDateString();
  };

  // Determine status based on available data
  const getBrandStatus = () => {
    // Jika ada brand.status (dari admin dashboard), gunakan itu
    if (brand.status) {
      return {
        isActive: brand.status === 'ACTIVE',
        displayStatus: brand.status,
        source: 'subscription'
      };
    }
    // Jika tidak ada, gunakan brand.isActive (dari brands page)
    return {
      isActive: brand.isActive,
      displayStatus: brand.isActive ? 'ACTIVE' : 'INACTIVE',
      source: 'brand'
    };
  };

  const brandStatus = getBrandStatus();

  const getStatusBadge = (isActive: boolean) => {
    return (
      <Badge variant={isActive ? "default" : "destructive"}>
        {isActive ? "Active" : "Inactive"}
      </Badge>
    );
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Building2 className="h-5 w-5" />
            {brand.name} - Brand Details
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Brand Overview */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Brand Overview</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <p className="text-sm text-gray-600">Brand Name</p>
                  <p className="font-medium">{brand.name}</p>
                </div>
                <div className="space-y-2">
                  <p className="text-sm text-gray-600">Status</p>
                  <div className="flex items-center gap-2">
                    {getStatusBadge(brandStatus.isActive)}
                    <span className="text-xs text-gray-500">
                      ({brandStatus.source === 'subscription' ? 'Subscription' : 'Brand'} status)
                    </span>
                  </div>
                </div>
                <div className="space-y-2">
                  <p className="text-sm text-gray-600">Plan</p>
                  <Badge variant="outline">{brand.plan || "No Plan"}</Badge>
                </div>
                <div className="space-y-2">
                  <p className="text-sm text-gray-600">Users</p>
                  <p className="font-medium">{brand.userCount || brand.users || 0} users</p>
                </div>
                <div className="space-y-2">
                  <p className="text-sm text-gray-600">Website</p>
                  <p className="font-medium">{brand.website || "Not available"}</p>
                </div>
                <div className="space-y-2">
                  <p className="text-sm text-gray-600">Created Date</p>
                  <p className="font-medium">{formatDate(brand.createdAt)}</p>
                </div>
              </div>
              
              {brand.description && (
                <div className="mt-4 space-y-2">
                  <p className="text-sm text-gray-600">Description</p>
                  <p className="text-sm text-gray-800">{brand.description}</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Owner Information */}
          {brand.user && (
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Owner Information</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <p className="text-sm text-gray-600">Owner Name</p>
                    <p className="font-medium">{brand.user.name}</p>
                  </div>
                  <div className="space-y-2">
                    <p className="text-sm text-gray-600">Owner Email</p>
                    <p className="font-medium">{brand.user.email}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Tabs for Subscription & Billing */}
          <Tabs defaultValue="subscription" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="subscription" className="flex items-center gap-2">
                <CreditCard className="h-4 w-4" />
                Subscription Details
              </TabsTrigger>
              <TabsTrigger value="billing" className="flex items-center gap-2">
                <DollarSign className="h-4 w-4" />
                Billing History
              </TabsTrigger>
            </TabsList>

            <TabsContent value="subscription" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Current Subscription</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <p className="text-sm text-gray-600">Plan Name</p>
                      <p className="font-medium">{brand.plan || "No Plan"}</p>
                    </div>
                    <div className="space-y-2">
                      <p className="text-sm text-gray-600">Status</p>
                      <div className="flex items-center gap-2">
                        {getStatusBadge(brandStatus.isActive)}
                        <span className="text-xs text-gray-500">
                          ({brandStatus.source === 'subscription' ? 'Subscription' : 'Brand'} status)
                        </span>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <p className="text-sm text-gray-600">Users Limit</p>
                      <p className="font-medium">{brand.userCount || brand.users || 0} users</p>
                    </div>
                    <div className="space-y-2">
                      <p className="text-sm text-gray-600">Brand ID</p>
                      <p className="font-mono text-sm">{brand.id}</p>
                    </div>
                  </div>
                  
                  <div className="mt-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
                    <p className="text-sm text-blue-700">
                      <strong>Note:</strong> For detailed subscription and billing information, 
                      please use the "Manage Brand" button below to access the full brand management page.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="billing" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Billing History</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="text-center py-8">
                      <DollarSign className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                      <p className="text-gray-500">Billing history will be displayed here</p>
                      <p className="text-sm text-gray-400">
                        This section will show payment history, invoices, and billing details. 
                        Use the "Manage Brand" button to access complete billing information.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          {/* Action Buttons */}
          <div className="flex justify-end gap-3">
            <Button variant="outline" onClick={onClose}>
              Close
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
