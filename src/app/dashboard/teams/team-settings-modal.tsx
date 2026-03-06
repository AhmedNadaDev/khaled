import React, { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { api } from "@/trpc/react";
import { TeamMemberList } from "./team-member-list";
import { TeamMemberForm } from "./team-member-form";
import { toast } from "sonner";

interface TeamSettingsModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  teamId: string | null;
  onTeamUpdated?: () => void;
}

export function TeamSettingsModal({ open, onOpenChange, teamId, onTeamUpdated }: TeamSettingsModalProps) {
  const { data: team, isLoading, isError, refetch } = api.management_team.getTeamDetailForManagement.useQuery(
    { teamId: teamId ?? "" },
    { enabled: !!teamId && open }
  );
  const [editMode, setEditMode] = useState(false);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [showInvite, setShowInvite] = useState(false);
  const updateTeam = api.management_team.updateTeam.useMutation({
    onSuccess: () => {
      toast.success("Team updated successfully!", {
        description: "Team name and description updated successfully.",
      });
    },
    onError: (error) => {
      toast.error("Failed to update team", {
        description: error.message || "Something went wrong while updating the team.",
      });
    },
  });

  React.useEffect(() => {
    if (team) {
      setName(team.name || "");
      setDescription(team.description || "");
    }
  }, [team]);

  const handleSave = async () => {
    if (!team) return;
    if (!name.trim()) return;
    try {
      await updateTeam.mutateAsync({
        teamId: team.id,
        name: name.trim(),
        description: description.trim(),
      });
      setEditMode(false);
      refetch();
      if (onTeamUpdated) onTeamUpdated();
    } catch (error) {
      // Error handling is done in onError
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Team Settings</DialogTitle>
        </DialogHeader>
        {isLoading ? (
          <div>Loading team details...</div>
        ) : isError || !team ? (
          <div className="text-red-500">Failed to load team details.</div>
        ) : (
          <div className="space-y-6">
            {/* List anggota tim */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <div className="font-semibold text-base">Team Members</div>
                <Button size="sm" onClick={() => setShowInvite(true)}>
                  Invite Member
                </Button>
              </div>
              <TeamMemberList team={team} refetch={refetch} />
            </div>
            {/* Modal invite member */}
            <TeamMemberForm
              open={showInvite}
              onOpenChange={setShowInvite}
              teamId={team.id}
              onSuccess={() => { setShowInvite(false); refetch(); }}
            />
          </div>
        )}
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Close
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
} 