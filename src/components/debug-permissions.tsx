"use client";

import { useSidebarPermissions } from "@/hooks/use-sidebar-permissions";
import { useActiveTeam } from "@/hooks/use-active-team";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useSession } from "next-auth/react";

export function DebugPermissions() {
  const { activeTeam, teams } = useActiveTeam();
  const sidebarPermissions = useSidebarPermissions();
  const { data: session } = useSession();

  if (process.env.NODE_ENV === "production") {
    return null; // Don't show in production
  }

  // Hide debug panel as requested
  return null;
}
