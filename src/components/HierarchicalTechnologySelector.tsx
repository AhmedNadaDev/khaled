"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { ChevronDown, ChevronRight, Check, Plus, Minus } from "lucide-react";
import { api } from "@/trpc/react";

interface TechnologySelection {
  groups: string[];
  categories: string[];
  features: string[];
  subFeatures: string[];
  options: string[];
  variants: string[];
}

interface HierarchicalTechnologySelectorProps {
  selectedTechnologies: TechnologySelection;
  onSelectionChange: (selection: TechnologySelection) => void;
  onPriceChange: (price: number) => void;
}

export default function HierarchicalTechnologySelector({
  selectedTechnologies,
  onSelectionChange,
  onPriceChange,
}: HierarchicalTechnologySelectorProps) {
  const [expandedLevels, setExpandedLevels] = useState({
    groups: true,
    categories: false,
    features: false,
    subFeatures: false,
    options: false,
    variants: false,
  });

  // Get all feature groups with full hierarchy
  const { data: featureGroups, isLoading } = api.service.getService.useQuery();

  // Calculate total price based on selections
  useEffect(() => {
    if (!featureGroups) return;

    let totalPrice = 0;

    // Calculate price from groups
    selectedTechnologies.groups.forEach((groupKey) => {
      const group = featureGroups.find((g) => g.key === groupKey);
      if (group) totalPrice += group.price || 0;
    });

    // Calculate price from categories (if not already included in groups)
    selectedTechnologies.categories.forEach((categoryKey) => {
      const category = featureGroups
        .flatMap((g) => g.categories)
        .find((c) => c.key === categoryKey);
      if (category) totalPrice += (category.price || 0) * 0.5; // 50% of group price
    });

    // Calculate price from features (if not already included in categories)
    selectedTechnologies.features.forEach((featureKey) => {
      const feature = featureGroups
        .flatMap((g) => g.categories)
        .flatMap((c) => c.features)
        .find((f) => f.key === featureKey);
      if (feature) totalPrice += (feature.price || 0) * 0.3; // 30% of group price
    });

    // Calculate price from sub features (if not already included in features)
    selectedTechnologies.subFeatures.forEach((subFeatureKey) => {
      const subFeature = featureGroups
        .flatMap((g) => g.categories)
        .flatMap((c) => c.features)
        .flatMap((f) => f.subFeatures)
        .find((sf) => sf.key === subFeatureKey);
      if (subFeature) totalPrice += (subFeature.price || 0) * 0.2; // 20% of group price
    });

    // Calculate price from options (if not already included in sub features)
    selectedTechnologies.options.forEach((optionKey) => {
      const option = featureGroups
        .flatMap((g) => g.categories)
        .flatMap((c) => c.features)
        .flatMap((f) => f.subFeatures)
        .flatMap((sf) => sf.options)
        .find((o) => o.key === optionKey);
      if (option) totalPrice += (option.price || 0) * 0.1; // 10% of group price
    });

    // Calculate price from variants (if not already included in options)
    selectedTechnologies.variants.forEach((variantKey) => {
      const variant = featureGroups
        .flatMap((g) => g.categories)
        .flatMap((c) => c.features)
        .flatMap((f) => f.subFeatures)
        .flatMap((sf) => sf.options)
        .flatMap((o) => o.variants)
        .find((v) => v.key === variantKey);
      if (variant) totalPrice += (variant.price || 0) * 0.05; // 5% of group price
    });

    onPriceChange(totalPrice);
  }, [selectedTechnologies, featureGroups, onPriceChange]);

  const toggleSelection = (level: keyof TechnologySelection, key: string) => {
    const currentSelection = selectedTechnologies[level];
    const isSelected = currentSelection.includes(key);

    let newSelection: TechnologySelection = { ...selectedTechnologies };

    if (isSelected) {
      // Remove selection
      newSelection[level] = currentSelection.filter((k) => k !== key);
    } else {
      // Add selection
      newSelection[level] = [...currentSelection, key];
    }

    onSelectionChange(newSelection);
  };

  const toggleExpanded = (level: keyof typeof expandedLevels, id: string) => {
    setExpandedLevels((prev) => ({
      ...prev,
      [level]: !prev[level],
    }));
  };

  const isSelected = (level: keyof TechnologySelection, key: string) => {
    return selectedTechnologies[level].includes(key);
  };

  const getSelectionCount = (level: keyof TechnologySelection) => {
    return selectedTechnologies[level].length;
  };

  if (isLoading) {
    return (
      <div className="space-y-4">
        {[...Array(3)].map((_, i) => (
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
      <div className="bg-blue-50/20 backdrop-blur-sm border border-gray-500/50 rounded-2xl p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Selection Summary</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-400">{getSelectionCount("groups")}</div>
            <div className="text-sm text-white/80">Groups</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-400">{getSelectionCount("categories")}</div>
            <div className="text-sm text-white/80">Categories</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-yellow-400">{getSelectionCount("features")}</div>
            <div className="text-sm text-white/80">Features</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-orange-400">{getSelectionCount("subFeatures")}</div>
            <div className="text-sm text-white/80">Sub Features</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-400">{getSelectionCount("options")}</div>
            <div className="text-sm text-white/80">Options</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-pink-400">{getSelectionCount("variants")}</div>
            <div className="text-sm text-white/80">Variants</div>
          </div>
        </div>
      </div>

      {/* Feature Groups */}
      <div className="space-y-4">
        <h3 className="text-xl font-semibold text-white">Feature Groups</h3>
        {featureGroups?.map((group) => (
          <Card key={group.id} className="bg-transparent backdrop-blur-xl border border-gray-500/50">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Checkbox
                    checked={isSelected("groups", group.key)}
                    onCheckedChange={() => toggleSelection("groups", group.key)}
                    className="border-white/30"
                  />
                  <div>
                    <CardTitle className="text-white text-lg">{group.name}</CardTitle>
                    <p className="text-white/60 text-sm">${(group.price || 0) / 1000}k</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="border-white/30 text-white/80">
                    {group.categories?.length || 0} categories
                  </Badge>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => toggleExpanded("categories", group.id)}
                    className="text-white/60 hover:text-white"
                  >
                    {expandedLevels.categories ? (
                      <ChevronDown className="h-4 w-4" />
                    ) : (
                      <ChevronRight className="h-4 w-4" />
                    )}
                  </Button>
                </div>
              </div>
            </CardHeader>

            {/* Categories */}
            {expandedLevels.categories && group.categories && (
              <CardContent className="pt-0">
                <div className="space-y-3 ml-6">
                  <h4 className="text-md font-medium text-white/90">Categories</h4>
                  {group.categories.map((category) => (
                    <div key={category.id} className="border border-gray-500/30 rounded-lg p-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <Checkbox
                            checked={isSelected("categories", category.key)}
                            onCheckedChange={() => toggleSelection("categories", category.key)}
                            className="border-white/30"
                          />
                          <div>
                            <div className="text-white font-medium">{category.name}</div>
                            <div className="text-white/60 text-sm">
                              {category.features?.length || 0} features
                            </div>
                          </div>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => toggleExpanded("features", category.id)}
                          className="text-white/60 hover:text-white"
                        >
                          {expandedLevels.features ? (
                            <ChevronDown className="h-4 w-4" />
                          ) : (
                            <ChevronRight className="h-4 w-4" />
                          )}
                        </Button>
                      </div>

                      {/* Features */}
                      {expandedLevels.features && category.features && (
                        <div className="space-y-2 ml-6 mt-3">
                          <h5 className="text-sm font-medium text-white/80">Features</h5>
                          {category.features.map((feature) => (
                            <div key={feature.id} className="border border-gray-500/20 rounded p-2">
                              <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                  <Checkbox
                                    checked={isSelected("features", feature.key)}
                                    onCheckedChange={() => toggleSelection("features", feature.key)}
                                    className="border-white/30"
                                  />
                                  <div>
                                    <div className="text-white text-sm font-medium">{feature.name}</div>
                                    <div className="text-white/60 text-xs">
                                      {feature.subFeatures?.length || 0} sub features
                                    </div>
                                  </div>
                                </div>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => toggleExpanded("subFeatures", feature.id)}
                                  className="text-white/60 hover:text-white"
                                >
                                  {expandedLevels.subFeatures ? (
                                    <ChevronDown className="h-3 w-3" />
                                  ) : (
                                    <ChevronRight className="h-3 w-3" />
                                  )}
                                </Button>
                              </div>

                              {/* Sub Features */}
                              {expandedLevels.subFeatures && feature.subFeatures && (
                                <div className="space-y-1 ml-6 mt-2">
                                  <h6 className="text-xs font-medium text-white/70">Sub Features</h6>
                                  {feature.subFeatures.map((subFeature) => (
                                    <div key={subFeature.id} className="border border-gray-500/10 rounded p-2">
                                      <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-2">
                                          <Checkbox
                                            checked={isSelected("subFeatures", subFeature.key)}
                                            onCheckedChange={() => toggleSelection("subFeatures", subFeature.key)}
                                            className="border-white/30"
                                          />
                                          <div>
                                            <div className="text-white text-xs font-medium">{subFeature.name}</div>
                                            <div className="text-white/60 text-xs">
                                              {subFeature.options?.length || 0} options
                                            </div>
                                          </div>
                                        </div>
                                        <Button
                                          variant="ghost"
                                          size="sm"
                                          onClick={() => toggleExpanded("options", subFeature.id)}
                                          className="text-white/60 hover:text-white"
                                        >
                                          {expandedLevels.options ? (
                                            <ChevronDown className="h-3 w-3" />
                                          ) : (
                                            <ChevronRight className="h-3 w-3" />
                                          )}
                                        </Button>
                                      </div>

                                      {/* Options */}
                                      {expandedLevels.options && subFeature.options && (
                                        <div className="space-y-1 ml-6 mt-2">
                                          <h6 className="text-xs font-medium text-white/70">Options</h6>
                                          {subFeature.options.map((option) => (
                                            <div key={option.id} className="border border-gray-500/10 rounded p-2">
                                              <div className="flex items-center justify-between">
                                                <div className="flex items-center gap-2">
                                                  <Checkbox
                                                    checked={isSelected("options", option.key)}
                                                    onCheckedChange={() => toggleSelection("options", option.key)}
                                                    className="border-white/30"
                                                  />
                                                  <div>
                                                    <div className="text-white text-xs font-medium">{option.name}</div>
                                                    <div className="text-white/60 text-xs">
                                                      {option.variants?.length || 0} variants
                                                    </div>
                                                  </div>
                                                </div>
                                                <Button
                                                  variant="ghost"
                                                  size="sm"
                                                  onClick={() => toggleExpanded("variants", option.id)}
                                                  className="text-white/60 hover:text-white"
                                                >
                                                  {expandedLevels.variants ? (
                                                    <ChevronDown className="h-3 w-3" />
                                                  ) : (
                                                    <ChevronRight className="h-3 w-3" />
                                                  )}
                                                </Button>
                                              </div>

                                              {/* Variants */}
                                              {expandedLevels.variants && option.variants && (
                                                <div className="space-y-1 ml-6 mt-2">
                                                  <h6 className="text-xs font-medium text-white/70">Variants</h6>
                                                  {option.variants.map((variant) => (
                                                    <div key={variant.id} className="border border-gray-500/10 rounded p-2">
                                                      <div className="flex items-center gap-2">
                                                        <Checkbox
                                                          checked={isSelected("variants", variant.key)}
                                                          onCheckedChange={() => toggleSelection("variants", variant.key)}
                                                          className="border-white/30"
                                                        />
                                                        <div className="text-white text-xs font-medium">{variant.name}</div>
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
