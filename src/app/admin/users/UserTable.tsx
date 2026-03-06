'use client'
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import DeleteUserModal from "./DeleteUserModal";
import PermissionModal from "./PermissionModal";
import { api } from "@/trpc/react";
import { User, Shield, Mail, Edit, Trash2, Calendar, Settings } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function UserTable({ onEdit }: { onEdit: (user: any) => void }) {
  const [search, setSearch] = useState("");
  const [role, setRole] = useState("");
  const [page, setPage] = useState(1);
  const [openDelete, setOpenDelete] = useState(false);
  const [deleteUser, setDeleteUser] = useState<any>(null);
  const [openPermission, setOpenPermission] = useState(false);
  const [selectedUser, setSelectedUser] = useState<any>(null);
  const pageSize = 8;

  // Ambil data user dari tRPC
  const { data, isLoading, error } = api.users.getUsers.useQuery({
    page,
    limit: pageSize,
    search: search || undefined,
    role: role || undefined,
  });
  const users = data?.users ?? [];
  const totalPages = data?.pagination?.totalPages ?? 1;

  return (
    <div>
      <div className="flex flex-col md:flex-row md:items-center gap-2 mb-4">
        <Input placeholder="Search name or email" value={search} onChange={e => setSearch(e.target.value)} className="max-w-xs" />
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-600">Role</span>
          <Select value={role || 'ALL'} onValueChange={val => setRole(val === 'ALL' ? '' : val)}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="All Roles" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="ALL">All Roles</SelectItem>
              <SelectItem value="ADMIN">Admin</SelectItem>
              <SelectItem value="BRAND_MANAGER">Brand Manager</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      <CardContent className="p-0">
        {isLoading ? (
          <div className="space-y-4">
            {[...Array(pageSize)].map((_, i) => (
              <Card key={i} className="border border-gray-200 shadow-sm">
                <CardContent className="flex flex-row items-center gap-4 py-4">
                  <Skeleton className="w-12 h-12 rounded-lg" />
                  <div className="flex-1">
                    <Skeleton className="h-4 w-32 mb-2" />
                    <Skeleton className="h-3 w-24 mb-1" />
                    <Skeleton className="h-3 w-40" />
                  </div>
                  <div className="flex gap-2">
                    <Skeleton className="h-8 w-8 rounded" />
                    <Skeleton className="h-8 w-8 rounded" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : error ? (
          <div className="text-center py-8 text-red-500">Failed to load users</div>
        ) : (
          <div className="space-y-4">
            {users.map(user => (
              <Card key={user.id} className="flex flex-row items-center gap-4 border border-gray-200 shadow-sm hover:shadow-md transition px-4 py-4">
                <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center">
                  <User className="h-6 w-6 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-gray-800 truncate">{user.name}</h3>
                  <div className="flex items-center gap-2 mt-1">
                    <Shield className="h-4 w-4 text-gray-400" />
                    <span className="text-xs font-medium text-gray-600">{user.role}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600 mt-1">
                    <Mail className="h-4 w-4 text-gray-400" />
                    <span className="font-mono text-xs truncate">{user.email}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-gray-400 mt-1">
                    <Calendar className="h-4 w-4" />
                    <span>Created {new Date(user.createdAt).toLocaleDateString()}</span>
                  </div>
                </div>
                <div className="flex gap-1 ml-4">
                  <Button 
                    size="icon" 
                    variant="outline" 
                    className="p-2" 
                    title="Atur Permission" 
                    onClick={() => { setSelectedUser(user); setOpenPermission(true); }}
                  >
                    <Settings className="h-4 w-4" />
                  </Button>
                  <Button size="icon" variant="outline" className="p-2" title="Edit" onClick={() => onEdit(user)}>
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button size="icon" variant="destructive" className="p-2 bg-red-600 hover:bg-red-700 text-white" title="Delete" onClick={() => { setDeleteUser(user); setOpenDelete(true); }}>
                    <Trash2 className="h-4 w-4 text-white" />
                  </Button>
                </div>
              </Card>
            ))}
            {users.length === 0 && (
              <div className="text-center py-8 text-gray-400">No users found.</div>
            )}
          </div>
        )}
        {/* Paginasi */}
        <div className="flex justify-between items-center mt-6">
          <Button size="sm" disabled={page === 1} onClick={() => setPage(p => p - 1)}>Prev</Button>
          <span>Page {page} of {totalPages || 1}</span>
          <Button size="sm" disabled={page === totalPages || totalPages === 0} onClick={() => setPage(p => p + 1)}
            className={
              page === totalPages || totalPages === 0 ? '' : 'bg-blue-600 hover:bg-blue-700 text-white'
            }
          >
            Next
          </Button>
        </div>
      </CardContent>
      <DeleteUserModal open={openDelete} onClose={() => setOpenDelete(false)} user={deleteUser} />
      <PermissionModal 
        open={openPermission} 
        onClose={() => setOpenPermission(false)} 
        selectedUser={selectedUser} 
      />
    </div>
  );
} 