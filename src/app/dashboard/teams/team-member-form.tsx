import React, { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { api } from "@/trpc/react";
import { toast } from "sonner";

interface TeamMemberFormProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  teamId: string;
  onSuccess: () => void;
}

export function TeamMemberForm({ open, onOpenChange, teamId, onSuccess }: TeamMemberFormProps) {
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("ADMIN");
  const [error, setError] = useState("");
  const addMember = api.management_team.addMember.useMutation({
    onSuccess: () => {
      setEmail("");
      setRole("MEMBER");
      setError("");
      onSuccess();
      toast.success("Member invited successfully!", {
        description: "The invitation has been sent to the member's email.",
      });
    },
    onError: (error) => {
      setError(error.message || "Failed to invite member");
      toast.error("Failed to invite member", {
        description: error.message || "Something went wrong while inviting the member.",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!email.trim()) {
      setError("Email is required");
      return;
    }
    addMember.mutate({ teamId, email: email.trim(), role });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Invite Member</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Input
              type="email"
              placeholder="Email address"
              value={email}
              onChange={e => setEmail(e.target.value)}
              disabled={addMember.isLoading}
              required
            />
          </div>
          <div>
            <Select value={role} onValueChange={setRole} disabled={addMember.isLoading}>
              <SelectTrigger>
                <SelectValue placeholder="Choose role" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ADMIN">Admin team</SelectItem>
                <SelectItem value="MEMBER">Member team</SelectItem>
                <SelectItem value="VIEWER">Viewer team</SelectItem>
              </SelectContent>
            </Select>
          </div>
          {error && <div className="text-red-500 text-sm">{error}</div>}
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)} disabled={addMember.isLoading}>
              Cancel
            </Button>
            <Button type="submit" disabled={addMember.isLoading}>
              {addMember.isLoading ? "Inviting..." : "Invite"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
} 