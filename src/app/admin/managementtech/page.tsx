'use client'

import React, { useState, useEffect } from 'react';
import { Settings, Eye, Palette, ChevronDown, ChevronRight, Loader2, Building2, Users, Search, FolderOpen, RefreshCw, Download, Sparkles, Layers, Star, Heart, Zap, Target, Camera, Brush, Scissors, Gem, Crown, Shield, Globe, Smartphone, Monitor, Cpu, Database, BarChart3, TrendingUp, Activity, Droplets, ShoppingBag, Plus, Minus, AlertTriangle, CreditCard, Info } from 'lucide-react';
import { api } from '@/trpc/react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';
import { Skeleton } from '@/components/ui/skeleton';

// Function to get appropriate icon for category
const getCategoryIcon = (categoryName) => {
  const name = categoryName.toLowerCase();

  // Makeup categories
  if (name.includes('makeup')) return Sparkles;
  if (name.includes('lips')) return Heart;
  if (name.includes('eyes')) return Eye;
  if (name.includes('face')) return Star;
  if (name.includes('hair')) return Scissors;

  // Accessories categories
  if (name.includes('accessories')) return Crown;
  if (name.includes('nails')) return Gem;
  if (name.includes('hand')) return Shield;

  // Analysis categories
  if (name.includes('analysis')) return Target;
  if (name.includes('acne')) return Activity;
  if (name.includes('blackhead')) return Target;
  if (name.includes('dark circles')) return Eye;
  if (name.includes('droopy')) return TrendingUp;
  if (name.includes('dry')) return Zap;
  if (name.includes('eyebags')) return Activity;
  if (name.includes('firmness')) return Shield;
  if (name.includes('moisture')) return Droplets;
  if (name.includes('oily')) return Zap;
  if (name.includes('pores')) return Target;
  if (name.includes('radiance')) return Sparkles;
  if (name.includes('redness')) return Activity;
  if (name.includes('spots')) return Target;
  if (name.includes('texture')) return Layers;
  if (name.includes('whitehead')) return Target;
  if (name.includes('wrinkles')) return TrendingUp;

  // Simulation categories
  if (name.includes('simulation')) return Monitor;

  // Look categories
  if (name.includes('look')) return Camera;

  // Mirror categories
  if (name.includes('mirror')) return Monitor;

  // Technology categories
  if (name.includes('finder')) return Search;
  if (name.includes('assistant')) return Smartphone;
  if (name.includes('analyzer')) return Cpu;
  if (name.includes('personality')) return Heart;

  // Default icon
  return Layers;
};

// Function to get appropriate icon for feature group
const getGroupIcon = (groupName) => {
  const name = groupName.toLowerCase();

  if (name.includes('virtual try on')) return Camera;
  if (name.includes('skin analysis')) return Target;
  if (name.includes('skin tone finder')) return Palette;
  if (name.includes('find the look')) return Search;
  if (name.includes('shop the look')) return ShoppingBag;
  if (name.includes('skin simulation')) return Monitor;
  if (name.includes('smart beauty mirror')) return Monitor;
  if (name.includes('personality finder')) return Heart;
  if (name.includes('face analyzer')) return Cpu;
  if (name.includes('virtual assistant')) return Smartphone;

  // Default icon
  return Settings;
};

// 👈 Tambahan: Limit Management Modal Component
const LimitManagementModal = ({
  isOpen,
  onClose,
  title,
  currentLimits,
  currentUsage,
  onUpdate,
  updating
}) => {
  const [limits, setLimits] = useState({
    maxTryons: currentLimits?.maxTryons || 0,
    maxSKUs: currentLimits?.maxSKUs || 0,
    maxUniqueUsers: currentLimits?.maxUniqueUsers || 0,
  });

  // Reset form when modal opens
  useEffect(() => {
    if (isOpen) {
      setLimits({
        maxTryons: currentLimits?.maxTryons || 0,
        maxSKUs: currentLimits?.maxSKUs || 0,
        maxUniqueUsers: currentLimits?.maxUniqueUsers || 0,
      });
    }
  }, [isOpen, currentLimits]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onUpdate(limits);
  };

  const handleReset = () => {
    setLimits({
      maxTryons: 0,
      maxSKUs: 0,
      maxUniqueUsers: 0,
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Settings className="h-5 w-5 text-blue-500" />
            {title}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Current Usage Display */}
          <div className="p-3 bg-blue-50 rounded-lg">
            <h4 className="text-sm font-medium text-blue-700 mb-2">Current Usage</h4>
            <div className="grid grid-cols-3 gap-2 text-xs">
              <div>
                <span className="text-gray-600">Tryons:</span>
                <span className="font-medium ml-1">{currentUsage.tryons}</span>
              </div>
              <div>
                <span className="text-gray-600">SKUs:</span>
                <span className="font-medium ml-1">{currentUsage.skus}</span>
              </div>
              <div>
                <span className="text-gray-600">Users:</span>
                <span className="font-medium ml-1">{currentUsage.uniqueUsers}</span>
              </div>
            </div>
          </div>

          {/* Limit Inputs */}
          <div className="space-y-3">
            <div>
              <Label htmlFor="maxTryons">Max Tryons</Label>
              <Input
                id="maxTryons"
                type="number"
                min="0"
                value={limits.maxTryons}
                onChange={(e) => setLimits(prev => ({ ...prev, maxTryons: parseInt(e.target.value) || 0 }))}
                placeholder="Enter max tryons (0 = unlimited)"
              />
              <p className="text-xs text-gray-500 mt-1">
                Set to 0 for unlimited tryons
              </p>
            </div>

            <div>
              <Label htmlFor="maxSKUs">Max SKUs</Label>
              <Input
                id="maxSKUs"
                type="number"
                min="0"
                value={limits.maxSKUs}
                onChange={(e) => setLimits(prev => ({ ...prev, maxSKUs: parseInt(e.target.value) || 0 }))}
                placeholder="Enter max SKUs (0 = unlimited)"
              />
              <p className="text-xs text-gray-500 mt-1">
                Set to 0 for unlimited SKUs
              </p>
            </div>

            <div>
              <Label htmlFor="maxUniqueUsers">Max Unique Users Per Month</Label>
              <Input
                id="maxUniqueUsers"
                type="number"
                min="0"
                value={limits.maxUniqueUsers}
                onChange={(e) => setLimits(prev => ({ ...prev, maxUniqueUsers: parseInt(e.target.value) || 0 }))}
                placeholder="Enter max unique users (0 = unlimited)"
              />
              <p className="text-xs text-gray-500 mt-1">
                Set to 0 for unlimited unique users
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-2 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={handleReset}
              className="flex-1"
            >
              Reset to Unlimited
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={updating}
              className="flex-1"
            >
              {updating ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin mr-2" />
                  Updating...
                </>
              ) : (
                'Update Limits'
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

const ToggleSwitch = ({ enabled, onToggle, size = 'md', disabled = false }) => {
  const sizeClasses = {
    sm: 'w-8 h-4',
    md: 'w-10 h-5',
    lg: 'w-12 h-6'
  };

  return (
    <button
      onClick={() => !disabled && onToggle(!enabled)}
      disabled={disabled}
      className={`${sizeClasses[size]} rounded-full transition-colors duration-200 flex items-center ${enabled ? 'bg-blue-500' : 'bg-gray-300'
        } ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
    >
      <div
        className={`w-3 h-3 bg-white rounded-full transition-transform duration-200 ${enabled ? 'translate-x-5' : 'translate-x-1'
          }`}
      />
    </button>
  );
};

const CollapsibleSection = ({ title, children, defaultOpen = false, level = 0 }) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="border border-gray-200 rounded-lg overflow-hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-4 py-3 bg-gray-50 hover:bg-gray-100 transition-colors flex items-center justify-between text-start"
      >
        {title}
        <ChevronDown
          className={`h-4 w-4 text-gray-500 transition-transform ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>
      {isOpen && (
        <div className="p-4 bg-white border-t border-gray-200">
          {children}
        </div>
      )}
    </div>
  );
};

const FeatureItem = ({ feature, groupKey, onUpdate, level = 2, disabled = false, selectedBrandId }) => {
  // Brand control (existing) - use isEnabledByUser instead of isAvailableBrand
  const [featureBrandEnabled, setFeatureBrandEnabled] = useState(feature.isEnabledByUser);
  const [updating, setUpdating] = useState(false);
  const [showLimitModal, setShowLimitModal] = useState(false);

  // Get utils for query invalidation
  const utils = api.useUtils();

  // Reset states when feature data changes (when brand changes)
  useEffect(() => {
    console.log('Feature data changed:', {
      featureName: feature.name,
      isEnabledByUser: feature.isEnabledByUser,
      isAvailableBrand: feature.isAvailableBrand,
      selectedBrandId
    });
    setFeatureBrandEnabled(feature.isEnabledByUser);
  }, [feature.isEnabledByUser, feature.subFeatures, selectedBrandId]);

  // Admin control mutations (existing)
  const updateFeatureBrandMutation = api.service.updateFeatureAvailabilityForBrand.useMutation({
    onSuccess: () => {
      toast.success(`${feature.name} brand setting updated!`);
      console.log('Invalidating query for brand:', selectedBrandId);
      // Invalidate and refetch data
      utils.service.getFeatureGroupsForBrand.invalidate({ brandId: selectedBrandId });
    },
    onError: (error) => {
      toast.error(`Failed update ${feature.name}: ${error.message}`);
      setFeatureBrandEnabled(!featureBrandEnabled);
    },
    onSettled: () => {
      setUpdating(false);
    }
  });

  // 👈 Tambahan: Update feature limits mutation
  const updateFeatureLimitsMutation = api.service.updateFeatureLimitsForBrand.useMutation({
    onSuccess: () => {
      toast.success(`${feature.name} limits updated successfully!`);
      utils.service.getFeatureGroupsForBrand.invalidate({ brandId: selectedBrandId });
    },
    onError: (error) => {
      toast.error(`Failed to update ${feature.name} limits: ${error.message}`);
    },
    onSettled: () => {
      setUpdating(false);
    }
  });

  const handleFeatureBrandToggle = async (enabled) => {
    setFeatureBrandEnabled(enabled);
    setUpdating(true);
    updateFeatureBrandMutation.mutate({
      brandId: selectedBrandId,
      featureId: feature.id,
      isAvailableBrand: enabled
    });
  };

  const handleUpdateLimits = async (limits) => {
    setUpdating(true);
    updateFeatureLimitsMutation.mutate({
      brandId: selectedBrandId,
      featureId: feature.id,
      ...limits
    });
  };

  if (feature.subFeatures && feature.subFeatures.length > 0) {
    return (
      <CollapsibleSection
        title={
          <div className="flex items-center justify-between w-full">
            <div className="flex items-center gap-2">
              {feature.name}
              {updating && <Loader2 className="w-3 h-3 animate-spin" />}
              {/* 👈 Tambahan: Limit indicators */}
              <div className="flex items-center gap-1">
                {feature.maxTryons && (
                  <Badge variant="outline" className="text-xs">
                    Tryons: {feature.currentTryons || 0}/{feature.maxTryons}
                  </Badge>
                )}
                {feature.maxSKUs && (
                  <Badge variant="outline" className="text-xs">
                    SKUs: {feature.currentSKUs || 0}/{feature.maxSKUs}
                  </Badge>
                )}
                {feature.maxUniqueUsers && (
                  <Badge variant="outline" className="text-xs">
                    Users: {feature.currentUniqueUsers || 0}/{feature.maxUniqueUsers}
                  </Badge>
                )}
              </div>
            </div>

            <div className="flex items-center gap-3">
              {/* 👈 Tambahan: Limit management button */}
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowLimitModal(true)}
                disabled={disabled || updating}
                className="text-xs"
              >
                <Settings className="h-3 w-3 mr-1" />
                Limits
              </Button>

              {/* Admin Control */}
              <div className="flex items-center gap-1">
                <ToggleSwitch
                  enabled={featureBrandEnabled}
                  onToggle={handleFeatureBrandToggle}
                  size="sm"
                  disabled={disabled || updating}
                />
              </div>
            </div>
          </div>
        }
        level={level}
      >
        <div className="space-y-2">
          {feature.subFeatures.map((subFeature) => (
            <SubFeatureItem
              key={subFeature.id}
              subFeature={subFeature}
              featureKey={feature.key}
              onUpdate={onUpdate}
              level={3}
                    disabled={disabled || !featureBrandEnabled || updating}
              selectedBrandId={selectedBrandId}
            />
          ))}
        </div>

        {/* 👈 Tambahan: Limit Management Modal */}
        <LimitManagementModal
          isOpen={showLimitModal}
          onClose={() => setShowLimitModal(false)}
          title={`Manage Limits - ${feature.name}`}
          currentLimits={{
            maxTryons: feature.maxTryons,
            maxSKUs: feature.maxSKUs,
            maxUniqueUsers: feature.maxUniqueUsers,
          }}
          currentUsage={{
            tryons: feature.currentTryons || 0,
            skus: feature.currentSKUs || 0,
            uniqueUsers: feature.currentUniqueUsers || 0,
          }}
          onUpdate={handleUpdateLimits}
          updating={updating}
        />
      </CollapsibleSection>
    );
  }

  // Simple feature without sub-features
  return (
    <div className={`flex items-center justify-between py-3 px-4 bg-gray-50 border border-gray-200 rounded-lg mb-2 ${disabled ? 'opacity-50' : ''}`}>
      <div className="flex items-center gap-3">
        <div className="p-1.5 bg-blue-50 rounded-md">
          <Settings className="h-4 w-4 text-blue-600" />
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-gray-700">{feature.name}</span>
          {updating && <Loader2 className="w-3 h-3 animate-spin text-blue-600" />}

          {/* 👈 Tambahan: Limit indicators */}
          <div className="flex items-center gap-1">
            {feature.maxTryons && (
              <Badge variant="outline" className="text-xs">
                Tryons: {feature.currentTryons || 0}/{feature.maxTryons}
              </Badge>
            )}
            {feature.maxSKUs && (
              <Badge variant="outline" className="text-xs">
                SKUs: {feature.currentSKUs || 0}/{feature.maxSKUs}
              </Badge>
            )}
            {feature.maxUniqueUsers && (
              <Badge variant="outline" className="text-xs">
                Users: {feature.currentUniqueUsers || 0}/{feature.maxUniqueUsers}
              </Badge>
            )}
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2">
        {/* 👈 Tambahan: Limit management button */}
        <Button
          variant="outline"
          size="sm"
          onClick={() => setShowLimitModal(true)}
          disabled={disabled || updating}
          className="text-xs"
        >
          <Settings className="h-3 w-3 mr-1" />
          Limits
        </Button>

        <ToggleSwitch
          enabled={featureBrandEnabled}
          onToggle={handleFeatureBrandToggle}
          size="sm"
          disabled={disabled || updating}
        />
      </div>

      {/* 👈 Tambahan: Limit Management Modal */}
      <LimitManagementModal
        isOpen={showLimitModal}
        onClose={() => setShowLimitModal(false)}
        title={`Manage Limits - ${feature.name}`}
        currentLimits={{
          maxTryons: feature.maxTryons,
          maxSKUs: feature.maxSKUs,
          maxUniqueUsers: feature.maxUniqueUsers,
        }}
        currentUsage={{
          tryons: feature.currentTryons || 0,
          skus: feature.currentSKUs || 0,
          uniqueUsers: feature.currentUniqueUsers || 0,
        }}
        onUpdate={handleUpdateLimits}
        updating={updating}
      />
    </div>
  );
};

const SubFeatureItem = ({ subFeature, featureKey, onUpdate, level = 3, disabled = false, selectedBrandId }) => {
  const [subFeatureBrandEnabled, setSubFeatureBrandEnabled] = useState(subFeature.isEnabledByUser);
  const [updating, setUpdating] = useState(false);
  const [showLimitModal, setShowLimitModal] = useState(false);

  // Get utils for query invalidation
  const utils = api.useUtils();

  // Reset state when subFeature data changes (when brand changes)
  useEffect(() => {
    setSubFeatureBrandEnabled(subFeature.isEnabledByUser);
  }, [subFeature.isEnabledByUser, selectedBrandId]);

  // Admin toggle mutation for subFeature
  const updateSubFeatureMutation = api.service.updateSubFeatureAvailabilityForBrand.useMutation({
    onSuccess: () => {
      toast.success(`${subFeature.name} berhasil ${subFeatureBrandEnabled ? 'diaktifkan' : 'dinonaktifkan'}!`);
      // Invalidate and refetch data
      utils.service.getFeatureGroupsForBrand.invalidate({ brandId: selectedBrandId });
    },
    onError: (error) => {
      toast.error(`Failed update ${subFeature.name}: ${error.message}`);
      setSubFeatureBrandEnabled(!subFeatureBrandEnabled);
    },
    onSettled: () => {
      setUpdating(false);
    }
  });

  // 👈 Tambahan: Update sub-feature limits mutation
  const updateSubFeatureLimitsMutation = api.service.updateSubFeatureLimitsForBrand.useMutation({
    onSuccess: () => {
      toast.success(`${subFeature.name} limits updated successfully!`);
      utils.service.getFeatureGroupsForBrand.invalidate({ brandId: selectedBrandId });
    },
    onError: (error) => {
      toast.error(`Failed to update ${subFeature.name} limits: ${error.message}`);
    },
    onSettled: () => {
      setUpdating(false);
    }
  });

  const handleSubFeatureBrandToggle = async (enabled) => {
    setSubFeatureBrandEnabled(enabled);
    setUpdating(true);
    updateSubFeatureMutation.mutate({
      brandId: selectedBrandId,
      subFeatureId: subFeature.id,
      isAvailableBrand: enabled
    });
  };

  const handleUpdateLimits = async (limits) => {
    setUpdating(true);
    updateSubFeatureLimitsMutation.mutate({
      brandId: selectedBrandId,
      subFeatureId: subFeature.id,
      ...limits
    });
  };

  // If subFeature has options, render as collapsible
  if (subFeature.options && subFeature.options.length > 0) {
    return (
      <CollapsibleSection
        key={subFeature.id}
        title={
          <div className="flex items-center justify-between w-full">
            <div className="flex items-center gap-3">
              <div className="p-1.5 bg-purple-50 rounded-md">
                <Settings className="h-4 w-4 text-purple-600" />
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium text-gray-700">{subFeature.name}</span>
                {updating && <Loader2 className="w-3 h-3 animate-spin text-purple-600" />}

                {/* 👈 Tambahan: Limit indicators */}
                <div className="flex items-center gap-1">
                  {subFeature.maxTryons && (
                    <Badge variant="outline" className="text-xs">
                      Tryons: {subFeature.currentTryons || 0}/{subFeature.maxTryons}
                    </Badge>
                  )}
                  {subFeature.maxSKUs && (
                    <Badge variant="outline" className="text-xs">
                      SKUs: {subFeature.currentSKUs || 0}/{subFeature.maxSKUs}
                    </Badge>
                  )}
                  {subFeature.maxUniqueUsers && (
                    <Badge variant="outline" className="text-xs">
                      Users: {subFeature.currentUniqueUsers || 0}/{subFeature.maxUniqueUsers}
                    </Badge>
                  )}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {/* 👈 Tambahan: Limit management button */}
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowLimitModal(true)}
                disabled={disabled || updating}
                className="text-xs"
              >
                <Settings className="h-3 w-3 mr-1" />
                Limits
              </Button>

              <ToggleSwitch
                enabled={subFeatureBrandEnabled}
                onToggle={handleSubFeatureBrandToggle}
                size="sm"
                disabled={disabled || updating}
              />
            </div>
          </div>
        }
        defaultOpen={false}
        level={level}
      >
        <div className="space-y-2">
          {subFeature.options.map((option) => (
            <OptionItem
              key={option.id}
              option={option}
              subFeatureKey={subFeature.key}
              onUpdate={onUpdate}
              level={level + 1}
              disabled={disabled || !subFeatureBrandEnabled || updating}
              selectedBrandId={selectedBrandId}
            />
          ))}
        </div>

        {/* 👈 Tambahan: Limit Management Modal */}
        <LimitManagementModal
          isOpen={showLimitModal}
          onClose={() => setShowLimitModal(false)}
          title={`Manage Limits - ${subFeature.name}`}
          currentLimits={{
            maxTryons: subFeature.maxTryons,
            maxSKUs: subFeature.maxSKUs,
            maxUniqueUsers: subFeature.maxUniqueUsers,
          }}
          currentUsage={{
            tryons: subFeature.currentTryons || 0,
            skus: subFeature.currentSKUs || 0,
            uniqueUsers: subFeature.currentUniqueUsers || 0,
          }}
          onUpdate={handleUpdateLimits}
          updating={updating}
        />
      </CollapsibleSection>
    );
  }

  // Simple subFeature without options
  return (
    <div className={`flex items-center justify-between py-2 px-4 ml-4 bg-white border border-gray-200 rounded-lg mb-2 ${disabled ? 'opacity-50' : ''}`}>
      <div className="flex items-center gap-3">
        <div className="p-1 bg-purple-50 rounded-md">
          <Settings className="h-3 w-3 text-purple-600" />
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-700">{subFeature.name}</span>
          {updating && <Loader2 className="w-3 h-3 animate-spin text-purple-600" />}

          {/* 👈 Tambahan: Limit indicators */}
          <div className="flex items-center gap-1">
            {subFeature.maxTryons && (
              <Badge variant="outline" className="text-xs">
                Tryons: {subFeature.currentTryons || 0}/{subFeature.maxTryons}
              </Badge>
            )}
            {subFeature.maxSKUs && (
              <Badge variant="outline" className="text-xs">
                SKUs: {subFeature.currentSKUs || 0}/{subFeature.maxSKUs}
              </Badge>
            )}
            {subFeature.maxUniqueUsers && (
              <Badge variant="outline" className="text-xs">
                Users: {subFeature.currentUniqueUsers || 0}/{subFeature.maxUniqueUsers}
              </Badge>
            )}
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2">
        {/* 👈 Tambahan: Limit management button */}
        <Button
          variant="outline"
          size="sm"
          onClick={() => setShowLimitModal(true)}
          disabled={disabled || updating}
          className="text-xs"
        >
          <Settings className="h-3 w-3 mr-1" />
          Limits
        </Button>

        <ToggleSwitch
          enabled={subFeatureBrandEnabled}
          onToggle={handleSubFeatureBrandToggle}
          size="sm"
          disabled={disabled || updating}
        />
      </div>

      {/* 👈 Tambahan: Limit Management Modal */}
      <LimitManagementModal
        isOpen={showLimitModal}
        onClose={() => setShowLimitModal(false)}
        title={`Manage Limits - ${subFeature.name}`}
        currentLimits={{
          maxTryons: subFeature.maxTryons,
          maxSKUs: subFeature.maxSKUs,
          maxUniqueUsers: subFeature.maxUniqueUsers,
        }}
        currentUsage={{
          tryons: subFeature.currentTryons || 0,
          skus: subFeature.currentSKUs || 0,
          uniqueUsers: subFeature.currentUniqueUsers || 0,
        }}
        onUpdate={handleUpdateLimits}
        updating={updating}
      />
    </div>
  );
};

const CategoryItem = ({ category, onUpdate, selectedBrandId }) => {
  // User control (isEnabledByUser) - brand-specific
  const [categoryEnabledByUser, setCategoryEnabledByUser] = useState(category.isEnabledByUser);
  const [updating, setUpdating] = useState(false);

  // Get utils for query invalidation
  const utils = api.useUtils();

  // Reset state when category data changes (when brand changes)
  useEffect(() => {
    setCategoryEnabledByUser(category.isEnabledByUser);
  }, [category.isEnabledByUser, selectedBrandId]);

  // Admin toggle mutation for category
  const updateCategoryMutation = api.service.updateUserCategoryForBrand.useMutation({
    onSuccess: () => {
      toast.success(`${category.name} berhasil ${categoryEnabledByUser ? 'diaktifkan' : 'dinonaktifkan'}!`);
      // Invalidate and refetch data
      utils.service.getFeatureGroupsForBrand.invalidate({ brandId: selectedBrandId });
    },
    onError: (error) => {
      toast.error(`Failed update ${category.name}: ${error.message}`);
      setCategoryEnabledByUser(!categoryEnabledByUser);
    },
    onSettled: () => {
      setUpdating(false);
    }
  });

  const handleUserToggle = async (enabled) => {
    setCategoryEnabledByUser(enabled);
    setUpdating(true);
    updateCategoryMutation.mutate({
      brandId: selectedBrandId,
      categoryKey: category.key,
      isEnabled: enabled
    });
  };

  // If category has features, render as collapsible
  if (category.features && category.features.length > 0) {
  return (
    <CollapsibleSection
      title={
        <div className="flex items-center justify-between w-full">
            <div className="flex items-center gap-3">
              <div className="p-1.5 bg-green-50 rounded-md">
                {React.createElement(getCategoryIcon(category.name), { className: "h-4 w-4 text-green-600" })}
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium text-gray-700">{category.name}</span>
                {updating && <Loader2 className="w-3 h-3 animate-spin text-green-600" />}
                {/* Token Usage Badge - Hidden for now */}
                {/* <div className="flex items-center gap-2">
                  <Badge variant="secondary" className="text-xs">
                    {category.usageCount || 0} / {category.limit || '∞'}
                  </Badge>
                  {category.limit && (
                    <span className="text-xs text-muted-foreground">
                      ({Math.round((category.usageCount || 0) / category.limit * 100)}%)
              </span>
            )}
                </div> */}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <ToggleSwitch
                enabled={categoryEnabledByUser}
                onToggle={handleUserToggle}
                size="sm"
                disabled={updating}
              />
            </div>
          </div>
        }
        defaultOpen={false}
        level={1}
      >
        <div className={`space-y-2 ${!categoryEnabledByUser ? 'opacity-50' : ''}`}>
          {category.features.map((feature) => (
            <FeatureItem
              key={feature.id}
              feature={feature}
              groupKey={category.groupId}
              onUpdate={onUpdate}
              level={1}
              disabled={!categoryEnabledByUser}
              selectedBrandId={selectedBrandId}
            />
          ))}
        </div>
      </CollapsibleSection>
    );
  }

  // Simple category without features
  return (
    <div className={`flex items-center justify-between py-3 px-4 bg-green-50 border border-green-200 rounded-lg mb-2 ${updating ? 'opacity-50' : ''}`}>
      <div className="flex items-center gap-3">
        <div className="p-1.5 bg-green-50 rounded-md">
          {React.createElement(getCategoryIcon(category.name), { className: "h-4 w-4 text-green-600" })}
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-gray-700">{category.name}</span>
          {updating && <Loader2 className="w-3 h-3 animate-spin text-green-600" />}
          {/* Token Usage Badge - Hidden for now */}
          {/* <div className="flex items-center gap-2">
            <Badge variant="secondary" className="text-xs">
              {category.usageCount || 0} / {category.limit || '∞'}
            </Badge>
            {category.limit && (
              <span className="text-xs text-muted-foreground">
                ({Math.round((category.usageCount || 0) / category.limit * 100)}%)
          </span>
        )}
            </div> */}
        </div>
      </div>

      <div className="flex items-center gap-2">
          <ToggleSwitch
                enabled={categoryEnabledByUser}
                onToggle={handleUserToggle}
            size="sm"
          disabled={updating}
              />
            </div>
          </div>
  );
};

const VariantItem = ({ variant, optionKey, onUpdate, level = 4, disabled = false, selectedBrandId }) => {
  const [variantBrandEnabled, setVariantBrandEnabled] = useState(variant.isAvailableBrand);
  const [updating, setUpdating] = useState(false);
  const [showLimitModal, setShowLimitModal] = useState(false);

  // Get utils for query invalidation
  const utils = api.useUtils();

  // Reset state when variant data changes (when brand changes)
  useEffect(() => {
    setVariantBrandEnabled(variant.isAvailableBrand);
  }, [variant.isAvailableBrand, selectedBrandId]);

  // Admin toggle mutation for variant
  const updateVariantMutation = api.service.updateVariantAvailabilityForBrand.useMutation({
    onSuccess: () => {
      toast.success(`${variant.name} berhasil ${variantBrandEnabled ? 'diaktifkan' : 'dinonaktifkan'}!`);
      // Invalidate and refetch data
      utils.service.getFeatureGroupsForBrand.invalidate({ brandId: selectedBrandId });
    },
    onError: (error) => {
      toast.error(`Failed update ${variant.name}: ${error.message}`);
      setVariantBrandEnabled(!variantBrandEnabled);
    },
    onSettled: () => {
      setUpdating(false);
    }
  });

  // 👈 Tambahan: Update variant limits mutation
  const updateVariantLimitsMutation = api.service.updateVariantLimitsForBrand.useMutation({
    onSuccess: () => {
      toast.success(`${variant.name} limits updated successfully!`);
      utils.service.getFeatureGroupsForBrand.invalidate({ brandId: selectedBrandId });
    },
    onError: (error) => {
      toast.error(`Failed to update ${variant.name} limits: ${error.message}`);
    },
    onSettled: () => {
      setUpdating(false);
    }
  });

  const handleVariantBrandToggle = async (enabled) => {
    setVariantBrandEnabled(enabled);
    setUpdating(true);
    updateVariantMutation.mutate({
      brandId: selectedBrandId,
      variantKey: variant.key,
      isAvailableBrand: enabled
    });
  };

  const handleUpdateLimits = async (limits) => {
    setUpdating(true);
    updateVariantLimitsMutation.mutate({
      brandId: selectedBrandId,
      variantKey: variant.key,
      ...limits
    });
  };

  return (
    <div className={`flex items-center justify-between py-2 px-4 ml-8 bg-gray-50 border border-gray-200 rounded-lg mb-2 ${disabled ? 'opacity-50' : ''}`}>
      <div className="flex items-center gap-3">
        <div className="p-1 bg-indigo-50 rounded-md">
          <Settings className="h-3 w-3 text-indigo-600" />
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-700">{variant.name}</span>
          {updating && <Loader2 className="w-3 h-3 animate-spin text-indigo-600" />}

          {/* 👈 Tambahan: Limit indicators */}
          <div className="flex items-center gap-1">
            {variant.maxTryons && (
              <Badge variant="outline" className="text-xs">
                Tryons: {variant.currentTryons || 0}/{variant.maxTryons}
              </Badge>
            )}
            {variant.maxSKUs && (
              <Badge variant="outline" className="text-xs">
                SKUs: {variant.currentSKUs || 0}/{variant.maxSKUs}
              </Badge>
            )}
            {variant.maxUniqueUsers && (
              <Badge variant="outline" className="text-xs">
                Users: {variant.currentUniqueUsers || 0}/{variant.maxUniqueUsers}
              </Badge>
            )}
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2">
        {/* 👈 Tambahan: Limit management button */}
        <Button
          variant="outline"
          size="sm"
          onClick={() => setShowLimitModal(true)}
          disabled={disabled || updating}
          className="text-xs"
        >
          <Settings className="h-3 w-3 mr-1" />
          Limits
        </Button>

        <ToggleSwitch
          enabled={variantBrandEnabled}
          onToggle={handleVariantBrandToggle}
          size="sm"
          disabled={disabled || updating}
        />
      </div>

      {/* 👈 Tambahan: Limit Management Modal */}
      <LimitManagementModal
        isOpen={showLimitModal}
        onClose={() => setShowLimitModal(false)}
        title={`Manage Limits - ${variant.name}`}
        currentLimits={{
          maxTryons: variant.maxTryons,
          maxSKUs: variant.maxSKUs,
          maxUniqueUsers: variant.maxUniqueUsers,
        }}
        currentUsage={{
          tryons: variant.currentTryons || 0,
          skus: variant.currentSKUs || 0,
          uniqueUsers: variant.currentUniqueUsers || 0,
        }}
        onUpdate={handleUpdateLimits}
        updating={updating}
      />
    </div>
  );
};

const OptionItem = ({ option, subFeatureKey, onUpdate, level = 3, disabled = false, selectedBrandId }) => {
  const [optionBrandEnabled, setOptionBrandEnabled] = useState(option.isAvailableBrand);
  const [variantStates, setVariantStates] = useState({});
  const [updating, setUpdating] = useState(false);
  const [showLimitModal, setShowLimitModal] = useState(false);

  // Get utils for query invalidation
  const utils = api.useUtils();

  // Reset state when option data changes (when brand changes)
  useEffect(() => {
    setOptionBrandEnabled(option.isAvailableBrand);
    const newVariantStates = {};
    option.variants?.forEach((variant) => {
      newVariantStates[`${variant.key}_brand`] = variant.isAvailableBrand;
    });
    setVariantStates(newVariantStates);
  }, [option.isAvailableBrand, option.variants, selectedBrandId]);

  // Admin toggle mutation for option
  const updateOptionMutation = api.service.updateOptionAvailabilityForBrand.useMutation({
    onSuccess: () => {
      toast.success(`${option.name} berhasil ${optionBrandEnabled ? 'diaktifkan' : 'dinonaktifkan'}!`);
      // Invalidate and refetch data
      utils.service.getFeatureGroupsForBrand.invalidate({ brandId: selectedBrandId });
    },
    onError: (error) => {
      toast.error(`Failed update ${option.name}: ${error.message}`);
      setOptionBrandEnabled(!optionBrandEnabled);
    },
    onSettled: () => {
      setUpdating(false);
    }
  });

  // 👈 Tambahan: Update option limits mutation
  const updateOptionLimitsMutation = api.service.updateOptionLimitsForBrand.useMutation({
    onSuccess: () => {
      toast.success(`${option.name} limits updated successfully!`);
      utils.service.getFeatureGroupsForBrand.invalidate({ brandId: selectedBrandId });
    },
    onError: (error) => {
      toast.error(`Failed to update ${option.name} limits: ${error.message}`);
    },
    onSettled: () => {
      setUpdating(false);
    }
  });

  // Admin toggle mutation for variant
  const updateVariantMutation = api.service.updateVariantAvailabilityForBrand.useMutation({
    onSuccess: () => {
      toast.success(`Variant berhasil diupdate!`);
      // Invalidate and refetch data
      utils.service.getFeatureGroupsForBrand.invalidate({ brandId: selectedBrandId });
    },
    onError: (error) => {
      toast.error(`Failed update variant: ${error.message}`);
    },
    onSettled: () => {
      setUpdating(false);
    }
  });

  const handleOptionBrandToggle = async (enabled) => {
    setOptionBrandEnabled(enabled);
    setUpdating(true);
    updateOptionMutation.mutate({
      brandId: selectedBrandId,
      optionKey: option.key,
      isAvailableBrand: enabled
    });
  };

  const handleUpdateLimits = async (limits) => {
    setUpdating(true);
    updateOptionLimitsMutation.mutate({
      brandId: selectedBrandId,
      optionKey: option.key,
      ...limits
    });
  };

  const handleVariantBrandToggle = async (variant, enabled) => {
    setVariantStates(prev => ({ ...prev, [`${variant.key}_brand`]: enabled }));
    setUpdating(true);
    updateVariantMutation.mutate({
      brandId: selectedBrandId,
      variantKey: variant.key,
      isAvailableBrand: enabled
    });
  };

  // If option has variants, render as collapsible
  if (option.variants && option.variants.length > 0) {
  return (
    <CollapsibleSection
        key={option.id}
      title={
        <div className="flex items-center justify-between w-full">
          <div className="flex items-center gap-3">
              <div className="p-1.5 bg-orange-50 rounded-md">
                <Settings className="h-4 w-4 text-orange-600" />
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium text-gray-700">{option.name}</span>
                {updating && <Loader2 className="w-3 h-3 animate-spin text-orange-600" />}

                {/* 👈 Tambahan: Limit indicators */}
                <div className="flex items-center gap-1">
                  {option.maxTryons && (
                    <Badge variant="outline" className="text-xs">
                      Tryons: {option.currentTryons || 0}/{option.maxTryons}
                    </Badge>
                  )}
                  {option.maxSKUs && (
                    <Badge variant="outline" className="text-xs">
                      SKUs: {option.currentSKUs || 0}/{option.maxSKUs}
                    </Badge>
                  )}
                  {option.maxUniqueUsers && (
                    <Badge variant="outline" className="text-xs">
                      Users: {option.currentUniqueUsers || 0}/{option.maxUniqueUsers}
                    </Badge>
                  )}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {/* 👈 Tambahan: Limit management button */}
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowLimitModal(true)}
                disabled={disabled || updating}
                className="text-xs"
              >
                <Settings className="h-3 w-3 mr-1" />
                Limits
              </Button>

              <ToggleSwitch
                enabled={optionBrandEnabled}
                onToggle={handleOptionBrandToggle}
                size="sm"
                disabled={disabled || updating}
              />
            </div>
          </div>
        }
        defaultOpen={false}
        level={level}
      >
        <div className="space-y-2">
          {option.variants.map((variant) => (
            <VariantItem
              key={variant.id}
              variant={variant}
              optionKey={option.key}
            onUpdate={onUpdate}
              level={level + 1}
              disabled={disabled || !optionBrandEnabled || updating}
              selectedBrandId={selectedBrandId}
          />
        ))}
      </div>

      {/* 👈 Tambahan: Limit Management Modal */}
      <LimitManagementModal
        isOpen={showLimitModal}
        onClose={() => setShowLimitModal(false)}
        title={`Manage Limits - ${option.name}`}
        currentLimits={{
          maxTryons: option.maxTryons,
          maxSKUs: option.maxSKUs,
          maxUniqueUsers: option.maxUniqueUsers,
        }}
        currentUsage={{
          tryons: option.currentTryons || 0,
          skus: option.currentSKUs || 0,
          uniqueUsers: option.currentUniqueUsers || 0,
        }}
        onUpdate={handleUpdateLimits}
        updating={updating}
      />
    </CollapsibleSection>
    );
  }

  // Simple option without variants
  return (
    <div className={`flex items-center justify-between py-2 px-4 ml-6 bg-orange-50 border border-orange-200 rounded-lg mb-2 ${disabled ? 'opacity-50' : ''}`}>
      <div className="flex items-center gap-3">
        <div className="p-1.5 bg-orange-100 rounded-md">
          <Settings className="h-4 w-4 text-orange-600" />
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-gray-700">{option.name}</span>
          {updating && <Loader2 className="w-3 h-3 animate-spin text-orange-600" />}

          {/* 👈 Tambahan: Limit indicators */}
          <div className="flex items-center gap-1">
            {option.maxTryons && (
              <Badge variant="outline" className="text-xs">
                Tryons: {option.currentTryons || 0}/{option.maxTryons}
              </Badge>
            )}
            {option.maxSKUs && (
              <Badge variant="outline" className="text-xs">
                SKUs: {option.currentSKUs || 0}/{option.maxSKUs}
              </Badge>
            )}
            {option.maxUniqueUsers && (
              <Badge variant="outline" className="text-xs">
                Users: {option.currentUniqueUsers || 0}/{option.maxUniqueUsers}
              </Badge>
            )}
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2">
        {/* 👈 Tambahan: Limit management button */}
        <Button
          variant="outline"
          size="sm"
          onClick={() => setShowLimitModal(true)}
          disabled={disabled || updating}
          className="text-xs"
        >
          <Settings className="h-3 w-3 mr-1" />
          Limits
        </Button>

        <ToggleSwitch
          enabled={optionBrandEnabled}
          onToggle={handleOptionBrandToggle}
          size="sm"
          disabled={disabled || updating}
        />
      </div>

      {/* 👈 Tambahan: Limit Management Modal */}
      <LimitManagementModal
        isOpen={showLimitModal}
        onClose={() => setShowLimitModal(false)}
        title={`Manage Limits - ${option.name}`}
        currentLimits={{
          maxTryons: option.maxTryons,
          maxSKUs: option.maxSKUs,
          maxUniqueUsers: option.maxUniqueUsers,
        }}
        currentUsage={{
          tryons: option.currentTryons || 0,
          skus: option.currentSKUs || 0,
          uniqueUsers: option.currentUniqueUsers || 0,
        }}
        onUpdate={handleUpdateLimits}
        updating={updating}
      />
    </div>
  );
};

const AddOnSubscription = ({ group, selectedBrandId, onUpdate }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [updating, setUpdating] = useState(false);

  const utils = api.useUtils();

  // Check if already unlimited
  const isAlreadyUnlimited = group.limit === 0;

  // Purchase add-on mutation
  const purchaseAddOnMutation = api.service.purchaseAddOnSubscription.useMutation({
    onSuccess: () => {
      toast.success('Add-on subscription purchased successfully!');
      setIsOpen(false);
      onUpdate();
      utils.service.getFeatureGroupsForBrand.invalidate({ brandId: selectedBrandId });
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
      await purchaseAddOnMutation.mutateAsync({
        brandId: selectedBrandId,
        featureGroupKey: group.key,
        addOnPlanId: selectedPlan,
        quantity: validQuantity
      });
    } catch (error) {
      // Error is handled by mutation
    } finally {
      setUpdating(false);
    }
  };

  const selectedPlanData = addOnPlans.find(plan => plan.id === selectedPlan);
  const isUnlimited = selectedPlanData?.requests === 0;

  // Ensure quantity is always a valid number
  const validQuantity = Math.max(1, quantity || 1);
  const totalPrice = selectedPlanData ? selectedPlanData.price * validQuantity : 0;
  const totalRequests = selectedPlanData && !isUnlimited && selectedPlanData.requests ? validQuantity * selectedPlanData.requests : 0;

  // If already unlimited, show disabled button with message
  if (isAlreadyUnlimited) {
    return (
      <Button variant="outline" size="sm" className="gap-2" disabled>
        <Plus className="h-4 w-4" />
        Add-on
        <span className="text-xs text-gray-500 ml-1">(Unlimited)</span>
      </Button>
    );
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" className="gap-2">
          <Plus className="h-4 w-4" />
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
              <span className="font-medium">{group.name}</span>
        </div>
            <p className="text-xs text-blue-600 mt-1">
              Current usage: {group.usageCount} / {group.limit} requests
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
};

const LimitManagement = ({ group, selectedBrandId, onUpdate }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [newLimit, setNewLimit] = useState(group.limit || 0);
  const [isUnlimited, setIsUnlimited] = useState(group.limit === 0);
  const [updating, setUpdating] = useState(false);

  const utils = api.useUtils();

  // Update limit mutation
  const updateLimitMutation = api.service.updateFeatureGroupLimit.useMutation({
    onSuccess: () => {
      toast.success('Limit updated successfully!');
      setIsOpen(false);
      onUpdate();
      utils.service.getFeatureGroupsForBrand.invalidate({ brandId: selectedBrandId });
    },
    onError: (error) => {
      toast.error(`Failed to update limit: ${error.message}`);
    }
  });

  const handleUpdateLimit = async () => {
    const finalLimit = isUnlimited ? 0 : newLimit;

    if (!isUnlimited && newLimit < group.usageCount) {
      toast.error('New limit cannot be less than current usage');
      return;
    }

    setUpdating(true);
    try {
      await updateLimitMutation.mutateAsync({
        brandId: selectedBrandId,
        featureGroupKey: group.key,
        newLimit: finalLimit
      });
    } catch (error) {
      // Error is handled by mutation
    } finally {
      setUpdating(false);
    }
  };

  const usagePercentage = group.limit > 0 ? (group.usageCount / group.limit) * 100 : 0;
  const isNearLimit = usagePercentage >= 80;
  const isOverLimit = usagePercentage >= 100;
  const isCurrentlyUnlimited = group.limit === 0;

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" className="gap-2">
          <BarChart3 className="h-4 w-4" />
          Manage Limit
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5 text-blue-500" />
            Manage Request Limit
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <div className="p-3 bg-blue-50 rounded-lg">
            <div className="flex items-center gap-2 text-sm text-blue-700">
              <Info className="h-4 w-4" />
              <span className="font-medium">{group.name}</span>
            </div>
            <div className="mt-2 space-y-2">
              <div className="flex justify-between text-sm">
                <span>Current Usage:</span>
                <span className="font-medium">{group.usageCount.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Current Limit:</span>
                <span className="font-medium">
                  {isCurrentlyUnlimited ? 'Unlimited' : group.limit.toLocaleString()}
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
                Current usage exceeds the limit. Consider increasing the limit or purchasing an add-on.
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
                Usage is approaching the limit. Consider increasing the limit.
              </p>
            </div>
          )}

          <div className="space-y-3">
            <div>
              <Label htmlFor="limitType">Limit Type</Label>
              <div className="flex gap-2 mt-2">
                <Button
                  type="button"
                  variant={!isUnlimited ? "default" : "outline"}
                  size="sm"
                  onClick={() => {
                    setIsUnlimited(false);
                    setNewLimit(group.limit > 0 ? group.limit : group.usageCount);
                  }}
                >
                  Fixed Limit
                </Button>
                <Button
                  type="button"
                  variant={isUnlimited ? "default" : "outline"}
                  size="sm"
                  onClick={() => {
                    setIsUnlimited(true);
                    setNewLimit(0);
                  }}
                >
                  Unlimited
                </Button>
              </div>
            </div>

            {!isUnlimited && (
              <div>
                <Label htmlFor="newLimit">New Request Limit</Label>
                <Input
                  id="newLimit"
                  type="number"
                  value={newLimit}
                  onChange={(e) => setNewLimit(parseInt(e.target.value) || 0)}
                  placeholder="Enter new limit"
                  min={group.usageCount}
                />
                <p className="text-xs text-gray-500 mt-1">
                  Minimum: {group.usageCount.toLocaleString()} (current usage)
                </p>
      </div>
            )}

            <div className="p-3 bg-gray-50 rounded-lg">
              <div className="flex justify-between text-sm">
                <span>Remaining Requests:</span>
                <span className="font-medium text-green-600">
                  {isUnlimited ? 'Unlimited' : (newLimit - group.usageCount).toLocaleString()}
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
              Cancel
            </Button>
            <Button
              onClick={handleUpdateLimit}
              disabled={
                (isUnlimited && group.limit === 0) ||
                (!isUnlimited && newLimit === group.limit) ||
                (!isUnlimited && newLimit < group.usageCount) ||
                updating
              }
              className="flex-1"
            >
              {updating ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin mr-2" />
                  Updating...
                </>
              ) : (
                <>
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Update Limit
                </>
              )}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

// 👈 Tambahan: Feature Groups Skeleton Component
const FeatureGroupsSkeleton = () => {
  return (
    <div className="space-y-6">
      {Array.from({ length: 3 }).map((_, index) => (
        <Card key={index} className="overflow-hidden">
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Skeleton className="w-10 h-10 rounded-lg" />
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <Skeleton className="h-6 w-32" />
                    <Skeleton className="h-5 w-20" />
                  </div>
                  <Skeleton className="h-4 w-48" />
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Skeleton className="w-12 h-6 rounded-full" />
                <Skeleton className="w-8 h-8 rounded" />
              </div>
            </div>
          </CardHeader>

          <CardContent className="pt-0">
            {/* Token Usage Skeleton */}
            <div className="mb-4 p-4 bg-gray-50 rounded-lg border">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Skeleton className="w-2 h-2 rounded-full" />
                  <Skeleton className="h-4 w-24" />
                </div>
                <Skeleton className="h-4 w-20" />
              </div>

              <div className="space-y-2">
                <div className="flex justify-between">
                  <Skeleton className="h-3 w-24" />
                  <Skeleton className="h-3 w-12" />
                </div>
                <Skeleton className="h-2 w-full" />
              </div>

              <div className="flex items-center gap-2 mt-4">
                <Skeleton className="h-8 w-24" />
                <Skeleton className="h-8 w-20" />
              </div>
            </div>

            {/* Categories Skeleton */}
            <div className="space-y-3">
              {Array.from({ length: 2 }).map((_, catIndex) => (
                <div key={catIndex} className="p-3 border rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <Skeleton className="w-6 h-6 rounded" />
                      <Skeleton className="h-5 w-28" />
                      <Skeleton className="h-4 w-16" />
                    </div>
                    <Skeleton className="w-8 h-8 rounded" />
                  </div>

                  {/* Features Skeleton */}
                  <div className="ml-8 space-y-2">
                    {Array.from({ length: 2 }).map((_, featIndex) => (
                      <div key={featIndex} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                        <div className="flex items-center gap-2">
                          <Skeleton className="w-4 h-4 rounded" />
                          <Skeleton className="h-4 w-32" />
                          <Skeleton className="h-3 w-16" />
                        </div>
                        <div className="flex items-center gap-2">
                          <Skeleton className="h-6 w-16" />
                          <Skeleton className="h-6 w-16" />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

// 👈 Tambahan: Brand Selection Skeleton Component
const BrandSelectionSkeleton = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Skeleton className="w-5 h-5" />
          <Skeleton className="h-6 w-32" />
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div>
            <Skeleton className="h-4 w-20 mb-2" />
            <Skeleton className="h-10 w-full" />
          </div>
          <div>
            <Skeleton className="h-4 w-24 mb-2" />
            <Skeleton className="h-10 w-full" />
          </div>
        </div>

        {/* Brand Info Skeleton */}
        <div className="mt-6 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-200">
          <div className="flex items-center gap-4">
            <Skeleton className="w-12 h-12 rounded-lg" />
            <div className="flex-1">
              <Skeleton className="h-6 w-32 mb-2" />
              <Skeleton className="h-4 w-48 mb-2" />
              <Skeleton className="h-4 w-40" />
            </div>
            <div className="text-end">
              <Skeleton className="h-5 w-16 mb-2" />
              <div className="space-y-1">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-4 w-16" />
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

// 👈 Tambahan: Page Header Skeleton Component
const PageHeaderSkeleton = () => {
  return (
    <div>
      <Skeleton className="h-9 w-80 mb-2" />
      <Skeleton className="h-5 w-96" />
    </div>
  );
};

// 👈 Tambahan: Statistics Skeleton Component
const StatisticsSkeleton = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {Array.from({ length: 4 }).map((_, index) => (
        <Card key={index}>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <Skeleton className="w-10 h-10 rounded-lg" />
              <div className="flex-1">
                <Skeleton className="h-4 w-20 mb-1" />
                <Skeleton className="h-6 w-16" />
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

// 👈 Tambahan: Sidebar Skeleton Component
const SidebarSkeleton = () => {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Skeleton className="w-5 h-5" />
            <Skeleton className="h-5 w-32" />
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {Array.from({ length: 5 }).map((_, index) => (
              <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center gap-3">
                  <Skeleton className="w-8 h-8 rounded" />
                  <div>
                    <Skeleton className="h-4 w-24 mb-1" />
                    <Skeleton className="h-3 w-16" />
                  </div>
                </div>
                <Skeleton className="w-16 h-6 rounded-full" />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default function AdminTechnologyManagementPage() {
  const [selectedBrandId, setSelectedBrandId] = useState('');
  const [selectedTeamId, setSelectedTeamId] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedGroups, setExpandedGroups] = useState(new Set());

  // Subscription management states
  const [showAddSubscription, setShowAddSubscription] = useState(false);
  const [selectedPlanId, setSelectedPlanId] = useState('');

  // Get all brands for selection (including those without subscription)
  const { data: brands, isLoading: brandsLoading, refetch: refetchBrands } = api.brand.getAllBrandsForManagement.useQuery();

  // Get teams for selected brand
  const { data: teams, isLoading: teamsLoading, refetch: refetchTeams } = api.team.getTeamsByBrand.useQuery(
    { brandId: selectedBrandId },
    { enabled: !!selectedBrandId }
  );

  // Get team details to check subscription status
  const selectedTeam = teams?.find(team => team.id === selectedTeamId);
  const hasActiveSubscription = selectedTeam?.subscriptions && selectedTeam.subscriptions.length > 0;

  // Get service plans for subscription creation
  const { data: servicePlans, isLoading: plansLoading, error: plansError } = api.service_plan.getAllPlans.useQuery();

  // Debug logging
  console.log('Service Plans:', servicePlans);
  console.log('Plans Loading:', plansLoading);
  console.log('Plans Error:', plansError);

  // Create subscription mutation
  const createSubscription = api.subscription.createSubscription.useMutation({
    onSuccess: () => {
      toast.success('Subscription created successfully!');
      setShowAddSubscription(false);
      setSelectedPlanId('');

      // ✅ Refetch data yang diperlukan tanpa full page refresh
      // 1. Refetch teams untuk update subscription status
      utils.team.getTeamsByBrand.invalidate({ brandId: selectedBrandId });

      // 2. Refetch brands untuk update subscription status di dropdown
      utils.brand.getAllBrandsForManagement.invalidate();

      // 3. Refetch feature groups jika team sudah dipilih
      if (selectedTeamId) {
        utils.service.getFeatureGroupsForTeam.invalidate({ teamId: selectedTeamId });
      }

      // 4. Refetch team metrics
      if (selectedTeamId) {
        utils.analytics.getTeamPerformance.invalidate({ teamId: selectedTeamId });
      }
    },
    onError: (error) => {
      toast.error(error.message || 'Failed to create subscription');
    }
  });

  // Get feature groups for selected team (only when team is selected AND has subscription)
  const {
    data: featureGroups,
    isLoading: featuresLoading,
    refetch: refetchFeatureGroups,
    error
  } = api.service.getFeatureGroupsForTeam.useQuery(
    { teamId: selectedTeamId },
    { enabled: !!selectedTeamId && hasActiveSubscription }
  );

  // Get team performance metrics (only when team is selected AND has subscription)
  const { data: teamMetrics, isLoading: metricsLoading } = api.analytics.getTeamPerformance.useQuery(
    { teamId: selectedTeamId },
    { enabled: !!selectedTeamId && hasActiveSubscription }
  );

  // Get utils for query invalidation
  const utils = api.useUtils();

  // ✅ Refresh function untuk mendapatkan ulang semua data
  const handleRefreshAll = async () => {
    try {
      // Show loading state
      toast.loading('Refreshing data...', { id: 'refresh' });

      // Refetch all data in parallel
      await Promise.all([
        refetchBrands(),
        refetchTeams(),
        refetchFeatureGroups(),
        selectedTeamId && utils.analytics.getTeamPerformance.invalidate({ teamId: selectedTeamId })
      ]);

      toast.success('Data refreshed successfully!', { id: 'refresh' });
    } catch (error) {
      toast.error('Failed to refresh data', { id: 'refresh' });
    }
  };

  // Get brand details
  const selectedBrand = brands?.find(brand => brand.id === selectedBrandId);

  // Reset expanded groups when brand or team changes
  useEffect(() => {
    setExpandedGroups(new Set());
  }, [selectedBrandId, selectedTeamId]);

  // Reset team selection when brand changes
  useEffect(() => {
    setSelectedTeamId('');
  }, [selectedBrandId]);

  const updateGroupMutation = api.service.updateFeatureGroupForBrand.useMutation({
    onSuccess: (_, variables) => {
      toast.success(`Feature group updated successfully!`);
      // Invalidate and refetch data
      utils.service.getFeatureGroupsForBrand.invalidate({ brandId: selectedBrandId });
    },
    onError: (error) => {
      toast.error(`Failed to update feature group: ${error.message}`);
    }
  });

  const handleGroupToggle = async (group, enabled) => {
    updateGroupMutation.mutate({
      brandId: selectedBrandId,
      featureGroupKey: group.key,
      isEnabled: enabled
    });
  };

  const handleCreateSubscription = async () => {
    if (!selectedPlanId || !selectedTeamId) {
      toast.error('Please select a plan and team');
      return;
    }

    const selectedPlan = servicePlans?.find(plan => plan.id === selectedPlanId);
    if (!selectedPlan) {
      toast.error('Selected plan not found');
      return;
    }

    try {
      await createSubscription.mutateAsync({
        planId: selectedPlanId,
        price: selectedPlan.price,
        periodInDays: 30, // Default 30 days
        teamId: selectedTeamId,
        selections: {
          groups: selectedPlan.planGroups?.map(pg => ({
            key: pg.group.key,
            limit: pg.requestLimit
          })) || [],
          categories: selectedPlan.planCategories?.map(pc => ({
            key: pc.category.key,
            limit: pc.requestLimit
          })) || [],
          features: selectedPlan.planFeatures?.map(pf => ({
            key: pf.feature.key,
            limit: pf.requestLimit
          })) || [],
          subFeatures: selectedPlan.planSubFeatures?.map(psf => ({
            key: psf.subFeature.key,
            limit: psf.requestLimit
          })) || [],
          options: selectedPlan.planOptions?.map(po => ({
            key: po.option.key,
            limit: po.requestLimit
          })) || [],
          variants: selectedPlan.planVariants?.map(pv => ({
            key: pv.variant.key,
            limit: pv.requestLimit
          })) || []
        }
      });
    } catch (error) {
      console.error('Error creating subscription:', error);
    }
  };

  const toggleGroupExpansion = (groupId) => {
    setExpandedGroups(prev => {
      const newSet = new Set(prev);
      if (newSet.has(groupId)) {
        newSet.delete(groupId);
      } else {
        newSet.add(groupId);
      }
      return newSet;
    });
  };

  if (brandsLoading) {
    return (
      <BrandSelectionSkeleton />
    );
  }

    return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Technology Management
          </h1>
          <p className="text-gray-600 mt-2">
            Manage AI beauty technologies for all brands
          </p>
        </div>

        {/* ✅ Refresh Button */}
        <Button
          onClick={handleRefreshAll}
          variant="outline"
          size="sm"
          className="flex items-center gap-2"
        >
          <RefreshCw className="h-4 w-4" />
          Refresh Data
        </Button>
      </div>

      {/* Brand Selection */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Building2 className="h-5 w-5 text-blue-600" />
            Select Brand & Team
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Choose Brand
              </label>
              <Select value={selectedBrandId} onValueChange={setSelectedBrandId}>
                <SelectTrigger>
                  <SelectValue placeholder="Select a brand to manage" />
                </SelectTrigger>
                <SelectContent>
                  {brands?.map((brand) => {
                    const hasActiveSubscription = brand.user?.Subscription && brand.user.Subscription.length > 0;
                    const subscriptionPlan = hasActiveSubscription ? brand.user.Subscription[0]?.plan?.name : null;

                    return (
                      <SelectItem key={brand.id} value={brand.id}>
                        <div className="flex items-center justify-between w-full gap-3">
                          <span className="font-medium">{brand.name}</span>
                          {hasActiveSubscription ? (
                            <Badge variant="outline" className="text-green-600 border-green-600 text-xs">
                              {subscriptionPlan || "Subscribed"}
                            </Badge>
                          ) : (
                            <Badge variant="outline" className="text-red-600 border-red-600 text-xs">
                              No Subscription
                            </Badge>
                          )}
                        </div>
                      </SelectItem>
                    );
                  })}
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Choose Team
              </label>
              <Select
                value={selectedTeamId}
                onValueChange={setSelectedTeamId}
                disabled={!selectedBrandId || teamsLoading}
              >
                <SelectTrigger>
                  <SelectValue placeholder={teamsLoading ? "Loading teams..." : "Select a team"} />
                </SelectTrigger>
                <SelectContent>
                  {teams?.map((team) => (
                    <SelectItem key={team.id} value={team.id}>
                      <div className="flex items-center justify-between w-full gap-3">
                        <span className="font-medium">{team.name}</span>
                        {team.subscriptions && team.subscriptions.length > 0 ? (
                          <Badge variant="outline" className="text-green-600 border-green-600 text-xs">
                            {team.subscriptions[0].plan.name}
                          </Badge>
                        ) : (
                          <Badge variant="outline" className="text-red-600 border-red-600 text-xs">
                            No Subscription
                          </Badge>
                        )}
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {selectedBrand && (
            <div className="mt-6 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-200">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-blue-100 rounded-lg">
                  <Building2 className="h-6 w-6 text-blue-600" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-800 text-lg">{selectedBrand.name}</h3>
                  <p className="text-sm text-gray-600 mt-1">{selectedBrand.description}</p>
                  {selectedBrand.website && (
                    <a
                      href={selectedBrand.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-blue-600 hover:underline inline-flex items-center gap-1 mt-1"
                    >
                      {selectedBrand.website}
                    </a>
                  )}
                </div>
                <div className="text-end">
                  <Badge variant={selectedBrand.isActive ? "default" : "secondary"}>
                    {selectedBrand.isActive ? "Active" : "Inactive"}
                  </Badge>
                </div>
              </div>
            </div>
          )}

          {/* Brand Subscription Warning */}
          {selectedBrand && (!selectedBrand.user?.Subscription || selectedBrand.user.Subscription.length === 0) && (
            <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg">
              <div className="flex items-center gap-3">
                <AlertTriangle className="h-5 w-5 text-red-600" />
                <div>
                  <h4 className="font-medium text-red-800">No Active Subscription</h4>
                  <p className="text-sm text-red-600 mt-1">
                    This brand doesn't have any active subscription. Technology features may be limited or unavailable.
                  </p>
                  <p className="text-xs text-red-500 mt-1">
                    Contact the brand owner to activate a subscription plan.
                  </p>
                </div>
              </div>
            </div>
          )}

          {selectedTeam && (
            <div className="mt-4 p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-200">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-green-100 rounded-lg">
                  <Users className="h-6 w-6 text-green-600" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-800 text-lg">{selectedTeam.name}</h3>
                  <p className="text-sm text-gray-600 mt-1">{selectedTeam.description}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <Badge variant="outline" className="text-xs">
                      {selectedTeam.members?.length || 0} members
                    </Badge>
                    <Badge variant="outline" className="text-xs">
                      Max: {selectedTeam.maxMembers || 'Unlimited'}
                    </Badge>
                  </div>
                </div>
                <div className="text-end">
                  <Badge variant={selectedTeam.isActive ? "default" : "secondary"} className="mb-2">
                    {selectedTeam.isActive ? "Active" : "Inactive"}
                  </Badge>
                  {selectedTeam.subscriptions && selectedTeam.subscriptions.length > 0 ? (
                    <div className="text-sm">
                      <p className="font-medium text-gray-800">{selectedTeam.subscriptions[0].plan.name}</p>
                      <p className="text-gray-600">${selectedTeam.subscriptions[0].plan.price}</p>
                    </div>
                  ) : (
                    <div className="text-sm">
                      <p className="font-medium text-red-600">No Subscription</p>
                      <p className="text-gray-500">This team has no active subscription</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Performance Metrics */}
      {selectedTeamId && hasActiveSubscription && teamMetrics && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5 text-green-600" />
              Team Performance Metrics
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-lg border border-blue-200">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-blue-600">Total Usage</p>
                    <p className="text-2xl font-bold text-blue-800">
                      {teamMetrics.totalUsage?.toLocaleString() || 0}
                    </p>
                  </div>
                  <Activity className="h-8 w-8 text-blue-600" />
                </div>
                <p className="text-xs text-blue-600 mt-1">API calls this month</p>
              </div>

              <div className="bg-gradient-to-br from-green-50 to-green-100 p-4 rounded-lg border border-green-200">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-green-600">Active Features</p>
                    <p className="text-2xl font-bold text-green-800">
                      {teamMetrics.activeFeatures || 0}
                    </p>
                  </div>
                  <Zap className="h-8 w-8 text-green-600" />
                </div>
                <p className="text-xs text-green-600 mt-1">Currently enabled</p>
              </div>

              <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-4 rounded-lg border border-purple-200">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-purple-600">Unique Users</p>
                    <p className="text-2xl font-bold text-purple-800">
                      {teamMetrics.uniqueUsers?.toLocaleString() || 0}
                    </p>
                  </div>
                  <Users className="h-8 w-8 text-purple-600" />
                </div>
                <p className="text-xs text-purple-600 mt-1">This month</p>
              </div>

              <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-4 rounded-lg border border-orange-200">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-orange-600">Conversion Rate</p>
                    <p className="text-2xl font-bold text-orange-800">
                      {teamMetrics.conversionRate?.toFixed(1) || 0}%
                    </p>
                  </div>
                  <TrendingUp className="h-8 w-8 text-orange-600" />
                </div>
                <p className="text-xs text-orange-600 mt-1">Try-on to purchase</p>
              </div>
            </div>

            {selectedTeam?.subscriptions && selectedTeam.subscriptions.length === 0 && (
              <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                <div className="flex items-center gap-3">
                  <AlertTriangle className="h-5 w-5 text-red-600" />
                  <div>
                    <h4 className="font-medium text-red-800">No Active Subscription</h4>
                    <p className="text-sm text-red-600 mt-1">
                      This team doesn't have any active subscription. Technology features may be limited.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* No Subscription Message */}
      {selectedTeamId && !hasActiveSubscription && (
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-center min-h-64">
              <div className="text-center">
                <div className="text-red-500 mb-4 text-6xl">⚠️</div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">No Active Subscription</h3>
                <p className="text-gray-600 mb-4">
                  This team doesn't have any active subscription. Technology features are not available.
                </p>
                <Button
                  onClick={() => setShowAddSubscription(true)}
                  className="bg-blue-600 hover:bg-blue-700 text-white"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add Subscription
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Technology Management */}
      {selectedTeamId && hasActiveSubscription && (
        <div className="space-y-4">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">Technology Management</h2>
            <p className="text-gray-600">Manage AI beauty technologies for selected team</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Content - Feature Groups */}
            <div className="lg:col-span-2 space-y-6">
            {featuresLoading ? (
              <FeatureGroupsSkeleton />
            ) : error ? (
      <div className="flex items-center justify-center min-h-64">
        <div className="text-center">
          <div className="text-red-500 mb-4">❌ Failed Loading Data</div>
          <p className="text-gray-600 mb-4">{error.message}</p>
          <button
            onClick={() => refetchFeatureGroups()}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
            ) : !featureGroups || featureGroups.length === 0 ? (
      <div className="flex items-center justify-center min-h-64">
        <div className="text-center">
                  <div className="text-gray-500">No feature groups found for this brand</div>
        </div>
      </div>
            ) : (
              featureGroups.map((group) => (
                <Card key={group.id} className="overflow-hidden">
                  <CardHeader className="pb-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-blue-50 rounded-lg">
                          {React.createElement(getGroupIcon(group.name), { className: "h-5 w-5 text-blue-600" })}
      </div>
                <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="text-lg font-semibold text-gray-800">
                    {group.name}
                  </h3>
                            {group.categories && group.categories.length > 0 && (
                              <Badge variant="outline" className="text-xs">
                                {group.categories.length} categories
                              </Badge>
                            )}
                            {updateGroupMutation.isPending && (
                              <Loader2 className="w-4 h-4 animate-spin text-blue-600" />
                            )}
                          </div>
                  {group.description && (
                            <p className="text-sm text-gray-600">{group.description}</p>
                  )}
                </div>
                      </div>

                      <div className="flex items-center gap-3">
                <ToggleSwitch
                  enabled={group.isEnabled}
                  onToggle={(enabled) => handleGroupToggle(group, enabled)}
                  disabled={updateGroupMutation.isPending}
                />
                        {group.isEnabled && group.categories && group.categories.length > 0 && (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => toggleGroupExpansion(group.id)}
                            className="p-2 h-8 w-8"
                          >
                            {expandedGroups.has(group.id) ? (
                              <ChevronDown className="h-4 w-4" />
                            ) : (
                              <ChevronRight className="h-4 w-4" />
                            )}
                          </Button>
                        )}
              </div>
                    </div>
                  </CardHeader>

                  <CardContent className="pt-0">
                    {/* Token Usage Display */}
                    <div className="mb-4 p-4 bg-gray-50 rounded-lg border">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                          <span className="text-sm font-medium text-gray-700">Token Usage</span>
                        </div>
                        <span className="text-sm font-semibold text-gray-800">
                          {group.usageCount} / {group.limit === 0 ? '∞' : group.limit || '∞'}
                        </span>
                      </div>

                      {/* Progress Bar */}
                      {group.limit && group.limit > 0 && (
                        <div className="space-y-2">
                          <div className="flex justify-between text-xs text-gray-600">
                            <span>Usage Progress</span>
                            <span>{Math.round((group.usageCount / group.limit) * 100)}%</span>
                          </div>
                          <Progress
                            value={Math.min((group.usageCount / group.limit) * 100, 100)}
                            className="h-2"
                          />
                        </div>
                      )}

                      {/* Action Buttons */}
                      <div className="flex items-center gap-2 mt-4">
                        <AddOnSubscription
                          group={group}
                          selectedBrandId={selectedBrandId}
                          onUpdate={() => refetchFeatureGroups()}
                        />
                        <LimitManagement
                          group={group}
                          selectedBrandId={selectedBrandId}
                          onUpdate={() => refetchFeatureGroups()}
                        />
                      </div>

                      {/* Usage Status */}
                      {group.limit === 0 ? null : group.limit && group.limit > 0 && (
                        <div className="mt-3">
                          {group.usageCount >= group.limit ? (
                            <div className="flex items-center gap-2 text-red-600 text-sm">
                              <AlertTriangle className="h-4 w-4" />
                              <span>Limit exceeded. Consider purchasing an add-on.</span>
                            </div>
                          ) : group.usageCount >= group.limit * 0.8 ? (
                            <div className="flex items-center gap-2 text-orange-600 text-sm">
                              <AlertTriangle className="h-4 w-4" />
                              <span>Approaching limit. Consider increasing capacity.</span>
                            </div>
                          ) : null}
                        </div>
                      )}
                    </div>

                    {/* Resource Limits Display */}
                    {(group.maxSKUs || group.maxTryons || group.maxAnalysis || group.maxSimulations || group.maxLicenses || group.maxRecommendations) && (
                      <div className="mb-4 p-4 bg-purple-50 rounded-lg border border-purple-200">
                        <div className="flex items-center gap-2 mb-3">
                          <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                          <span className="text-sm font-medium text-gray-700">Resource Limits</span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {/* SKU Limits */}
                          {group.maxSKUs && (
                            <div className="text-sm">
                              <div className="flex justify-between">
                                <span className="text-gray-600">Max SKUs:</span>
                                <span className="font-medium text-gray-800">{group.maxSKUs}</span>
                              </div>
                            </div>
                          )}

                          {/* Try-on Limits */}
                          {group.maxTryons && (
                            <div className="text-sm">
                              <div className="flex justify-between">
                                <span className="text-gray-600">Max Try-ons:</span>
                                <span className="font-medium text-gray-800">{group.maxTryons.toLocaleString()}</span>
                              </div>
                            </div>
                          )}

                          {/* Analysis Limits */}
                          {group.maxAnalysis && (
                            <div className="text-sm">
                              <div className="flex justify-between">
                                <span className="text-gray-600">Max Analysis:</span>
                                <span className="font-medium text-gray-800">{group.maxAnalysis.toLocaleString()}</span>
                              </div>
                            </div>
                          )}

                          {/* Simulation Limits */}
                          {group.maxSimulations && (
                            <div className="text-sm">
                              <div className="flex justify-between">
                                <span className="text-gray-600">Max Simulations:</span>
                                <span className="font-medium text-gray-800">{group.maxSimulations.toLocaleString()}</span>
                              </div>
                            </div>
                          )}

                          {/* License Limits */}
                          {group.maxLicenses && (
                            <div className="text-sm">
                              <div className="flex justify-between">
                                <span className="text-gray-600">Max Licenses:</span>
                                <span className="font-medium text-gray-800">{group.maxLicenses}</span>
                              </div>
                            </div>
                          )}

                          {/* Recommendation Limits */}
                          {group.maxRecommendations && (
                            <div className="text-sm">
                              <div className="flex justify-between">
                                <span className="text-gray-600">Max Recommendations:</span>
                                <span className="font-medium text-gray-800">{group.maxRecommendations.toLocaleString()}</span>
                              </div>
                            </div>
                          )}
                        </div>

                        {/* Add-on Information */}
                        {group.isAddon && (
                          <div className="mt-3 p-2 bg-yellow-50 rounded border border-yellow-200">
                            <div className="flex items-center gap-2 text-yellow-700 text-xs">
                              <Info className="h-3 w-3" />
                              <span>Add-on available for ${group.addonPrice}/month</span>
                            </div>
                          </div>
                        )}
                      </div>
                    )}

                    {/* Categories Section */}
                    {group.isEnabled && group.categories && group.categories.length > 0 && expandedGroups.has(group.id) && (
                      <div className="space-y-3 pt-4 border-t border-gray-100">
                        <div className="flex items-center gap-2 mb-3">
                          <div className="w-1 h-4 bg-gray-300 rounded-full"></div>
                          <h4 className="text-sm font-medium text-gray-700">Categories</h4>
                        </div>
                  {group.categories.map((category) => (
                    <CategoryItem
                      key={category.id}
                      category={category}
                      onUpdate={() => refetchFeatureGroups()}
                            selectedBrandId={selectedBrandId}
                    />
                  ))}
                </div>
              )}
                  </CardContent>
                </Card>
              ))
              )}
        </div>

          {/* Sidebar - Brand Info & Stats */}
        <div className="space-y-6">
            {selectedBrand && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="h-5 w-5 text-blue-600" />
                    Brand Information
                  </CardTitle>
                </CardHeader>
                <CardContent>
            <div className="space-y-4">
                    <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
                      <div className="p-2 bg-blue-100 rounded-lg">
                        <Building2 className="h-5 w-5 text-blue-600" />
                      </div>
              <div>
                        <h3 className="font-semibold text-gray-800">{selectedBrand.name}</h3>
                        <p className="text-sm text-gray-600">{selectedBrand.description}</p>
                </div>
              </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="p-3 bg-gray-50 rounded-lg">
                        <label className="text-xs font-medium text-gray-500 uppercase tracking-wide">Brand Status</label>
                        <div className="mt-1">
                          <Badge variant={selectedBrand.isActive ? "default" : "secondary"}>
                            {selectedBrand.isActive ? "Active" : "Inactive"}
                          </Badge>
                        </div>
                      </div>

                      <div className="p-3 bg-gray-50 rounded-lg">
                        <label className="text-xs font-medium text-gray-500 uppercase tracking-wide">Subscription</label>
                        <div className="mt-1">
                          {selectedBrand.user?.Subscription && selectedBrand.user.Subscription.length > 0 ? (
                            <div className="space-y-1">
                              <Badge variant="outline" className="text-green-600 border-green-600">
                                {selectedBrand.user.Subscription[0].plan.name}
                              </Badge>
                              <p className="text-xs text-gray-600">
                                Active since {new Date(selectedBrand.user.Subscription[0].startDate).toLocaleDateString()}
                              </p>
                            </div>
                          ) : (
                            <div className="space-y-1">
                              <Badge variant="outline" className="text-red-600 border-red-600">
                                No Subscription
                              </Badge>
                              <p className="text-xs text-gray-600">
                                Brand has no active subscription
                              </p>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    {selectedBrand.website && (
                      <div className="p-3 bg-gray-50 rounded-lg">
                        <label className="text-xs font-medium text-gray-500 uppercase tracking-wide">Website</label>
                        <a
                          href={selectedBrand.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm text-blue-600 hover:underline block mt-1"
                        >
                          {selectedBrand.website}
                        </a>
                </div>
                    )}

                    {selectedBrand.user?.Subscription?.[0] && (
                      <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                        <label className="text-xs font-medium text-green-600 uppercase tracking-wide">Subscription</label>
                        <div className="mt-2 space-y-1">
                          <div className="flex justify-between">
                            <span className="text-sm text-gray-600">Plan:</span>
                            <span className="text-sm font-medium text-gray-800">
                              {selectedBrand.user.Subscription[0].plan.name}
                          </span>
                        </div>
                          <div className="flex justify-between">
                            <span className="text-sm text-gray-600">Price:</span>
                            <span className="text-sm font-medium text-gray-800">
                              ${selectedBrand.user.Subscription[0].plan.price}
                          </span>
                          </div>
                    </div>
                  </div>
                )}

                {/* Plan Information */}
                {selectedBrand.user?.Subscription?.[0] && (
                  <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                    <label className="text-xs font-medium text-blue-600 uppercase tracking-wide">Plan Details</label>
                    <div className="mt-2 space-y-2">
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Package Type:</span>
                        <span className="text-sm font-medium text-gray-800">
                          {selectedBrand.user.Subscription[0].plan.packageType?.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()).join(' ') || 'N/A'}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Cycle Type:</span>
                        <span className="text-sm font-medium text-gray-800">
                          {selectedBrand.user.Subscription[0].plan.cycleType === 'ONE_TIME' ? 'One-time' :
                           selectedBrand.user.Subscription[0].plan.cycleType === 'MONTHLY' ? 'Monthly' :
                           selectedBrand.user.Subscription[0].plan.cycleType === 'HALF_ANNUAL' ? '6-Month' :
                           selectedBrand.user.Subscription[0].plan.cycleType === 'ANNUAL' ? 'Annual' : 'Custom'}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Duration:</span>
                        <span className="text-sm font-medium text-gray-800">
                          {selectedBrand.user.Subscription[0].plan.duration === 14 ? '2 weeks' :
                           selectedBrand.user.Subscription[0].plan.duration === 30 ? '1 month' :
                           selectedBrand.user.Subscription[0].plan.duration === 180 ? '6 months' :
                           selectedBrand.user.Subscription[0].plan.duration === 365 ? '1 year' :
                           `${selectedBrand.user.Subscription[0].plan.duration} days`}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Reset Frequency:</span>
                        <span className="text-sm font-medium text-gray-800">
                          {selectedBrand.user.Subscription[0].plan.resetFrequency?.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()).join(' ') || 'N/A'}
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Resource Usage & Limits */}
                {selectedBrand.user?.Subscription?.[0] && (
                  <div className="p-3 bg-purple-50 rounded-lg border border-purple-200">
                    <label className="text-xs font-medium text-purple-600 uppercase tracking-wide">Resource Usage & Limits</label>
                    <div className="mt-2 space-y-3">
                      {/* SKU Usage */}
                      {selectedBrand.user.Subscription[0].plan.maxSKUs && (
                        <div className="space-y-1">
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-gray-600">SKU Integration:</span>
                            <span className="text-sm font-medium text-gray-800">
                              {selectedBrand.user.Subscription[0].currentSKUs || 0}/{selectedBrand.user.Subscription[0].plan.maxSKUs}
                            </span>
                          </div>
                          <Progress
                            value={selectedBrand.user.Subscription[0].plan.maxSKUs > 0 ? Math.round(((selectedBrand.user.Subscription[0].currentSKUs || 0) / selectedBrand.user.Subscription[0].plan.maxSKUs) * 100) : 0}
                            className="h-2"
                          />
                          <p className="text-xs text-gray-500">
                            {selectedBrand.user.Subscription[0].plan.maxSKUs - (selectedBrand.user.Subscription[0].currentSKUs || 0)} SKUs remaining
                          </p>
                        </div>
                      )}

                      {/* Try-on Usage */}
                      {selectedBrand.user.Subscription[0].plan.maxTryons && (
                        <div className="space-y-1">
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-gray-600">Virtual Try-ons:</span>
                            <span className="text-sm font-medium text-gray-800">
                              {selectedBrand.user.Subscription[0].currentTryons || 0}/{selectedBrand.user.Subscription[0].plan.maxTryons.toLocaleString()}
                            </span>
                          </div>
                          <Progress
                            value={selectedBrand.user.Subscription[0].plan.maxTryons > 0 ? Math.round(((selectedBrand.user.Subscription[0].currentTryons || 0) / selectedBrand.user.Subscription[0].plan.maxTryons) * 100) : 0}
                            className="h-2"
                          />
                          <p className="text-xs text-gray-500">
                            {selectedBrand.user.Subscription[0].plan.maxTryons - (selectedBrand.user.Subscription[0].currentTryons || 0)} try-ons remaining
                          </p>
                        </div>
                      )}

                      {/* Analysis Usage */}
                      {selectedBrand.user.Subscription[0].plan.maxAnalysis && (
                        <div className="space-y-1">
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-gray-600">Skin Analysis:</span>
                            <span className="text-sm font-medium text-gray-800">
                              {selectedBrand.user.Subscription[0].currentAnalysis || 0}/{selectedBrand.user.Subscription[0].plan.maxAnalysis.toLocaleString()}
                            </span>
                          </div>
                          <Progress
                            value={selectedBrand.user.Subscription[0].plan.maxAnalysis > 0 ? Math.round(((selectedBrand.user.Subscription[0].currentAnalysis || 0) / selectedBrand.user.Subscription[0].plan.maxAnalysis) * 100) : 0}
                            className="h-2"
                          />
                          <p className="text-xs text-gray-500">
                            {selectedBrand.user.Subscription[0].plan.maxAnalysis - (selectedBrand.user.Subscription[0].currentAnalysis || 0)} analyses remaining
                          </p>
                        </div>
                      )}

                      {/* Simulation Usage */}
                      {selectedBrand.user.Subscription[0].plan.maxSimulations && (
                        <div className="space-y-1">
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-gray-600">Skin Simulations:</span>
                            <span className="text-sm font-medium text-gray-800">
                              {selectedBrand.user.Subscription[0].currentSimulations || 0}/{selectedBrand.user.Subscription[0].plan.maxSimulations.toLocaleString()}
                            </span>
                          </div>
                          <Progress
                            value={selectedBrand.user.Subscription[0].plan.maxSimulations > 0 ? Math.round(((selectedBrand.user.Subscription[0].currentSimulations || 0) / selectedBrand.user.Subscription[0].plan.maxSimulations) * 100) : 0}
                            className="h-2"
                          />
                          <p className="text-xs text-gray-500">
                            {selectedBrand.user.Subscription[0].plan.maxSimulations - (selectedBrand.user.Subscription[0].currentSimulations || 0)} simulations remaining
                          </p>
                        </div>
                      )}

                      {/* License Usage */}
                      {selectedBrand.user.Subscription[0].plan.maxLicenses && (
                        <div className="space-y-1">
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-gray-600">Licenses:</span>
                            <span className="text-sm font-medium text-gray-800">
                              {selectedBrand.user.Subscription[0].currentLicenses || 0}/{selectedBrand.user.Subscription[0].plan.maxLicenses}
                            </span>
                          </div>
                          <Progress
                            value={selectedBrand.user.Subscription[0].plan.maxLicenses > 0 ? Math.round(((selectedBrand.user.Subscription[0].currentLicenses || 0) / selectedBrand.user.Subscription[0].plan.maxLicenses) * 100) : 0}
                            className="h-2"
                          />
                          <p className="text-xs text-gray-500">
                            {selectedBrand.user.Subscription[0].plan.maxLicenses - (selectedBrand.user.Subscription[0].currentLicenses || 0)} licenses remaining
                          </p>
                        </div>
                      )}

                      {/* Admin Usage */}
                      {selectedBrand.user.Subscription[0].plan.maxAdmins && selectedBrand.user.Subscription[0].plan.maxAdmins > 0 && (
                        <div className="space-y-1">
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-gray-600">Admin Users:</span>
                            <span className="text-sm font-medium text-gray-800">
                              {selectedBrand.user.Subscription[0].currentAdmins || 0}/{selectedBrand.user.Subscription[0].plan.maxAdmins === -1 ? '∞' : selectedBrand.user.Subscription[0].plan.maxAdmins}
                            </span>
                          </div>
                          {selectedBrand.user.Subscription[0].plan.maxAdmins !== -1 && (
                            <>
                              <Progress
                                value={selectedBrand.user.Subscription[0].plan.maxAdmins > 0 ? Math.round(((selectedBrand.user.Subscription[0].currentAdmins || 0) / selectedBrand.user.Subscription[0].plan.maxAdmins) * 100) : 0}
                                className="h-2"
                              />
                              <p className="text-xs text-gray-500">
                                {selectedBrand.user.Subscription[0].plan.maxAdmins - (selectedBrand.user.Subscription[0].currentAdmins || 0)} admin slots remaining
                              </p>
                            </>
                          )}
                          {selectedBrand.user.Subscription[0].plan.maxAdmins === -1 && (
                            <p className="text-xs text-green-600">
                              Unlimited admin users
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Reset Information */}
                {selectedBrand.user?.Subscription?.[0] && (
                  <div className="p-3 bg-orange-50 rounded-lg border border-orange-200">
                    <label className="text-xs font-medium text-orange-600 uppercase tracking-wide">Reset Information</label>
                    <div className="mt-2 space-y-2">
                      {selectedBrand.user.Subscription[0].lastResetDate && (
                        <div className="flex justify-between">
                          <span className="text-sm text-gray-600">Last Reset:</span>
                          <span className="text-sm font-medium text-gray-800">
                            {new Date(selectedBrand.user.Subscription[0].lastResetDate).toLocaleDateString()}
                          </span>
                        </div>
                      )}
                      {selectedBrand.user.Subscription[0].nextResetDate && (
                        <div className="flex justify-between">
                          <span className="text-sm text-gray-600">Next Reset:</span>
                          <span className="text-sm font-medium text-gray-800">
                            {new Date(selectedBrand.user.Subscription[0].nextResetDate).toLocaleDateString()}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
                </CardContent>
              </Card>
            )}

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Eye className="h-5 w-5 text-blue-600" />
                  Quick Actions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <Button
                    variant="outline"
                    className="w-full justify-start"
                    onClick={() => {
                      toast.info("Enable all features functionality coming soon");
                    }}
                  >
                    <Settings className="h-4 w-4 mr-2" />
                    Enable All Features
                  </Button>

                  <Button
                    variant="outline"
                    className="w-full justify-start"
                    onClick={() => {
                      toast.info("Reset tokens functionality coming soon");
                    }}
                  >
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Reset Monthly Tokens
                  </Button>

                  <Button
                    variant="outline"
                    className="w-full justify-start"
                    onClick={() => {
                      toast.info("Export data functionality coming soon");
                    }}
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Export Usage Data
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
        </div>
      )}

      {!selectedBrandId && (
        <Card>
          <CardContent className="flex items-center justify-center min-h-64">
            <div className="text-center">
              <Building2 className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">Select a Brand</h3>
              <p className="text-gray-600">Choose a brand from the dropdown above to manage their technology settings</p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Add Subscription Dialog */}
      <Dialog open={showAddSubscription} onOpenChange={setShowAddSubscription}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Add Subscription</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="plan-select">Select Plan</Label>
              <Select value={selectedPlanId} onValueChange={setSelectedPlanId}>
                <SelectTrigger>
                  <SelectValue placeholder="Choose a subscription plan" />
                </SelectTrigger>
                <SelectContent>
                  {plansLoading ? (
                    <SelectItem value="loading" disabled>
                      <div className="flex items-center gap-2">
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Loading plans...
                      </div>
                    </SelectItem>
                  ) : plansError ? (
                    <SelectItem value="error" disabled>
                      <div className="text-red-500">Error loading plans</div>
                    </SelectItem>
                  ) : servicePlans && servicePlans.length > 0 ? (
                    servicePlans.map((plan) => (
                      <SelectItem key={plan.id} value={plan.id}>
                        <div className="flex items-center justify-between w-full">
                          <span className="font-medium">{plan.name}</span>
                          <span className="text-sm text-gray-500 ml-2">${plan.price}</span>
                        </div>
                      </SelectItem>
                    ))
                  ) : (
                    <SelectItem value="no-plans" disabled>
                      <div className="text-gray-500">No plans available</div>
                    </SelectItem>
                  )}
                </SelectContent>
              </Select>
            </div>

            {selectedPlanId && (
              <div className="p-3 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-600">
                  Selected plan: <span className="font-medium">{servicePlans?.find(p => p.id === selectedPlanId)?.name}</span>
                </p>
                <p className="text-sm text-gray-600">
                  Price: <span className="font-medium">${servicePlans?.find(p => p.id === selectedPlanId)?.price}</span>
                </p>
              </div>
            )}

            <div className="flex justify-end gap-3">
              <Button
                variant="outline"
                onClick={() => {
                  setShowAddSubscription(false);
                  setSelectedPlanId('');
                }}
              >
                Cancel
              </Button>
              <Button
                onClick={handleCreateSubscription}
                disabled={!selectedPlanId || createSubscription.isPending}
                className="bg-blue-600 hover:bg-blue-700"
              >
                {createSubscription.isPending ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Creating...
                  </>
                ) : (
                  'Create Subscription'
                )}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}