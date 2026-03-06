'use client'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { BrandDetailsModal } from "@/components/BrandDetailsModal";
import { api } from "@/trpc/react";
import {
  Building2,
  Users,
  DollarSign,
  Settings,
  Search,
  Plus,
  Eye,  
  Edit,
  Trash2,
  Shield,
  Key,
  Globe,
} from "lucide-react";
import { useState, useEffect } from "react";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { useSession } from "next-auth/react";
import { useToast } from "@/components/ui/use-toast";

function BrandModal({ open, onOpenChange, onSubmit, initialData, loading }: any) {
  const { data: session } = useSession();
  const [name, setName] = useState(initialData?.name || "");
  const [description, setDescription] = useState(initialData?.description || "");
  const [website, setWebsite] = useState(initialData?.website || "");
  const [logo, setLogo] = useState(initialData?.logo || "");
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [logoPreview, setLogoPreview] = useState<string>("");
  const [uploading, setUploading] = useState(false);
  const [isActive, setIsActive] = useState(initialData?.isActive ?? true);
  
  // User fields untuk membuat user baru
  const [userName, setUserName] = useState("");
  const [userEmail, setUserEmail] = useState("");
  const [userPassword, setUserPassword] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    setName(initialData?.name || "");
    setDescription(initialData?.description || "");
    setWebsite(initialData?.website || "");
    setLogo(initialData?.logo || "");
    setLogoPreview(initialData?.logo || "");
    setIsActive(initialData?.isActive ?? true);
    
    // Reset user fields untuk create mode
    if (!initialData) {
      setUserName("");
      setUserEmail("");
      setUserPassword("");
    }
    setError("");
  }, [initialData]);

  const handleLogoChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setLogoFile(file);
    setLogoPreview(URL.createObjectURL(file));
    if (!session?.user?.id) return;
    setUploading(true);
    const formData = new FormData();
    formData.append("file", file);
    formData.append("userId", session?.user?.id || "");
    const res = await fetch("/api/upload-brand-logo", {
      method: "POST",
      body: formData,
    });
    const data = await res.json();
    setUploading(false);
    if (data.url) {
      setLogo(data.url);
    } else {
      setError(data.error || "Failed to upload logo");
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError("Brand name is required");
      return;
    }
    
    // Validasi untuk create mode (user fields required)
    if (!initialData) {
      if (!userName.trim()) {
        setError("User name is required");
        return;
      }
      if (!userEmail.trim()) {
        setError("User email is required");
        return;
      }
      if (!userPassword.trim() || userPassword.length < 6) {
        setError("User password must be at least 6 characters");
      return;
      }
    }
    if (initialData) {
      // Edit mode - tidak perlu user fields
      onSubmit({ name: name.trim(), description: description.trim(), website: website.trim(), logo: logo.trim(), isActive });
    } else {
      // Create mode - include user fields
      onSubmit({ 
        name: name.trim(), 
        description: description.trim(), 
        website: website.trim(), 
        logo: logo.trim(), 
        isActive,
        userName: userName.trim(),
        userEmail: userEmail.trim(),
        userPassword: userPassword
      });
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{initialData ? "Edit Brand" : "Add New Brand"}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="brand-name">Brand Name</Label>
            <Input id="brand-name" value={name} onChange={e => setName(e.target.value)} placeholder="Enter brand name" disabled={loading} required />
          </div>
          <div>
            <Label htmlFor="brand-desc">Description</Label>
            <Input id="brand-desc" value={description} onChange={e => setDescription(e.target.value)} placeholder="Enter description (optional)" disabled={loading} />
          </div>
          <div>
            <Label htmlFor="brand-website">Website</Label>
            <Input id="brand-website" value={website} onChange={e => setWebsite(e.target.value)} placeholder="Enter website (optional)" disabled={loading} />
          </div>
          <div>
            <Label htmlFor="brand-logo">Logo (optional)</Label>
            <div className="w-full flex flex-col items-center justify-center border-2 border-dashed border-gray-400 rounded-lg p-4 mb-2 bg-white dark:bg-gray-900 cursor-pointer relative group" onClick={() => document.getElementById('brand-logo')?.click()}>
              <input
                id="brand-logo"
                type="file"
                accept="image/jpeg,image/png,image/webp"
                className="hidden"
                onChange={handleLogoChange}
                disabled={uploading || loading}
              />
              {logoPreview ? (
                <img src={logoPreview} alt="Logo Preview" className="h-24 mb-2 rounded object-contain" />
              ) : (
                <>
                  <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto mb-2 text-gray-400" width="40" height="40" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 16.5V7a2 2 0 012-2h14a2 2 0 012 2v9.5M3 16.5l4.5-4.5a2 2 0 012.828 0l2.172 2.172a2 2 0 002.828 0L21 10.5M3 16.5V19a2 2 0 002 2h14a2 2 0 002-2v-2.5" /></svg>
                  <span className="text-gray-400 text-xs mb-2">Drag & drop or click this box to upload logo (JPG, PNG, WEBP)</span>
                </>
              )}
              {logo && !uploading && (
                <div className="text-green-600 text-xs mt-1">Logo uploaded</div>
              )}
              {uploading && (
                <div className="absolute inset-0 flex items-center justify-center bg-white/70 dark:bg-gray-900/70 z-10">
                  <span className="text-blue-600 text-sm">Uploading...</span>
                </div>
              )}
            </div>
          </div>
          {!initialData && (
            <>
              <div className="border-t pt-4 mt-4">
                <h3 className="text-lg font-semibold mb-4">Create Brand Manager Account</h3>
                <div>
                  <Label htmlFor="user-name">User Name</Label>
                  <Input 
                    id="user-name" 
                    value={userName} 
                    onChange={e => setUserName(e.target.value)} 
                    placeholder="Enter user name" 
                    disabled={loading} 
                    required 
                  />
                </div>
                <div>
                  <Label htmlFor="user-email">User Email</Label>
                  <Input 
                    id="user-email" 
                    type="email"
                    value={userEmail} 
                    onChange={e => setUserEmail(e.target.value)} 
                    placeholder="Enter user email" 
                    disabled={loading} 
                    required 
                  />
                </div>
            <div>
                  <Label htmlFor="user-password">User Password</Label>
                  <Input 
                    id="user-password" 
                    type="password"
                    value={userPassword} 
                    onChange={e => setUserPassword(e.target.value)} 
                    placeholder="Enter password (min 6 characters)" 
                    disabled={loading} 
                    required 
                  />
                </div>
            </div>
            </>
          )}
          {/* Pindahkan Switch Active ke bawah */}
          <div className="flex items-center gap-2 mt-4">
            <Label htmlFor="brand-active">Active</Label>
            <Switch id="brand-active" checked={isActive} onCheckedChange={setIsActive} disabled={loading} />
          </div>
          {error && <div className="text-red-500 text-sm">{error}</div>}
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)} disabled={loading}>
              Cancel
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? "Saving..." : "Save"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default function BrandManagement() {
  const [modalOpen, setModalOpen] = useState(false);
  const [editBrand, setEditBrand] = useState<any>(null);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);
  const { data, isLoading, refetch } = api.brand.getBrands.useQuery({ page, limit: 10, search, status });
  const createBrand = api.brand.createBrand.useMutation();
  const updateBrand = api.brand.updateBrand.useMutation();
  const deleteBrand = api.brand.deleteBrand.useMutation();
  const [modalLoading, setModalLoading] = useState(false);
  const { toast } = useToast();
  // Tidak perlu lagi karena user dibuat otomatis
  const [brandToDelete, setBrandToDelete] = useState<any>(null);
  const [selectedBrand, setSelectedBrand] = useState<any>(null);
  // Tambahkan context api
  const apiContext = api.useContext();

  const handleCreate = async (values: any) => {
    setModalLoading(true);
    try {
      await createBrand.mutateAsync({
        name: values.name,
        description: values.description,
        website: values.website,
        logo: values.logo,
        brandColor: undefined, // Optional field
        userName: values.userName,
        userEmail: values.userEmail,
        userPassword: values.userPassword,
      });
      setModalOpen(false);
      refetch();
      toast({ 
        title: "Brand created successfully!", 
        description: `Brand "${values.name}" has been created with a new user account and default team.`,
        variant: "default" 
      });
    } catch (err: any) {
      if (err.message?.toLowerCase().includes("already has a brand") || err.message?.toLowerCase().includes("unique constraint")) {
        toast({ title: "Brand name is already taken.", variant: "destructive" });
      } else if (err.message?.toLowerCase().includes("email already exists")) {
        toast({ title: "User email already exists.", variant: "destructive" });
      } else {
        toast({ title: err.message || "Failed to create brand.", variant: "destructive" });
      }
    } finally {
      setModalLoading(false);
    }
  };
  const handleUpdate = async (values: any) => {
    setModalLoading(true);
    try {
      await updateBrand.mutateAsync({
        id: editBrand.id,
        name: values.name,
        description: values.description,
        website: values.website,
        logo: values.logo,
        isActive: values.isActive,
      });
      setEditBrand(null);
      refetch();
    } catch (err: any) {
      if (err.message?.toLowerCase().includes("already has a brand") || err.message?.toLowerCase().includes("unique constraint")) {
        toast({ title: "Brand name is already taken.", variant: "destructive" });
      } else {
        toast({ title: err.message || "Failed to update brand.", variant: "destructive" });
      }
    } finally {
      setModalLoading(false);
    }
  };
  const handleDelete = async (id: string) => {
    setBrandToDelete(id);
  };
  const confirmDelete = async () => {
    if (!brandToDelete) return;
    await deleteBrand.mutateAsync({ id: brandToDelete });
    setBrandToDelete(null);
    refetch();
  };
  const cancelDelete = () => setBrandToDelete(null);

  const handleExport = async () => {
    try {
      const brands = await apiContext.brand.exportBrands.fetch({ search, status });
      if (!brands || brands.length === 0) {
        alert("Data brand kosong!");
        return;
      }
      const exportDate = new Date().toLocaleString();
      const html = `
        <html><head><title>Export Brands</title>
        <style>
          body { font-family: 'Segoe UI', Arial, sans-serif; padding: 2rem; background: #f4f8fb; position: relative; }
          .header { display: flex; flex-direction: column; align-items: center; justify-content: center; margin-bottom: 2rem; }
          .logo { height: 80px; margin-bottom: 1rem; filter: drop-shadow(0 2px 8px #0002); }
          .title { font-size: 2.5rem; font-weight: bold; color: #2563eb; margin-bottom: 0.2rem; letter-spacing: 1px; }
          .subtitle { color: #555; font-size: 1.15rem; margin-bottom: 1.5rem; }
          table { border-collapse: separate; border-spacing: 0; width: 100%; background: #fff; box-shadow: 0 2px 16px #2563eb22; border-radius: 12px; overflow: hidden; }
          th, td { padding: 12px 10px; text-align: left; }
          th { background: #2563eb; color: #fff; font-size: 1.05rem; border-bottom: 3px solid #1e40af; }
          tr:nth-child(even) { background: #f1f5fd; }
          tr:nth-child(odd) { background: #fff; }
          td { border-bottom: 1px solid #e0e7ef; }
          tr:last-child td { border-bottom: none; }
          .footer { margin-top: 2rem; color: #888; font-size: 0.95rem; text-align: right; }
          .watermark {
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            opacity: 0.07;
            z-index: 0;
            pointer-events: none;
            width: 60vw;
            max-width: 500px;
          }
          @media print {
            body { background: #fff; }
            .footer { color: #444; }
            .no-print { display: none; }
            .watermark { opacity: 0.12; }
          }
        </style>
        </head><body>
        <img src="/file.svg" class="watermark" alt="Watermark" />
        <div class="header">
          <img src="/file.svg" class="logo" alt="Logo" />
          <div class="title">Brand List Export</div>
          <div class="subtitle">Daftar seluruh brand aplikasi | Dicetak: ${exportDate}</div>
        </div>
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Description</th>
              <th>Website</th>
              <th>Owner</th>
              <th>Email</th>
              <th>Status</th>
              <th>User Count</th>
            </tr>
          </thead>
          <tbody>
            ${brands.map((b: any) => `
              <tr>
                <td>${b.name}</td>
                <td>${b.description ?? ""}</td>
                <td>${b.website ?? ""}</td>
                <td>${b.user?.name ?? ""}</td>
                <td>${b.user?.email ?? ""}</td>
                <td>${b.isActive ? "Active" : "Non Active"}</td>
                <td>${b.userCount ?? 0}</td>
              </tr>
            `).join("")}
          </tbody>
        </table>
        <div class="footer">
          &copy; ${new Date().getFullYear()} Technogate. Exported on ${exportDate}.
        </div>
        <script>window.onload = function() { window.print(); }</script>
        </body></html>
      `;
      const win = window.open("", "_blank");
      if (win) {
        win.document.write(html);
        win.document.close();
      } else {
        alert("Popup diblokir! Izinkan pop-up untuk export data.");
      }
    } catch (e: any) {
      alert("Gagal export data: " + (e?.message || e));
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Brand Management</h1>
          <p className="text-gray-600 mt-2">Manage all brands and their subscriptions</p>
        </div>
        <Button className="bg-blue-600 hover:bg-blue-700" onClick={() => setModalOpen(true)}>
          <Plus className="h-4 w-4 mr-2" />
          Add New Brand
        </Button>
      </div>

      {/* Brand Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center">
                <Building2 className="h-6 w-6 text-white" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-800">
                  {data?.pagination?.totalCount ?? 0}
                </p>
                <p className="text-sm text-gray-600">Total Brands</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center">
                <Users className="h-6 w-6 text-white" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-800">
                  {data?.totalUser ?? 0}
                </p>
                <p className="text-sm text-gray-600">Total Users</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center">
                <DollarSign className="h-6 w-6 text-white" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-800">
                    0
                </p>
                <p className="text-sm text-gray-600">Monthly Revenue</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-orange-500 rounded-lg flex items-center justify-center">
                <Shield className="h-6 w-6 text-white" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-800">
                  {data?.brands.filter((b: any) => b.isActive).length ?? 0}
                </p>
                <p className="text-sm text-gray-600">Active Brands</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input placeholder="Search brands..." className="pl-10" value={search} onChange={e => setSearch(e.target.value)} />
            </div>
            <select
              className="border rounded p-2"
              value={status}
              onChange={e => setStatus(e.target.value)}
            >
              <option value="">All Status</option>
              <option value="active">Active</option>
              <option value="nonactive">Non Active</option>
            </select>
            <Button variant="outline" onClick={handleExport}>Export Data</Button>
          </div>
        </CardContent>
      </Card>

      {/* Brands Table */}
      <Card>
        <CardHeader>
          <CardTitle>All Brands ({data?.pagination?.totalCount ?? 0})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {isLoading ? (
              Array.from({ length: 5 }).map((_, i) => (
                <Skeleton key={i} className="h-24 w-full mb-2" />
              ))
            ) : (
              data?.brands.map((brand: any) => (
                <div
                  key={brand.id}
                  className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50"
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 ${brand.logo ? '' : 'bg-blue-500'} rounded-lg flex items-center justify-center overflow-hidden`}>
                      {brand.logo ? (
                        <img src={brand.logo} alt={brand.name} className="h-12 w-12 object-contain border-0" />
                      ) : (
                        <span className="text-white font-bold text-lg">{brand.name.charAt(0)}</span>
                      )}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-800">{brand.name}</h3>
                      <div className="flex items-center gap-3 mt-1">
                        <span className="text-sm text-gray-600">
                          {brand.createdAt ? new Date(brand.createdAt).toLocaleDateString() : "-"}
                        </span>
                      </div>
                      <div className="text-xs text-gray-500 mt-1">
                        Owner: {brand.user?.name} ({brand.user?.email})
                      </div>
                      <div className="flex items-center gap-3 mt-1">
                        <span className="text-xs text-gray-500 flex items-center gap-1">
                          <Globe className="h-3 w-3" />
                          {brand.website || "-"}
                        </span>
                        <span className="text-xs text-gray-500 flex items-center gap-1">
                          <Key className="h-3 w-3" />
                          {brand.id}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <Button 
                      variant="outline" 
                      onClick={() => setSelectedBrand(brand)}
                      className="text-blue-600 hover:text-blue-700"
                    >
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" onClick={() => setEditBrand(brand)}>
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" className="text-red-600" onClick={() => handleDelete(brand.id)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>

      {/* Modal Create/Update */}
      <BrandModal
        open={modalOpen || !!editBrand}
        onOpenChange={() => { setModalOpen(false); setEditBrand(null); }}
        onSubmit={editBrand ? handleUpdate : handleCreate}
        initialData={editBrand}
        loading={modalLoading}
      />

      {/* Modal Konfirmasi Delete */}
      <Dialog open={!!brandToDelete} onOpenChange={cancelDelete}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Brand</DialogTitle>
          </DialogHeader>
          <div className="py-4">Are you sure you want to delete this brand? This action cannot be undone.</div>
          <DialogFooter>
            <Button variant="outline" onClick={cancelDelete}>Cancel</Button>
            <Button variant="destructive" className="text-white" onClick={confirmDelete}>Delete</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Modal Details */}
      {selectedBrand && (
        <BrandDetailsModal
          isOpen={!!selectedBrand}
          onClose={() => setSelectedBrand(null)}
          brand={selectedBrand}
        />
      )}
    </div>
  );
}