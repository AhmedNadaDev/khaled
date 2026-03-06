"use client";

import { createContext, useContext, useState, useEffect, type ReactNode } from "react";
import { api } from "@/trpc/react";

interface Team {
  id: string;
  name: string;
  description?: string;
  membersCount: number;
  role?: string; // Role user di tim ini
}

interface ActiveTeamContextType {
  activeTeam: Team | null;
  setActiveTeam: (team: Team | null) => void;
  teams: Team[];
  isLoading: boolean;
  refetchTeams: () => void;
  onTeamChange?: (team: Team | null) => void;
}

const ActiveTeamContext = createContext<ActiveTeamContextType | undefined>(undefined);

export function ActiveTeamProvider({ children }: { children: ReactNode }) {
  const [activeTeam, setActiveTeamState] = useState<Team | null>(null);
  const [onTeamChangeCallback, setOnTeamChangeCallback] = useState<((team: Team | null) => void) | undefined>();
  
  // Get teams dari API
  const { data: teams = [], isLoading, refetch: refetchTeams } = api.management_team.getTeams.useQuery();

  // Load active team dari localStorage saat pertama kali mount
  useEffect(() => {
    const savedTeamId = localStorage.getItem("activeTeamId");
    if (savedTeamId && teams.length > 0) {
      const team = teams.find(t => t.id === savedTeamId);
      if (team) {
        setActiveTeamState(team);
      } else {
        // Jika tim yang disimpan tidak ditemukan, pilih tim pertama
        setActiveTeamState(teams[0]);
        localStorage.setItem("activeTeamId", teams[0].id);
      }
    } else if (teams.length > 0 && !activeTeam) {
      // Jika belum ada tim aktif dan ada tim, pilih yang pertama
      setActiveTeamState(teams[0]);
      localStorage.setItem("activeTeamId", teams[0].id);
    }
  }, [teams, activeTeam]);

  const setActiveTeam = (team: Team | null) => {
    setActiveTeamState(team);
    if (team) {
      localStorage.setItem("activeTeamId", team.id);
    } else {
      localStorage.removeItem("activeTeamId");
    }
    // Call callback if provided
    if (onTeamChangeCallback) {
      onTeamChangeCallback(team);
    }
  };

  return (
    <ActiveTeamContext.Provider value={{
      activeTeam,
      setActiveTeam,
      teams,
      isLoading,
      refetchTeams,
      onTeamChange: setOnTeamChangeCallback
    }}>
      {children}
    </ActiveTeamContext.Provider>
  );
}

export function useActiveTeam() {
  const context = useContext(ActiveTeamContext);
  if (context === undefined) {
    throw new Error("useActiveTeam must be used within an ActiveTeamProvider");
  }
  return context;
}
