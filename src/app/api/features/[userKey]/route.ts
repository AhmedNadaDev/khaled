// app/api/features/[userKey]/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/server/db';

interface FeatureTree {
//   id: string;
  name: string;
  key: string;
  type: 'group' | 'category' | 'feature' | 'subfeature';
  enabled: boolean;
//   adminEnabled: boolean;
//   brandEnabled?: boolean;
  usageCount: number;
  limit?: number;
  children?: FeatureTree[];
}

export async function GET(
  request: NextRequest,
  { params }: { params: { userKey: string } }
) {
  try {
    const param = await params;
    const userKey = param.userKey;
    const { searchParams } = new URL(request.url);

    // Query parameters
    const includeDisabled = searchParams.get('includeDisabled') === 'true';
    const filterByGroup = searchParams.get('group');
    const filterByCategory = searchParams.get('category');
    const format = searchParams.get('format') || 'tree'; // tree | flat

    // Find user by API key or user ID
    const subscription = await db.subscription.findFirst({
      where: {
        OR: [
          { user: { id: userKey } },
          { apiKey: { key: userKey } }
        ],
        status: 'ACTIVE'
      },
      include: {
        // user: { select: { id: true, name: true, email: true } },
        featureUsages: true,
        categoryUsages: true,
        userFeatureUsages: true,
        userSubFeatureUsages: true,
      }
    });

    if (!subscription) {
      return NextResponse.json(
        {
          success: false,
          error: 'User not found or subscription inactive',
          code: 'USER_NOT_FOUND'
        },
        { status: 404 }
      );
    }

    // Create lookup maps
    const featureUsagesMap = new Map(
      subscription.featureUsages.map(fu => [fu.featureGroupKey, fu])
    );
    const categoryUsagesMap = new Map(
      subscription.categoryUsages.map(cu => [cu.categoryKey, cu])
    );
    const userFeatureUsagesMap = new Map(
      subscription.userFeatureUsages.map(ufu => [ufu.featureKey, ufu])
    );
    const userSubFeatureUsagesMap = new Map(
      subscription.userSubFeatureUsages.map(usfu => [usfu.subFeatureKey, usfu])
    );

    // Build query filters
    const groupFilter: any = { isAvailable: true };
    if (filterByGroup) {
      groupFilter.key = filterByGroup;
    }

    const categoryFilter: any = { isAvailable: true };
    if (filterByCategory) {
      categoryFilter.key = filterByCategory;
    }

    // Get feature groups with full hierarchy
    const groups = await db.featureGroup.findMany({
      where: groupFilter,
      include: {
        categories: {
          where: categoryFilter,
          include: {
            features: {
              where: { isAvailable: true },
              include: {
                subFeatures: {
                  where: { isAvailable: true },
                },
              },
            },
          },
        },
        plans: {
          where: { planId: subscription.planId },
          select: {
            isEnabled: true,
            isUnlimited: true,
            requestLimit: true,
          },
        },
      },
    });

    // Build feature tree
    const featureTree: FeatureTree[] = groups.map(group => {
      const groupUsage = featureUsagesMap.get(group.key);
      const defaultGroupEnabled = group.plans[0]?.isEnabled ?? false;
      const groupEnabled = groupUsage?.isEnabled ?? defaultGroupEnabled;

      const groupNode: FeatureTree = {
        // id: group.id,
        name: group.name,
        key: group.key,
        type: 'group',
        enabled: groupEnabled,
        // adminEnabled: group.isAvailable,
        usageCount: groupUsage?.usageCount ?? 0,
        limit: group.plans[0]?.requestLimit || undefined,
        children: []
      };

      // Add categories
      groupNode.children = group.categories.map(category => {
        const categoryUsage = categoryUsagesMap.get(category.key);
        const categoryEnabled = (categoryUsage?.isEnabled ?? true) && groupEnabled;

        const categoryNode: FeatureTree = {
        //   id: category.id,
          name: category.name,
          key: category.key,
          type: 'category',
          enabled: categoryEnabled,
        //   adminEnabled: category.isAvailable,
          usageCount: categoryUsage?.usageCount ?? 0,
          children: []
        };

        // Add features
        categoryNode.children = category.features.map(feature => {
          const featureUsage = userFeatureUsagesMap.get(feature.key);
          const featureEnabled = (featureUsage?.isEnabled ?? true) &&
                                categoryEnabled &&
                                feature.isAvailableBrand;

          const featureNode: FeatureTree = {
            // id: feature.id,
            name: feature.name,
            key: feature.key,
            type: 'feature',
            enabled: featureEnabled,
            // adminEnabled: feature.isAvailable,
            // brandEnabled: feature.isAvailableBrand,
            usageCount: featureUsage?.usageCount ?? 0,
            children: []
          };

          // Add sub-features
          if (feature.subFeatures.length > 0) {
            featureNode.children = feature.subFeatures.map(subFeature => {
              const subFeatureUsage = userSubFeatureUsagesMap.get(subFeature.key);
              const subFeatureEnabled = (subFeatureUsage?.isEnabled ?? true) &&
                                       featureEnabled &&
                                       subFeature.isAvailableBrand;

              return {
                // id: subFeature.id,
                name: subFeature.name,
                key: subFeature.key,
                type: 'subfeature' as const,
                enabled: subFeatureEnabled,
                // adminEnabled: subFeature.isAvailable,
                // brandEnabled: subFeature.isAvailableBrand,
                usageCount: subFeatureUsage?.usageCount ?? 0
              };
            });

            // Filter disabled sub-features if needed
            if (!includeDisabled) {
              featureNode.children = featureNode.children.filter(sf => sf.enabled);
            }
          }

          return featureNode;
        });

        // Filter disabled features if needed
        if (!includeDisabled) {
          categoryNode.children = categoryNode.children.filter(f => f.enabled);
        }

        return categoryNode;
      });

      // Filter disabled categories if needed
      if (!includeDisabled) {
        groupNode.children = groupNode.children.filter(c => c.enabled);
      }

      return groupNode;
    });

    // Filter disabled groups if needed
    const filteredTree = includeDisabled ?
      featureTree :
      featureTree.filter(g => g.enabled);

    // Format response
    if (format === 'flat') {
      const flatFeatures = flattenTree(filteredTree);
      return NextResponse.json({
        success: true,
        data: {
        //   user: {
        //     id: subscription.user.id,
        //     name: subscription.user.name,
        //     email: subscription.user.email
        //   },
        //   subscription: {
        //     id: subscription.id,
        //     planId: subscription.planId,
        //     status: subscription.status,
        //     currentUsage: subscription.currentUsage,
        //     requestLimit: subscription.requestLimit
        //   },
          features: flatFeatures,
          meta: {
            totalFeatures: flatFeatures.length,
            enabledFeatures: flatFeatures.filter(f => f.enabled).length,
            format: 'flat'
          }
        }
      });
    }

    // Tree format (default)
    return NextResponse.json({
      success: true,
      data: {
        // user: {
        //   id: subscription.user.id,
        //   name: subscription.user.name,
        //   email: subscription.user.email
        // },
        // subscription: {
        //   id: subscription.id,
        //   planId: subscription.planId,
        //   status: subscription.status,
        //   currentUsage: subscription.currentUsage,
        //   requestLimit: subscription.requestLimit
        // },
        features: filteredTree,
        meta: {
          totalGroups: filteredTree.length,
          totalFeatures: countTotalFeatures(filteredTree),
          enabledFeatures: countEnabledFeatures(filteredTree),
          format: 'tree',
          filters: {
            includeDisabled,
            group: filterByGroup,
            category: filterByCategory
          }
        }
      }
    });

  } catch (error) {
    console.error('Error fetching user features:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Internal server error',
        code: 'INTERNAL_ERROR'
      },
      { status: 500 }
    );
  }
}

// Helper functions
function flattenTree(tree: FeatureTree[]): FeatureTree[] {
  const flat: FeatureTree[] = [];

  function traverse(nodes: FeatureTree[], parentPath = '') {
    nodes.forEach(node => {
      const currentPath = parentPath ? `${parentPath}.${node.key}` : node.key;
      flat.push({
        ...node,
        key: currentPath,
        children: undefined // Remove children in flat format
      });

      if (node.children && node.children.length > 0) {
        traverse(node.children, currentPath);
      }
    });
  }

  traverse(tree);
  return flat;
}

function countTotalFeatures(tree: FeatureTree[]): number {
  let count = 0;

  function traverse(nodes: FeatureTree[]) {
    nodes.forEach(node => {
      count++;
      if (node.children && node.children.length > 0) {
        traverse(node.children);
      }
    });
  }

  traverse(tree);
  return count;
}

function countEnabledFeatures(tree: FeatureTree[]): number {
  let count = 0;

  function traverse(nodes: FeatureTree[]) {
    nodes.forEach(node => {
      if (node.enabled) count++;
      if (node.children && node.children.length > 0) {
        traverse(node.children);
      }
    });
  }

  traverse(tree);
  return count;
}