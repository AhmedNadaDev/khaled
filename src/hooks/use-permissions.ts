import { api } from "@/trpc/react";
import { useSession } from "next-auth/react";

export function useTeamPermissions(teamId: string) {
  // console.log('🔍 useTeamPermissions - Input Team ID:', teamId);
  // console.log('🔍 useTeamPermissions - Team ID is valid:', !!teamId);
  
  const { data, isLoading, error } = api.management_team.getTeamDetail.useQuery({ teamId }, { enabled: !!teamId });
  const permissions = data?.permissions ?? [];
  const hasPermission = (key: string) => permissions.some((perm) => perm.key === key && perm.granted);
  
  // console.log('🔍 useTeamPermissions - Team ID:', teamId);
  // console.log('🔍 useTeamPermissions - API Response:', data);
  // console.log('🔍 useTeamPermissions - Permissions from API:', permissions);
  // console.log('🔍 useTeamPermissions - Permissions count:', permissions.length);
  // console.log('🔍 useTeamPermissions - Is Loading:', isLoading);
  // console.log('🔍 useTeamPermissions - Error:', error);
  
  return { permissions, hasPermission, isLoading, error };
}

// Helper untuk role global user (ADMIN, BRAND_MANAGER, dsb)
export function useGlobalRole() {
  const { data: session, status } = useSession();
  return {
    role: session?.user?.role ?? null,
    isLoading: status === "loading",
  };
}

// Helper untuk admin permissions
export function useAdminPermissions() {
  const { data: session } = useSession();
  const { data: adminPermissions, isLoading, error } = api.admin.getUserAdminPermissions.useQuery(
    { userId: session?.user?.id || "" },
    { enabled: !!session?.user?.id && session?.user?.role === "ADMIN" }
  );
  
  const hasPermission = (permissionType: string) => {
    return adminPermissions?.some((perm) => perm.permissionType === permissionType && perm.granted) || false;
  };
  
  return { adminPermissions, hasPermission, isLoading, error };
}

// Helper untuk multi-team: ambil permission user di banyak team sekaligus
export function useMultiTeamPermissions(teamIds: string[]) {
  // Panggil getTeamDetail untuk semua teamId (paralel)
  const queries = teamIds.map(teamId =>
    api.management_team.getTeamDetail.useQuery({ teamId }, { enabled: !!teamId })
  );
  // Mapping: teamId -> permissions
  const teamPermissions: Record<string, any[]> = {};
  teamIds.forEach((teamId, idx) => {
    teamPermissions[teamId] = queries[idx].data?.permissions ?? [];
  });
  // Helper: cek permission pada team tertentu
  const hasPermission = (teamId: string, key: string) => {
    return teamPermissions[teamId]?.some((perm) => perm.key === key && perm.granted);
  };
  const isLoading = queries.some(q => q.isLoading);
  const error = queries.find(q => q.error)?.error;
  return { teamPermissions, hasPermission, isLoading, error };
} 