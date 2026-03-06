import { api } from "@/trpc/react";
import { useSession } from "next-auth/react";
import { useActiveTeam } from "./use-active-team";
import { useTeamPermissions } from "./use-permissions";

// Hook untuk mengecek permission berdasarkan fitur sidebar
export function useSidebarPermissions() {
  const { data: session } = useSession();
  const { activeTeam } = useActiveTeam();
  
  // Get permissions from database for active team (Permission table only)
  const { permissions: dbPermissions, hasPermission } = useTeamPermissions(activeTeam?.id || "");

  // Get permissions for current active team
  const getPermissions = () => {
    // console.log('🔍 useSidebarPermissions - Session User ID:', session?.user?.id);
    // console.log('🔍 useSidebarPermissions - Active Team ID:', activeTeam?.id);
    // console.log('🔍 useSidebarPermissions - Active Team Name:', activeTeam?.name);
    // console.log('🔍 useSidebarPermissions - Active Team Role:', activeTeam?.role);
    
    if (!activeTeam) {
      // console.log('❌ No active team');
      return {};
    }
    
    // OWNER team gets all permissions automatically
    if (activeTeam.role === 'OWNER') {
      // console.log('🔍 User is OWNER - granting all permissions');
      return getRolePermissions('OWNER');
    }
    
    // For other roles, use Permission table
    const permissionMap: Record<string, boolean> = {};
    
    // Map Permission table permissions
    if (dbPermissions && dbPermissions.length > 0) {
      for (const perm of dbPermissions) {
        permissionMap[perm.key] = perm.granted;
      }
      // console.log('🔍 Permission table permissions:', permissionMap);
    } else {
      // If no database permissions, return empty object (no permissions)
      // console.log('🔍 No permissions found in Permission table - user has no permissions');
      return {};
    }
    
    return permissionMap;
  };

  const permissions = getPermissions();
  
  // Debug log
  // console.log('🔍 Debug Permissions:', {
  //   activeTeam: activeTeam?.name,
  //   activeTeamId: activeTeam?.id,
  //   role: activeTeam?.role,
  //   isOwner: activeTeam?.role === 'OWNER',
  //   permissions: permissions,
  //   permissionTableCount: dbPermissions?.length || 0,
  //   hasPermissionTable: dbPermissions && dbPermissions.length > 0,
  //   rawPermissionTable: dbPermissions,
  //   VIEW_DASHBOARD: permissions.VIEW_DASHBOARD,
  //   VIEW_SETTINGS: permissions.VIEW_SETTINGS,
  //   source: activeTeam?.role === 'OWNER' ? 'OWNER_ROLE' : 'PERMISSION_TABLE'
  // });

  // Permission checking functions
  const canViewDashboard = () => permissions.VIEW_DASHBOARD === true;
  const canViewAnalytics = () => permissions.VIEW_ANALYTICS === true;
  const canViewCustomerInsights = () => permissions.VIEW_CUSTOMER_INSIGHTS === true;
  const canViewProductPerformance = () => permissions.VIEW_PRODUCT_PERFORMANCE === true;
  const canViewReports = () => permissions.VIEW_REPORTS === true;
  const canExportReports = () => permissions.EXPORT_REPORTS === true;
  
  const canViewTechnologySubscriptions = () => permissions.VIEW_TECHNOLOGY_SUBSCRIPTIONS === true;
  const canManageTechnologySubscriptions = () => permissions.MANAGE_TECHNOLOGY_SUBSCRIPTIONS === true;
  
  const canViewSDKDownload = () => permissions.VIEW_SDK_DOWNLOAD === true;
  const canDownloadSDK = () => permissions.DOWNLOAD_SDK === true;
  
  const canViewPreviewDemo = () => permissions.VIEW_PREVIEW_DEMO === true;
  
  const canViewIntegrationWizard = () => permissions.VIEW_INTEGRATION_WIZARD === true;
  const canConfigureIntegration = () => permissions.CONFIGURE_INTEGRATION === true;
  
  const canViewBilling = () => permissions.VIEW_BILLING === true;
  const canManageBilling = () => permissions.MANAGE_BILLING === true;
  
  const canViewNotifications = () => permissions.VIEW_NOTIFICATIONS === true;
  const canManageNotifications = () => permissions.MANAGE_NOTIFICATIONS === true;
  
  const canViewSupport = () => permissions.VIEW_SUPPORT === true;
  const canCreateSupportTicket = () => permissions.CREATE_SUPPORT_TICKET === true;
  
  const canViewTeams = () => permissions.VIEW_TEAMS === true;
  const canManageTeams = () => permissions.MANAGE_TEAMS === true;
  
  const canViewActivityLog = () => permissions.VIEW_ACTIVITY_LOG === true;
  
  const canViewSettings = () => permissions.VIEW_SETTINGS === true;
  const canManageSettings = () => permissions.MANAGE_SETTINGS === true;

  return {
    activeTeam, // Include active team for debugging
    permissions,
    hasPermission, // Include hasPermission function for debugging
    dbPermissions, // Include raw Permission table permissions for debugging
    canViewDashboard,
    canViewAnalytics,
    canViewCustomerInsights,
    canViewProductPerformance,
    canViewReports,
    canExportReports,
    canViewTechnologySubscriptions,
    canManageTechnologySubscriptions,
    canViewSDKDownload,
    canDownloadSDK,
    canViewPreviewDemo,
    canViewIntegrationWizard,
    canConfigureIntegration,
    canViewBilling,
    canManageBilling,
    canViewNotifications,
    canManageNotifications,
    canViewSupport,
    canCreateSupportTicket,
    canViewTeams,
    canManageTeams,
    canViewActivityLog,
    canViewSettings,
    canManageSettings,
  };
}

// Helper function to get permissions based on role
function getRolePermissions(role: string) {
  console.log('🔍 Getting permissions for role:', role);
  
  const rolePermissions = {
    OWNER: {
      // Dashboard
      VIEW_DASHBOARD: true,
      VIEW_ANALYTICS: true,
      VIEW_CUSTOMER_INSIGHTS: true,
      VIEW_PRODUCT_PERFORMANCE: true,
      VIEW_REPORTS: true,
      EXPORT_REPORTS: true,
      // Technology
      VIEW_TECHNOLOGY_SUBSCRIPTIONS: true,
      MANAGE_TECHNOLOGY_SUBSCRIPTIONS: true,
      // SDK
      VIEW_SDK_DOWNLOAD: true,
      DOWNLOAD_SDK: true,
      // Demo
      VIEW_PREVIEW_DEMO: true,
      // Integration
      VIEW_INTEGRATION_WIZARD: true,
      CONFIGURE_INTEGRATION: true,
      // Billing
      VIEW_BILLING: true,
      MANAGE_BILLING: true,
      // Notifications
      VIEW_NOTIFICATIONS: true,
      MANAGE_NOTIFICATIONS: true,
      // Support
      VIEW_SUPPORT: true,
      CREATE_SUPPORT_TICKET: true,
      // Teams
      VIEW_TEAMS: true,
      MANAGE_TEAMS: true,
      // Activity
      VIEW_ACTIVITY_LOG: true,
      // Settings
      VIEW_SETTINGS: true,
      MANAGE_SETTINGS: true,
    },
    ADMIN: {
      // Dashboard
      VIEW_DASHBOARD: true,
      VIEW_ANALYTICS: true,
      VIEW_CUSTOMER_INSIGHTS: true,
      VIEW_PRODUCT_PERFORMANCE: true,
      VIEW_REPORTS: true,
      EXPORT_REPORTS: true,
      // Technology
      VIEW_TECHNOLOGY_SUBSCRIPTIONS: true,
      MANAGE_TECHNOLOGY_SUBSCRIPTIONS: true,
      // SDK
      VIEW_SDK_DOWNLOAD: true,
      DOWNLOAD_SDK: true,
      // Demo
      VIEW_PREVIEW_DEMO: true,
      // Integration
      VIEW_INTEGRATION_WIZARD: true,
      CONFIGURE_INTEGRATION: true,
      // Billing
      VIEW_BILLING: true,
      MANAGE_BILLING: true,
      // Notifications
      VIEW_NOTIFICATIONS: true,
      MANAGE_NOTIFICATIONS: true,
      // Support
      VIEW_SUPPORT: true,
      CREATE_SUPPORT_TICKET: true,
      // Teams
      VIEW_TEAMS: true,
      MANAGE_TEAMS: true,
      // Activity
      VIEW_ACTIVITY_LOG: true,
      // Settings
      VIEW_SETTINGS: true,
      MANAGE_SETTINGS: true,
    },
    MEMBER: {
      // Dashboard
      VIEW_DASHBOARD: true,
      VIEW_ANALYTICS: true,
      VIEW_CUSTOMER_INSIGHTS: true,
      VIEW_PRODUCT_PERFORMANCE: true,
      VIEW_REPORTS: true,
      EXPORT_REPORTS: true,
      // Technology
      VIEW_TECHNOLOGY_SUBSCRIPTIONS: true,
      MANAGE_TECHNOLOGY_SUBSCRIPTIONS: false,
      // SDK
      VIEW_SDK_DOWNLOAD: true,
      DOWNLOAD_SDK: true,
      // Demo
      VIEW_PREVIEW_DEMO: true,
      // Integration
      VIEW_INTEGRATION_WIZARD: true,
      CONFIGURE_INTEGRATION: true,
      // Billing
      VIEW_BILLING: false,
      MANAGE_BILLING: false,
      // Notifications
      VIEW_NOTIFICATIONS: true,
      MANAGE_NOTIFICATIONS: true,
      // Support
      VIEW_SUPPORT: true,
      CREATE_SUPPORT_TICKET: true,
      // Teams
      VIEW_TEAMS: true,
      MANAGE_TEAMS: false,
      // Activity
      VIEW_ACTIVITY_LOG: false,
      // Settings
      VIEW_SETTINGS: true,
      MANAGE_SETTINGS: false,
    },
    VIEWER: {
      // Dashboard
      VIEW_DASHBOARD: true,
      VIEW_ANALYTICS: true,
      VIEW_CUSTOMER_INSIGHTS: true,
      VIEW_PRODUCT_PERFORMANCE: true,
      VIEW_REPORTS: true,
      EXPORT_REPORTS: false,
      // Technology
      VIEW_TECHNOLOGY_SUBSCRIPTIONS: true,
      MANAGE_TECHNOLOGY_SUBSCRIPTIONS: false,
      // SDK
      VIEW_SDK_DOWNLOAD: true,
      DOWNLOAD_SDK: false,
      // Demo
      VIEW_PREVIEW_DEMO: true,
      // Integration
      VIEW_INTEGRATION_WIZARD: true,
      CONFIGURE_INTEGRATION: false,
      // Billing
      VIEW_BILLING: false,
      MANAGE_BILLING: false,
      // Notifications
      VIEW_NOTIFICATIONS: true,
      MANAGE_NOTIFICATIONS: false,
      // Support
      VIEW_SUPPORT: true,
      CREATE_SUPPORT_TICKET: true,
      // Teams
      VIEW_TEAMS: true,
      MANAGE_TEAMS: false,
      // Activity
      VIEW_ACTIVITY_LOG: false,
      // Settings
      VIEW_SETTINGS: true,
      MANAGE_SETTINGS: false,
    },
  };

  const result = rolePermissions[role as keyof typeof rolePermissions] || rolePermissions.VIEWER;
  console.log('🔍 Role permissions result:', result);
  return result;
}
