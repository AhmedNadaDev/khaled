"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { ChevronDown, ChevronRight, Settings } from "lucide-react";
import { api } from "@/trpc/react";

interface HierarchicalSelection {
  groups: string[];
  categories: string[];
  features: string[];
  subFeatures: string[];
  options: string[];
  variants: string[];
}

interface LimitSettings {
  requestLimit: number;
  isUnlimited: boolean;
  maxSKUs?: number;
  maxTryons?: number;
  maxAnalysis?: number;
  maxSimulations?: number;
  maxSimulatedFacialZones?: number;
  maxFacialSimulations?: number;
  maxSkinScans?: number;
  maxFaceAnalysis?: number;
  maxLicenses?: number;
  maxRecommendations?: number;
  maxLooks?: number;
  maxUniqueUsers?: number;
  maxProductCategories?: number;
  maxFoundationProducts?: number;
  maxProductIntegrations?: number;
  isAddon?: boolean;
  addonPrice?: number;
  // Feature toggles (On/Off)
  skincareRecommendationEnabled?: boolean;
  skinScoresEnabled?: boolean;
  skinReportStorageEnabled?: boolean;
  clientProfileStorageEnabled?: boolean;
  faceReportStorageEnabled?: boolean;
  makeupRecommendationEnabled?: boolean;
  accessoriesRecommendationEnabled?: boolean;
  perfumeRecommendationEnabled?: boolean;
  completeLooksRecommendationEnabled?: boolean;
  reportGenerationEnabled?: boolean;
}

interface AdminHierarchicalSelectorProps {
  selectedTechnologies: HierarchicalSelection;
  onSelectionChange: (selection: HierarchicalSelection) => void;
  limitSettings?: Record<string, LimitSettings>;
  onLimitSettingsChange?: (settings: Record<string, LimitSettings>) => void;
}

export default function AdminHierarchicalSelector({
  selectedTechnologies,
  onSelectionChange,
  limitSettings = {},
  onLimitSettingsChange,
}: AdminHierarchicalSelectorProps) {
  const [expandedItems, setExpandedItems] = useState<Record<string, boolean>>({});
  const [showLimitSettings, setShowLimitSettings] = useState<Record<string, boolean>>({});

  // Get all feature groups with full hierarchy
  const { data: featureGroups, isLoading } = api.service.getService.useQuery();

  // Helper function to get all children of a group
  const getAllChildren = (groupKey: string) => {
    if (!featureGroups) return { categories: [], features: [], subFeatures: [], options: [], variants: [] };
    
    const group = featureGroups.find(g => g.key === groupKey);
    if (!group) return { categories: [], features: [], subFeatures: [], options: [], variants: [] };

    const categories = group.categories?.map(c => c.key) || [];
    const features = group.categories?.flatMap(c => c.features?.map(f => f.key) || []) || [];
    const subFeatures = group.categories?.flatMap(c => 
      c.features?.flatMap(f => f.subFeatures?.map(sf => sf.key) || []) || []
    ) || [];
    const options = group.categories?.flatMap(c => 
      c.features?.flatMap(f => 
        f.subFeatures?.flatMap(sf => sf.options?.map(o => o.key) || []) || []
      ) || []
    ) || [];
    const variants = group.categories?.flatMap(c => 
      c.features?.flatMap(f => 
        f.subFeatures?.flatMap(sf => 
          sf.options?.flatMap(o => o.variants?.map(v => v.key) || []) || []
        ) || []
      ) || []
    ) || [];

    return { categories, features, subFeatures, options, variants };
  };

  // Helper function to get all children of a category
  const getAllCategoryChildren = (categoryKey: string) => {
    if (!featureGroups) return { features: [], subFeatures: [], options: [], variants: [] };
    
    const category = featureGroups
      .flatMap(g => g.categories)
      .find(c => c.key === categoryKey);
    if (!category) return { features: [], subFeatures: [], options: [], variants: [] };

    const features = category.features?.map(f => f.key) || [];
    const subFeatures = category.features?.flatMap(f => f.subFeatures?.map(sf => sf.key) || []) || [];
    const options = category.features?.flatMap(f => 
      f.subFeatures?.flatMap(sf => sf.options?.map(o => o.key) || []) || []
    ) || [];
    const variants = category.features?.flatMap(f => 
      f.subFeatures?.flatMap(sf => 
        sf.options?.flatMap(o => o.variants?.map(v => v.key) || []) || []
      ) || []
    ) || [];

    return { features, subFeatures, options, variants };
  };

  // Helper function to get all children of a feature
  const getAllFeatureChildren = (featureKey: string) => {
    if (!featureGroups) return { subFeatures: [], options: [], variants: [] };
    
    const feature = featureGroups
      .flatMap(g => g.categories)
      .flatMap(c => c.features)
      .find(f => f.key === featureKey);
    if (!feature) return { subFeatures: [], options: [], variants: [] };

    const subFeatures = feature.subFeatures?.map(sf => sf.key) || [];
    const options = feature.subFeatures?.flatMap(sf => sf.options?.map(o => o.key) || []) || [];
    const variants = feature.subFeatures?.flatMap(sf => 
      sf.options?.flatMap(o => o.variants?.map(v => v.key) || []) || []
    ) || [];

    return { subFeatures, options, variants };
  };

  // Helper function to get all children of a subFeature
  const getAllSubFeatureChildren = (subFeatureKey: string) => {
    if (!featureGroups) return { options: [], variants: [] };
    
    const subFeature = featureGroups
      .flatMap(g => g.categories)
      .flatMap(c => c.features)
      .flatMap(f => f.subFeatures)
      .find(sf => sf.key === subFeatureKey);
    if (!subFeature) return { options: [], variants: [] };

    const options = subFeature.options?.map(o => o.key) || [];
    const variants = subFeature.options?.flatMap(o => o.variants?.map(v => v.key) || []) || [];

    return { options, variants };
  };

  // Helper function to get all children of an option
  const getAllOptionChildren = (optionKey: string) => {
    if (!featureGroups) return { variants: [] };
    
    const option = featureGroups
      .flatMap(g => g.categories)
      .flatMap(c => c.features)
      .flatMap(f => f.subFeatures)
      .flatMap(sf => sf.options)
      .find(o => o.key === optionKey);
    if (!option) return { variants: [] };

    const variants = option.variants?.map(v => v.key) || [];

    return { variants };
  };

  const toggleSelection = (level: keyof HierarchicalSelection, key: string) => {
    const currentSelection = selectedTechnologies[level];
    const isSelected = currentSelection.includes(key);

    const newSelection: HierarchicalSelection = { ...selectedTechnologies };

    if (isSelected) {
      // Remove selection and all its children
      newSelection[level] = currentSelection.filter((k) => k !== key);
      
      // Remove all children based on level
      if (level === "groups") {
        const children = getAllChildren(key);
        newSelection.categories = newSelection.categories.filter(k => !children.categories.includes(k));
        newSelection.features = newSelection.features.filter(k => !children.features.includes(k));
        newSelection.subFeatures = newSelection.subFeatures.filter(k => !children.subFeatures.includes(k));
        newSelection.options = newSelection.options.filter(k => !children.options.includes(k));
        newSelection.variants = newSelection.variants.filter(k => !children.variants.includes(k));
      } else if (level === "categories") {
        const children = getAllCategoryChildren(key);
        newSelection.features = newSelection.features.filter(k => !children.features.includes(k));
        newSelection.subFeatures = newSelection.subFeatures.filter(k => !children.subFeatures.includes(k));
        newSelection.options = newSelection.options.filter(k => !children.options.includes(k));
        newSelection.variants = newSelection.variants.filter(k => !children.variants.includes(k));
      } else if (level === "features") {
        const children = getAllFeatureChildren(key);
        newSelection.subFeatures = newSelection.subFeatures.filter(k => !children.subFeatures.includes(k));
        newSelection.options = newSelection.options.filter(k => !children.options.includes(k));
        newSelection.variants = newSelection.variants.filter(k => !children.variants.includes(k));
      } else if (level === "subFeatures") {
        const children = getAllSubFeatureChildren(key);
        newSelection.options = newSelection.options.filter(k => !children.options.includes(k));
        newSelection.variants = newSelection.variants.filter(k => !children.variants.includes(k));
      } else if (level === "options") {
        const children = getAllOptionChildren(key);
        newSelection.variants = newSelection.variants.filter(k => !children.variants.includes(k));
      }
    } else {
      // Add selection and all its children
      newSelection[level] = [...currentSelection, key];
      
      // Add all children based on level
      if (level === "groups") {
        const children = getAllChildren(key);
        newSelection.categories = [...new Set([...newSelection.categories, ...children.categories])];
        newSelection.features = [...new Set([...newSelection.features, ...children.features])];
        newSelection.subFeatures = [...new Set([...newSelection.subFeatures, ...children.subFeatures])];
        newSelection.options = [...new Set([...newSelection.options, ...children.options])];
        newSelection.variants = [...new Set([...newSelection.variants, ...children.variants])];
      } else if (level === "categories") {
        const children = getAllCategoryChildren(key);
        newSelection.features = [...new Set([...newSelection.features, ...children.features])];
        newSelection.subFeatures = [...new Set([...newSelection.subFeatures, ...children.subFeatures])];
        newSelection.options = [...new Set([...newSelection.options, ...children.options])];
        newSelection.variants = [...new Set([...newSelection.variants, ...children.variants])];
      } else if (level === "features") {
        const children = getAllFeatureChildren(key);
        newSelection.subFeatures = [...new Set([...newSelection.subFeatures, ...children.subFeatures])];
        newSelection.options = [...new Set([...newSelection.options, ...children.options])];
        newSelection.variants = [...new Set([...newSelection.variants, ...children.variants])];
      } else if (level === "subFeatures") {
        const children = getAllSubFeatureChildren(key);
        newSelection.options = [...new Set([...newSelection.options, ...children.options])];
        newSelection.variants = [...new Set([...newSelection.variants, ...children.variants])];
      } else if (level === "options") {
        const children = getAllOptionChildren(key);
        newSelection.variants = [...new Set([...newSelection.variants, ...children.variants])];
      }
    }

    onSelectionChange(newSelection);
  };

  const toggleExpanded = (key: string) => {
    setExpandedItems((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const toggleLimitSettings = (key: string) => {
    setShowLimitSettings((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const updateLimitSetting = (key: string, field: keyof LimitSettings, value: string | number | boolean | undefined) => {
    if (!onLimitSettingsChange) return;
    
    const currentSettings = limitSettings[key] ?? {
      requestLimit: 100,
      isUnlimited: false,
    };
    
    const updatedSettings: Record<string, LimitSettings> = {
      ...limitSettings,
      [key]: {
        ...currentSettings,
        [field]: value,
      },
    };
    
    onLimitSettingsChange(updatedSettings);
  };

  const isSelected = (level: keyof HierarchicalSelection, key: string) => {
    return selectedTechnologies[level].includes(key);
  };

  const getSelectionCount = (level: keyof HierarchicalSelection) => {
    return selectedTechnologies[level].length;
  };

  if (isLoading) {
    return (
      <div className="space-y-4">
        {Array.from({ length: 3 }).map((_, i: number) => (
          <div key={i} className="animate-pulse">
            <div className="h-6 bg-gray-200 rounded mb-2" />
            <div className="h-4 bg-gray-200 rounded" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Selection Summary */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h3 className="text-lg font-semibold text-gray-800 mb-3">Selection Summary</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">{getSelectionCount("groups")}</div>
            <div className="text-sm text-gray-600">Groups</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">{getSelectionCount("categories")}</div>
            <div className="text-sm text-gray-600">Categories</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-yellow-600">{getSelectionCount("features")}</div>
            <div className="text-sm text-gray-600">Features</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-orange-600">{getSelectionCount("subFeatures")}</div>
            <div className="text-sm text-gray-600">Sub Features</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-600">{getSelectionCount("options")}</div>
            <div className="text-sm text-gray-600">Options</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-pink-600">{getSelectionCount("variants")}</div>
            <div className="text-sm text-gray-600">Variants</div>
          </div>
        </div>
      </div>

      {/* Feature Groups */}
      <div className="space-y-4">
        <h3 className="text-xl font-semibold text-gray-800">Select Technologies</h3>
        {featureGroups?.map((group) => (
          <Card key={group.id} className="border border-gray-200">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Checkbox
                    checked={isSelected("groups", group.key)}
                    onCheckedChange={() => toggleSelection("groups", group.key)}
                    className="border-gray-300"
                  />
                  <div>
                    <CardTitle className="text-gray-800 text-lg">{group.name}</CardTitle>
                    <p className="text-gray-600 text-sm">${(group.price || 0) / 1000}k</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="border-gray-300 text-gray-600">
                    {group.categories?.length || 0} categories
                  </Badge>
                  {isSelected("groups", group.key) && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => toggleLimitSettings(`group-${group.key}`)}
                      className="text-blue-600 hover:text-blue-800"
                    >
                      <Settings className="h-4 w-4" />
                    </Button>
                  )}
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => toggleExpanded(`group-${group.id}`)}
                    className="text-gray-600 hover:text-gray-800"
                  >
                    {expandedItems[`group-${group.id}`] ? (
                      <ChevronDown className="h-4 w-4" />
                    ) : (
                      <ChevronRight className="h-4 w-4" />
                    )}
                  </Button>
                </div>
              </div>
            </CardHeader>

            {/* Limit Settings */}
            {isSelected("groups", group.key) && showLimitSettings[`group-${group.key}`] && (
              <CardContent className="pt-0 pb-3">
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 ml-6">
                  <h4 className="text-sm font-medium text-blue-800 mb-3">Limit Settings</h4>
                  
                  {/* Common Fields */}
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-4">
                    <div>
                      <Label htmlFor={`requestLimit-${group.key}`} className="text-xs">Request Limit</Label>
                      <Input
                        id={`requestLimit-${group.key}`}
                        type="number"
                        value={limitSettings[`group-${group.key}`]?.requestLimit ?? 100}
                        onChange={(e) => updateLimitSetting(`group-${group.key}`, 'requestLimit', parseInt(e.target.value) ?? 0)}
                        className="h-8 text-xs"
                      />
                    </div>
                    <div>
                      <Label htmlFor={`maxSKUs-${group.key}`} className="text-xs">Max SKUs</Label>
                      <Input
                        id={`maxSKUs-${group.key}`}
                        type="number"
                        value={limitSettings[`group-${group.key}`]?.maxSKUs ?? ''}
                        onChange={(e) => updateLimitSetting(`group-${group.key}`, 'maxSKUs', parseInt(e.target.value) || undefined)}
                        className="h-8 text-xs"
                        placeholder="Unlimited"
                      />
                    </div>
                    <div>
                      <Label htmlFor={`maxTryons-${group.key}`} className="text-xs">Max Try-ons</Label>
                      <Input
                        id={`maxTryons-${group.key}`}
                        type="number"
                        value={limitSettings[`group-${group.key}`]?.maxTryons ?? ''}
                        onChange={(e) => updateLimitSetting(`group-${group.key}`, 'maxTryons', parseInt(e.target.value) || undefined)}
                        className="h-8 text-xs"
                        placeholder="Unlimited"
                      />
                    </div>
                    <div>
                      <Label htmlFor={`maxAnalysis-${group.key}`} className="text-xs">Max Analysis</Label>
                      <Input
                        id={`maxAnalysis-${group.key}`}
                        type="number"
                        value={limitSettings[`group-${group.key}`]?.maxAnalysis ?? ''}
                        onChange={(e) => updateLimitSetting(`group-${group.key}`, 'maxAnalysis', parseInt(e.target.value) || undefined)}
                        className="h-8 text-xs"
                        placeholder="Unlimited"
                      />
                    </div>
                    <div>
                      <Label htmlFor={`maxSimulations-${group.key}`} className="text-xs">Max Simulations</Label>
                      <Input
                        id={`maxSimulations-${group.key}`}
                        type="number"
                        value={limitSettings[`group-${group.key}`]?.maxSimulations ?? ''}
                        onChange={(e) => updateLimitSetting(`group-${group.key}`, 'maxSimulations', parseInt(e.target.value) || undefined)}
                        className="h-8 text-xs"
                        placeholder="Unlimited"
                      />
                    </div>
                    <div>
                      <Label htmlFor={`maxLicenses-${group.key}`} className="text-xs">Max Licenses</Label>
                      <Input
                        id={`maxLicenses-${group.key}`}
                        type="number"
                        value={limitSettings[`group-${group.key}`]?.maxLicenses ?? ''}
                        onChange={(e) => updateLimitSetting(`group-${group.key}`, 'maxLicenses', parseInt(e.target.value) || undefined)}
                        className="h-8 text-xs"
                        placeholder="Unlimited"
                      />
                    </div>
                  </div>

                  {/* Face Analyzer Specific Fields */}
                  {group.key === 'face_analyzer' && (
                    <div className="border-t border-blue-300 pt-4 mb-4">
                      <h5 className="text-sm font-medium text-blue-800 mb-3">Face Analyzer Settings</h5>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        <div>
                          <Label htmlFor={`maxAnalysis-${group.key}`} className="text-xs">Max Analysis</Label>
                          <Input
                            id={`maxAnalysis-${group.key}`}
                            type="number"
                            value={limitSettings[`group-${group.key}`]?.maxAnalysis ?? ''}
                            onChange={(e) => updateLimitSetting(`group-${group.key}`, 'maxAnalysis', parseInt(e.target.value) || undefined)}
                            className="h-8 text-xs"
                            placeholder="Unlimited"
                          />
                        </div>
                        <div>
                          <Label htmlFor={`maxFaceAnalysis-${group.key}`} className="text-xs">Number of Face Analysis</Label>
                          <Input
                            id={`maxFaceAnalysis-${group.key}`}
                            type="number"
                            value={limitSettings[`group-${group.key}`]?.maxFaceAnalysis ?? ''}
                            onChange={(e) => updateLimitSetting(`group-${group.key}`, 'maxFaceAnalysis', parseInt(e.target.value) || undefined)}
                            className="h-8 text-xs"
                            placeholder="Unlimited"
                          />
                        </div>
                        <div>
                          <Label htmlFor={`maxProductIntegrations-${group.key}`} className="text-xs">Number of Products Integration for recommendation</Label>
                          <Input
                            id={`maxProductIntegrations-${group.key}`}
                            type="number"
                            value={limitSettings[`group-${group.key}`]?.maxProductIntegrations ?? ''}
                            onChange={(e) => updateLimitSetting(`group-${group.key}`, 'maxProductIntegrations', parseInt(e.target.value) || undefined)}
                            className="h-8 text-xs"
                            placeholder="Unlimited"
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-3">
                        <div className="flex items-center gap-2">
                          <Switch
                            id={`reportGenerationEnabled-${group.key}`}
                            checked={limitSettings[`group-${group.key}`]?.reportGenerationEnabled ?? false}
                            onCheckedChange={(checked) => updateLimitSetting(`group-${group.key}`, 'reportGenerationEnabled', checked)}
                          />
                          <Label htmlFor={`reportGenerationEnabled-${group.key}`} className="text-xs">Generate Report</Label>
                        </div>
                        <div className="flex items-center gap-2">
                          <Switch
                            id={`faceReportStorageEnabled-${group.key}`}
                            checked={limitSettings[`group-${group.key}`]?.faceReportStorageEnabled ?? false}
                            onCheckedChange={(checked) => updateLimitSetting(`group-${group.key}`, 'faceReportStorageEnabled', checked)}
                          />
                          <Label htmlFor={`faceReportStorageEnabled-${group.key}`} className="text-xs">Face Report Storage</Label>
                        </div>
                        <div className="flex items-center gap-2">
                          <Switch
                            id={`makeupRecommendationEnabled-${group.key}`}
                            checked={limitSettings[`group-${group.key}`]?.makeupRecommendationEnabled ?? false}
                            onCheckedChange={(checked) => updateLimitSetting(`group-${group.key}`, 'makeupRecommendationEnabled', checked)}
                          />
                          <Label htmlFor={`makeupRecommendationEnabled-${group.key}`} className="text-xs">Makeup Products Recommendation</Label>
                        </div>
                        <div className="flex items-center gap-2">
                          <Switch
                            id={`accessoriesRecommendationEnabled-${group.key}`}
                            checked={limitSettings[`group-${group.key}`]?.accessoriesRecommendationEnabled ?? false}
                            onCheckedChange={(checked) => updateLimitSetting(`group-${group.key}`, 'accessoriesRecommendationEnabled', checked)}
                          />
                          <Label htmlFor={`accessoriesRecommendationEnabled-${group.key}`} className="text-xs">Accessories Products Recommendations</Label>
                        </div>
                        <div className="flex items-center gap-2">
                          <Switch
                            id={`perfumeRecommendationEnabled-${group.key}`}
                            checked={limitSettings[`group-${group.key}`]?.perfumeRecommendationEnabled ?? false}
                            onCheckedChange={(checked) => updateLimitSetting(`group-${group.key}`, 'perfumeRecommendationEnabled', checked)}
                          />
                          <Label htmlFor={`perfumeRecommendationEnabled-${group.key}`} className="text-xs">Perfumes Recommendations</Label>
                        </div>
                        <div className="flex items-center gap-2">
                          <Switch
                            id={`completeLooksRecommendationEnabled-${group.key}`}
                            checked={limitSettings[`group-${group.key}`]?.completeLooksRecommendationEnabled ?? false}
                            onCheckedChange={(checked) => updateLimitSetting(`group-${group.key}`, 'completeLooksRecommendationEnabled', checked)}
                          />
                          <Label htmlFor={`completeLooksRecommendationEnabled-${group.key}`} className="text-xs">Complete Looks Recommendations</Label>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Skin Analysis Specific Fields */}
                  {group.key === 'skin_analysis' && (
                    <div className="border-t border-blue-300 pt-4 mb-4">
                      <h5 className="text-sm font-medium text-blue-800 mb-3">Skin Analysis Settings</h5>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        <div>
                          <Label htmlFor={`maxAnalysis-${group.key}`} className="text-xs">Max Analysis</Label>
                          <Input
                            id={`maxAnalysis-${group.key}`}
                            type="number"
                            value={limitSettings[`group-${group.key}`]?.maxAnalysis ?? ''}
                            onChange={(e) => updateLimitSetting(`group-${group.key}`, 'maxAnalysis', parseInt(e.target.value) || undefined)}
                            className="h-8 text-xs"
                            placeholder="Unlimited"
                          />
                        </div>
                        <div>
                          <Label htmlFor={`maxSkinScans-${group.key}`} className="text-xs">Number of Skin Scans</Label>
                          <Input
                            id={`maxSkinScans-${group.key}`}
                            type="number"
                            value={limitSettings[`group-${group.key}`]?.maxSkinScans ?? ''}
                            onChange={(e) => updateLimitSetting(`group-${group.key}`, 'maxSkinScans', parseInt(e.target.value) || undefined)}
                            className="h-8 text-xs"
                            placeholder="Unlimited"
                          />
                        </div>
                        <div>
                          <Label htmlFor={`maxProductIntegrations-${group.key}`} className="text-xs">Number of Products Integration for recommendation</Label>
                          <Input
                            id={`maxProductIntegrations-${group.key}`}
                            type="number"
                            value={limitSettings[`group-${group.key}`]?.maxProductIntegrations ?? ''}
                            onChange={(e) => updateLimitSetting(`group-${group.key}`, 'maxProductIntegrations', parseInt(e.target.value) || undefined)}
                            className="h-8 text-xs"
                            placeholder="Unlimited"
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-3">
                        <div className="flex items-center gap-2">
                          <Switch
                            id={`skinScoresEnabled-${group.key}`}
                            checked={limitSettings[`group-${group.key}`]?.skinScoresEnabled ?? false}
                            onCheckedChange={(checked) => updateLimitSetting(`group-${group.key}`, 'skinScoresEnabled', checked)}
                          />
                          <Label htmlFor={`skinScoresEnabled-${group.key}`} className="text-xs">Skin Scores</Label>
                        </div>
                        <div className="flex items-center gap-2">
                          <Switch
                            id={`reportGenerationEnabled-${group.key}`}
                            checked={limitSettings[`group-${group.key}`]?.reportGenerationEnabled ?? false}
                            onCheckedChange={(checked) => updateLimitSetting(`group-${group.key}`, 'reportGenerationEnabled', checked)}
                          />
                          <Label htmlFor={`reportGenerationEnabled-${group.key}`} className="text-xs">Generate Report</Label>
                        </div>
                        <div className="flex items-center gap-2">
                          <Switch
                            id={`skinReportStorageEnabled-${group.key}`}
                            checked={limitSettings[`group-${group.key}`]?.skinReportStorageEnabled ?? false}
                            onCheckedChange={(checked) => updateLimitSetting(`group-${group.key}`, 'skinReportStorageEnabled', checked)}
                          />
                          <Label htmlFor={`skinReportStorageEnabled-${group.key}`} className="text-xs">Skin Report Storage</Label>
                        </div>
                        <div className="flex items-center gap-2">
                          <Switch
                            id={`skincareRecommendationEnabled-${group.key}`}
                            checked={limitSettings[`group-${group.key}`]?.skincareRecommendationEnabled ?? false}
                            onCheckedChange={(checked) => updateLimitSetting(`group-${group.key}`, 'skincareRecommendationEnabled', checked)}
                          />
                          <Label htmlFor={`skincareRecommendationEnabled-${group.key}`} className="text-xs">Skincare Product Recommendation</Label>
                        </div>
                        <div className="flex items-center gap-2">
                          <Switch
                            id={`clientProfileStorageEnabled-${group.key}`}
                            checked={limitSettings[`group-${group.key}`]?.clientProfileStorageEnabled ?? false}
                            onCheckedChange={(checked) => updateLimitSetting(`group-${group.key}`, 'clientProfileStorageEnabled', checked)}
                          />
                          <Label htmlFor={`clientProfileStorageEnabled-${group.key}`} className="text-xs">Client Profile Storage for CRM</Label>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Skin Tone Finder Specific Fields */}
                  {group.key === 'skin_tone_finder' && (
                    <div className="border-t border-blue-300 pt-4 mb-4">
                      <h5 className="text-sm font-medium text-blue-800 mb-3">Skin Tone Finder Settings</h5>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        <div>
                          <Label htmlFor={`maxFoundationProducts-${group.key}`} className="text-xs">Number of foundation products Integration for recommendation</Label>
                          <Input
                            id={`maxFoundationProducts-${group.key}`}
                            type="number"
                            value={limitSettings[`group-${group.key}`]?.maxFoundationProducts ?? ''}
                            onChange={(e) => updateLimitSetting(`group-${group.key}`, 'maxFoundationProducts', parseInt(e.target.value) || undefined)}
                            className="h-8 text-xs"
                            placeholder="Unlimited"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Personality Finder Specific Fields */}
                  {group.key === 'personality_finder' && (
                    <div className="border-t border-blue-300 pt-4 mb-4">
                      <h5 className="text-sm font-medium text-blue-800 mb-3">Personality Finder Settings</h5>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        <div>
                          <Label htmlFor={`maxAnalysis-${group.key}`} className="text-xs">Max Analysis</Label>
                          <Input
                            id={`maxAnalysis-${group.key}`}
                            type="number"
                            value={limitSettings[`group-${group.key}`]?.maxAnalysis ?? ''}
                            onChange={(e) => updateLimitSetting(`group-${group.key}`, 'maxAnalysis', parseInt(e.target.value) || undefined)}
                            className="h-8 text-xs"
                            placeholder="Unlimited"
                          />
                        </div>
                        <div>
                          <Label htmlFor={`maxFaceAnalysis-${group.key}`} className="text-xs">Number of Face Analysis</Label>
                          <Input
                            id={`maxFaceAnalysis-${group.key}`}
                            type="number"
                            value={limitSettings[`group-${group.key}`]?.maxFaceAnalysis ?? ''}
                            onChange={(e) => updateLimitSetting(`group-${group.key}`, 'maxFaceAnalysis', parseInt(e.target.value) || undefined)}
                            className="h-8 text-xs"
                            placeholder="Unlimited"
                          />
                        </div>
                        <div>
                          <Label htmlFor={`maxProductIntegrations-${group.key}`} className="text-xs">Number of Products Integration for recommendation</Label>
                          <Input
                            id={`maxProductIntegrations-${group.key}`}
                            type="number"
                            value={limitSettings[`group-${group.key}`]?.maxProductIntegrations ?? ''}
                            onChange={(e) => updateLimitSetting(`group-${group.key}`, 'maxProductIntegrations', parseInt(e.target.value) || undefined)}
                            className="h-8 text-xs"
                            placeholder="Unlimited"
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-3">
                        <div className="flex items-center gap-2">
                          <Switch
                            id={`reportGenerationEnabled-${group.key}`}
                            checked={limitSettings[`group-${group.key}`]?.reportGenerationEnabled ?? false}
                            onCheckedChange={(checked) => updateLimitSetting(`group-${group.key}`, 'reportGenerationEnabled', checked)}
                          />
                          <Label htmlFor={`reportGenerationEnabled-${group.key}`} className="text-xs">Generate Report</Label>
                        </div>
                        <div className="flex items-center gap-2">
                          <Switch
                            id={`faceReportStorageEnabled-${group.key}`}
                            checked={limitSettings[`group-${group.key}`]?.faceReportStorageEnabled ?? false}
                            onCheckedChange={(checked) => updateLimitSetting(`group-${group.key}`, 'faceReportStorageEnabled', checked)}
                          />
                          <Label htmlFor={`faceReportStorageEnabled-${group.key}`} className="text-xs">Face Report Storage</Label>
                        </div>
                        <div className="flex items-center gap-2">
                          <Switch
                            id={`makeupRecommendationEnabled-${group.key}`}
                            checked={limitSettings[`group-${group.key}`]?.makeupRecommendationEnabled ?? false}
                            onCheckedChange={(checked) => updateLimitSetting(`group-${group.key}`, 'makeupRecommendationEnabled', checked)}
                          />
                          <Label htmlFor={`makeupRecommendationEnabled-${group.key}`} className="text-xs">Makeup Products Recommendation</Label>
                        </div>
                        <div className="flex items-center gap-2">
                          <Switch
                            id={`accessoriesRecommendationEnabled-${group.key}`}
                            checked={limitSettings[`group-${group.key}`]?.accessoriesRecommendationEnabled ?? false}
                            onCheckedChange={(checked) => updateLimitSetting(`group-${group.key}`, 'accessoriesRecommendationEnabled', checked)}
                          />
                          <Label htmlFor={`accessoriesRecommendationEnabled-${group.key}`} className="text-xs">Accessories Products Recommendations</Label>
                        </div>
                        <div className="flex items-center gap-2">
                          <Switch
                            id={`perfumeRecommendationEnabled-${group.key}`}
                            checked={limitSettings[`group-${group.key}`]?.perfumeRecommendationEnabled ?? false}
                            onCheckedChange={(checked) => updateLimitSetting(`group-${group.key}`, 'perfumeRecommendationEnabled', checked)}
                          />
                          <Label htmlFor={`perfumeRecommendationEnabled-${group.key}`} className="text-xs">Perfumes Recommendations</Label>
                        </div>
                        <div className="flex items-center gap-2">
                          <Switch
                            id={`completeLooksRecommendationEnabled-${group.key}`}
                            checked={limitSettings[`group-${group.key}`]?.completeLooksRecommendationEnabled ?? false}
                            onCheckedChange={(checked) => updateLimitSetting(`group-${group.key}`, 'completeLooksRecommendationEnabled', checked)}
                          />
                          <Label htmlFor={`completeLooksRecommendationEnabled-${group.key}`} className="text-xs">Complete Looks Recommendations</Label>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Skin Simulation Specific Fields */}
                  {group.key === 'skin_simulation' && (
                    <div className="border-t border-blue-300 pt-4 mb-4">
                      <h5 className="text-sm font-medium text-blue-800 mb-3">Skin Simulation Settings</h5>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        <div>
                          <Label htmlFor={`maxSimulatedFacialZones-${group.key}`} className="text-xs">Number of Simulated Facial Zones</Label>
                          <Input
                            id={`maxSimulatedFacialZones-${group.key}`}
                            type="number"
                            value={limitSettings[`group-${group.key}`]?.maxSimulatedFacialZones ?? ''}
                            onChange={(e) => updateLimitSetting(`group-${group.key}`, 'maxSimulatedFacialZones', parseInt(e.target.value) || undefined)}
                            className="h-8 text-xs"
                            placeholder="Unlimited"
                          />
                        </div>
                        <div>
                          <Label htmlFor={`maxFacialSimulations-${group.key}`} className="text-xs">Number of Facial Simulations</Label>
                          <Input
                            id={`maxFacialSimulations-${group.key}`}
                            type="number"
                            value={limitSettings[`group-${group.key}`]?.maxFacialSimulations ?? ''}
                            onChange={(e) => updateLimitSetting(`group-${group.key}`, 'maxFacialSimulations', parseInt(e.target.value) || undefined)}
                            className="h-8 text-xs"
                            placeholder="Unlimited"
                          />
                        </div>
                        <div>
                          <Label htmlFor={`maxProductIntegrations-${group.key}`} className="text-xs">Number of Products Integration for recommendation</Label>
                          <Input
                            id={`maxProductIntegrations-${group.key}`}
                            type="number"
                            value={limitSettings[`group-${group.key}`]?.maxProductIntegrations ?? ''}
                            onChange={(e) => updateLimitSetting(`group-${group.key}`, 'maxProductIntegrations', parseInt(e.target.value) || undefined)}
                            className="h-8 text-xs"
                            placeholder="Unlimited"
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-3">
                        <div className="flex items-center gap-2">
                          <Switch
                            id={`skincareRecommendationEnabled-${group.key}`}
                            checked={limitSettings[`group-${group.key}`]?.skincareRecommendationEnabled ?? false}
                            onCheckedChange={(checked) => updateLimitSetting(`group-${group.key}`, 'skincareRecommendationEnabled', checked)}
                          />
                          <Label htmlFor={`skincareRecommendationEnabled-${group.key}`} className="text-xs">Skincare Product Recommendation</Label>
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="flex items-center gap-4 mt-3">
                    <div className="flex items-center gap-2">
                      <Switch
                        id={`isUnlimited-${group.key}`}
                            checked={limitSettings[`group-${group.key}`]?.isUnlimited ?? false}
                        onCheckedChange={(checked) => updateLimitSetting(`group-${group.key}`, 'isUnlimited', checked)}
                      />
                      <Label htmlFor={`isUnlimited-${group.key}`} className="text-xs">Unlimited</Label>
                    </div>
                    <div className="flex items-center gap-2">
                      <Switch
                        id={`isAddon-${group.key}`}
                            checked={limitSettings[`group-${group.key}`]?.isAddon ?? false}
                        onCheckedChange={(checked) => updateLimitSetting(`group-${group.key}`, 'isAddon', checked)}
                      />
                      <Label htmlFor={`isAddon-${group.key}`} className="text-xs">Add-on</Label>
                    </div>
                  </div>
                  {limitSettings[`group-${group.key}`]?.isAddon && (
                    <div className="mt-3">
                      <Label htmlFor={`addonPrice-${group.key}`} className="text-xs">Add-on Price</Label>
                      <Input
                        id={`addonPrice-${group.key}`}
                        type="number"
                        value={limitSettings[`group-${group.key}`]?.addonPrice ?? ''}
                        onChange={(e) => updateLimitSetting(`group-${group.key}`, 'addonPrice', parseInt(e.target.value) || undefined)}
                        className="h-8 text-xs mt-1"
                        placeholder="Add-on price"
                      />
                    </div>
                  )}
                </div>
              </CardContent>
            )}

            {/* Categories */}
            {expandedItems[`group-${group.id}`] && group.categories && (
              <CardContent className="pt-0">
                <div className="space-y-3 ml-6">
                  <h4 className="text-md font-medium text-gray-700">Categories</h4>
                  {group.categories.map((category) => (
                    <div key={category.id} className="border border-gray-200 rounded-lg p-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <Checkbox
                            checked={isSelected("categories", category.key)}
                            onCheckedChange={() => toggleSelection("categories", category.key)}
                            className="border-gray-300"
                          />
                          <div>
                            <div className="text-gray-800 font-medium">{category.name}</div>
                            <div className="text-gray-600 text-sm">
                              {category.features?.length || 0} features
                            </div>
                          </div>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => toggleExpanded(`category-${category.id}`)}
                          className="text-gray-600 hover:text-gray-800"
                        >
                          {expandedItems[`category-${category.id}`] ? (
                            <ChevronDown className="h-4 w-4" />
                          ) : (
                            <ChevronRight className="h-4 w-4" />
                          )}
                        </Button>
                      </div>

                      {/* Features */}
                      {expandedItems[`category-${category.id}`] && category.features && (
                        <div className="space-y-2 ml-6 mt-3">
                          <h5 className="text-sm font-medium text-gray-600">Features</h5>
                          {category.features.map((feature) => (
                            <div key={feature.id} className="border border-gray-200 rounded p-2">
                              <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                  <Checkbox
                                    checked={isSelected("features", feature.key)}
                                    onCheckedChange={() => toggleSelection("features", feature.key)}
                                    className="border-gray-300"
                                  />
                                  <div>
                                    <div className="text-gray-800 text-sm font-medium">{feature.name}</div>
                                    <div className="text-gray-600 text-xs">
                                      {feature.subFeatures?.length || 0} sub features
                                    </div>
                                  </div>
                                </div>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => toggleExpanded(`feature-${feature.id}`)}
                                  className="text-gray-600 hover:text-gray-800"
                                >
                                  {expandedItems[`feature-${feature.id}`] ? (
                                    <ChevronDown className="h-3 w-3" />
                                  ) : (
                                    <ChevronRight className="h-3 w-3" />
                                  )}
                                </Button>
                              </div>

                              {/* Sub Features */}
                              {expandedItems[`feature-${feature.id}`] && feature.subFeatures && (
                                <div className="space-y-1 ml-6 mt-2">
                                  <h6 className="text-xs font-medium text-gray-500">Sub Features</h6>
                                  {feature.subFeatures.map((subFeature) => (
                                    <div key={subFeature.id} className="border border-gray-200 rounded p-2">
                                      <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-2">
                                          <Checkbox
                                            checked={isSelected("subFeatures", subFeature.key)}
                                            onCheckedChange={() => toggleSelection("subFeatures", subFeature.key)}
                                            className="border-gray-300"
                                          />
                                          <div>
                                            <div className="text-gray-800 text-xs font-medium">{subFeature.name}</div>
                                            <div className="text-gray-600 text-xs">
                                              {subFeature.options?.length || 0} options
                                            </div>
                                          </div>
                                        </div>
                                        <Button
                                          variant="ghost"
                                          size="sm"
                                          onClick={() => toggleExpanded(`subfeature-${subFeature.id}`)}
                                          className="text-gray-600 hover:text-gray-800"
                                        >
                                          {expandedItems[`subfeature-${subFeature.id}`] ? (
                                            <ChevronDown className="h-3 w-3" />
                                          ) : (
                                            <ChevronRight className="h-3 w-3" />
                                          )}
                                        </Button>
                                      </div>

                                      {/* Options */}
                                      {expandedItems[`subfeature-${subFeature.id}`] && subFeature.options && (
                                        <div className="space-y-1 ml-6 mt-2">
                                          <h6 className="text-xs font-medium text-gray-500">Options</h6>
                                          {subFeature.options.map((option) => (
                                            <div key={option.id} className="border border-gray-200 rounded p-2">
                                              <div className="flex items-center justify-between">
                                                <div className="flex items-center gap-2">
                                                  <Checkbox
                                                    checked={isSelected("options", option.key)}
                                                    onCheckedChange={() => toggleSelection("options", option.key)}
                                                    className="border-gray-300"
                                                  />
                                                  <div>
                                                    <div className="text-gray-800 text-xs font-medium">{option.name}</div>
                                                    <div className="text-gray-600 text-xs">
                                                      {option.variants?.length || 0} variants
                                                    </div>
                                                  </div>
                                                </div>
                                                <Button
                                                  variant="ghost"
                                                  size="sm"
                                                  onClick={() => toggleExpanded(`option-${option.id}`)}
                                                  className="text-gray-600 hover:text-gray-800"
                                                >
                                                  {expandedItems[`option-${option.id}`] ? (
                                                    <ChevronDown className="h-3 w-3" />
                                                  ) : (
                                                    <ChevronRight className="h-3 w-3" />
                                                  )}
                                                </Button>
                                              </div>

                                              {/* Variants */}
                                              {expandedItems[`option-${option.id}`] && option.variants && (
                                                <div className="space-y-1 ml-6 mt-2">
                                                  <h6 className="text-xs font-medium text-gray-500">Variants</h6>
                                                  {option.variants.map((variant) => (
                                                    <div key={variant.id} className="border border-gray-200 rounded p-2">
                                                      <div className="flex items-center gap-2">
                                                        <Checkbox
                                                          checked={isSelected("variants", variant.key)}
                                                          onCheckedChange={() => toggleSelection("variants", variant.key)}
                                                          className="border-gray-300"
                                                        />
                                                        <div className="text-gray-800 text-xs font-medium">{variant.name}</div>
                                                      </div>
                                                    </div>
                                                  ))}
                                                </div>
                                              )}
                                            </div>
                                          ))}
                                        </div>
                                      )}
                                    </div>
                                  ))}
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            )}
          </Card>
        ))}
      </div>
    </div>
  );
}