'use client'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";
import { api } from "@/trpc/react";

export default function UserModal({ open, onClose, user }: { open: boolean, onClose: () => void, user: any }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("BRAND_MANAGER");
  const [password, setPassword] = useState("");

  const createUser = api.users.createUser.useMutation();
  const updateUser = api.users.updateUser.useMutation();
  const utils = api.useUtils?.();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      setName(user.name);
      setEmail(user.email);
      setRole(user.role);
      setPassword("");
    } else {
      setName("");
      setEmail("");
      setRole("BRAND_MANAGER");
      setPassword("");
    }
  }, [user, open]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (user) {
        await updateUser.mutateAsync({ id: user.id, name, role });
      } else {
        await createUser.mutateAsync({ name, email, role, password });
      }
      if (utils?.users?.getUsers?.invalidate) await utils.users.getUsers.invalidate();
      onClose();
    } catch (err) {
      // TODO: tampilkan error toast jika perlu
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>{user ? "Edit User" : "Add User"}</DialogTitle>
        </DialogHeader>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <div>
            <label className="block mb-1">Name</label>
            <Input value={name} onChange={e => setName(e.target.value)} required />
          </div>
          <div>
            <label className="block mb-1">Email</label>
            <Input type="email" value={email} onChange={e => setEmail(e.target.value)} required disabled={!!user} />
          </div>
          <div>
            <label className="block mb-1">Role</label>
            <select className="border rounded px-2 py-1 w-full" value={role} onChange={e => setRole(e.target.value)}>
              <option value="ADMIN">Admin</option>
              <option value="BRAND_MANAGER">Brand Manager</option>
            </select>
          </div>
          {!user && (
            <div>
              <label className="block mb-1">Password</label>
              <Input type="password" value={password} onChange={e => setPassword(e.target.value)} required />
            </div>
          )}
          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
            <Button type="submit" disabled={loading}>{loading ? (user ? "Saving..." : "Adding...") : user ? "Save" : "Add"}</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
} 