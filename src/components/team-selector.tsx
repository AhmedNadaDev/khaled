"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import { ChevronDown, Users, Crown, Shield, Eye, User } from "lucide-react";
import { useActiveTeam } from "@/hooks/use-active-team";
import { Skeleton } from "@/components/ui/skeleton";

// Role icons mapping
const getRoleIcon = (role: string) => {
  switch (role?.toUpperCase()) {
    case "OWNER":
      return <Crown className="h-3 w-3 text-yellow-500" />;
    case "ADMIN":
      return <Shield className="h-3 w-3 text-blue-500" />;
    case "MEMBER":
      return <User className="h-3 w-3 text-green-500" />;
    case "VIEWER":
      return <Eye className="h-3 w-3 text-gray-500" />;
    default:
      return <Users className="h-3 w-3 text-gray-400" />;
  }
};

// Role color mapping
const getRoleColor = (role: string): "default" | "secondary" | "destructive" | "outline" => {
  switch (role?.toUpperCase()) {
    case "OWNER":
      return "default"; // Yellow-ish
    case "ADMIN":
      return "secondary"; // Blue-ish
    case "MEMBER":
      return "outline"; // Green-ish
    case "VIEWER":
      return "outline"; // Gray-ish
    default:
      return "outline";
  }
};

export function TeamSelector() {
  const { activeTeam, setActiveTeam, teams, isLoading } = useActiveTeam();
  const [isOpen, setIsOpen] = useState(false);

  if (isLoading) {
    return (
      <div className="flex items-center gap-2">
        <Skeleton className="h-8 w-8 rounded-full" />
        <div className="space-y-1">
          <Skeleton className="h-3 w-24" />
          <Skeleton className="h-2 w-16" />
        </div>
      </div>
    );
  }

  if (!teams || teams.length === 0) {
    return null;
  }

  return (
    <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          className="flex items-center gap-2 h-auto p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
        >
          <div className="flex items-center gap-2">
            {/* Team Avatar */}
            <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
              <span className="text-white font-semibold text-sm">
                {activeTeam?.name?.charAt(0)?.toUpperCase() || "T"}
              </span>
            </div>

            {/* Team Info */}
            <div className="flex flex-col items-start text-start">
              <span className="font-medium text-sm text-gray-900 dark:text-gray-100 truncate max-w-32">
                {activeTeam?.name || "Select Team"}
              </span>
              <span className="text-xs text-gray-500 dark:text-gray-400">
                {activeTeam?.membersCount || 0} members
              </span>
            </div>

            {/* Dropdown Icon */}
            <ChevronDown className="h-4 w-4 text-gray-500 dark:text-gray-400" />
          </div>
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent className="w-64" align="start">
        <DropdownMenuLabel className="font-normal">
          <div className="flex flex-col space-y-1">
            <p className="text-sm font-medium">Switch Team</p>
            <p className="text-xs text-gray-500">
              Select which team you want to work with
            </p>
          </div>
        </DropdownMenuLabel>

        <DropdownMenuSeparator />

        {teams.map((team) => (
          <DropdownMenuItem
            key={team.id}
            className="flex items-center gap-3 p-3 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800"
            onClick={() => {
              setActiveTeam(team);
              setIsOpen(false);
            }}
          >
            {/* Team Avatar */}
            <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
              <span className="text-white font-semibold text-sm">
                {team.name.charAt(0).toUpperCase()}
              </span>
            </div>

            {/* Team Details */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-medium text-sm truncate">
                  {team.name}
                </span>
                {activeTeam?.id === team.id && (
                  <Badge variant="default" className="text-xs px-1.5 py-0.5">
                    Active
                  </Badge>
                )}
              </div>

              <div className="flex items-center gap-2 mt-1">
                <span className="text-xs text-gray-500">
                  {team.membersCount} member{team.membersCount !== 1 ? 's' : ''}
                </span>

                {/* User Role in this team */}
                {team.role && (
                  <div className="flex items-center gap-1">
                    {getRoleIcon(team.role)}
                    <Badge
                      variant={getRoleColor(team.role)}
                      className="text-xs px-1.5 py-0.5"
                    >
                      {team.role}
                    </Badge>
                  </div>
                )}
              </div>

              {/* Team Description */}
              {team.description && (
                <p className="text-xs text-gray-400 truncate mt-1">
                  {team.description}
                </p>
              )}
            </div>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
