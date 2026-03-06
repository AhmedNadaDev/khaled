'use client'
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import UserTable from "./UserTable";
import { useState, useEffect, useMemo } from "react";
import UserModal from "./UserModal";
import { api } from "@/trpc/react";
import { Skeleton } from "@/components/ui/skeleton";
import { AdminPermissionGuard } from "@/components/AdminPermissionGuard";

export default function UsersPage() {
  const [openModal, setOpenModal] = useState(false);
  const [editUser, setEditUser] = useState(null);

  // Ambil semua user untuk summary statistik
  const { data, isLoading } = api.users.getUsers.useQuery({ page: 1, limit: 100 });
  const users = data?.users ?? [];

  // Hitung statistik
  const stats = useMemo(() => {
    let admin = 0, brand = 0;
    users.forEach(u => {
      if (u.role === "ADMIN") admin++;
      if (u.role === "BRAND_MANAGER") brand++;
    });
    return {
      total: users.length,
      admin,
      brand,
    };
  }, [users]);

  return (
    <AdminPermissionGuard requiredPermission="">
      <div className="space-y-6 p-6">
        {/* Summary Statistik */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">User Management</h1>
            <p className="text-gray-600 mt-2">Manage platform users and access rights</p>
          </div>
          <Button onClick={() => { setEditUser(null); setOpenModal(true); }} className="bg-purple-600 hover:bg-purple-700">Add User</Button>
        </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {isLoading ? (
          <>
            <Skeleton className="h-24 w-full" />
            <Skeleton className="h-24 w-full" />
            <Skeleton className="h-24 w-full" />
          </>
        ) : (
          <>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-bold text-blue-600">{stats.total}</span>
                  <div>
                    <p className="text-sm text-gray-600">Total Users</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-bold text-green-600">{stats.admin}</span>
                  <div>
                    <p className="text-sm text-gray-600">Admin</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-bold text-purple-600">{stats.brand}</span>
                  <div>
                    <p className="text-sm text-gray-600">Brand Manager</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </>
        )}
      </div>
      {/* Table User */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>User List</CardTitle>
        </CardHeader>
        <CardContent>
          <UserTable onEdit={user => { setEditUser(user); setOpenModal(true); }} />
        </CardContent>
      </Card>
      <UserModal open={openModal} onClose={() => setOpenModal(false)} user={editUser} />
    </div>
    </AdminPermissionGuard>
  );
} 