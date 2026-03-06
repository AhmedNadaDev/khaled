"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { api } from "@/trpc/react";
import { useSession } from "next-auth/react";

export default function BrandIdentityPage() {
  const router = useRouter();
  const { data: session } = useSession();
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [website, setWebsite] = useState("");
  const [logo, setLogo] = useState("");
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [logoPreview, setLogoPreview] = useState<string>("");
  const [uploading, setUploading] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const createBrand = api.brand.createBrand.useMutation();

  const handleLogoChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setLogoFile(file);
    setLogoPreview(URL.createObjectURL(file));
    if (!session?.user?.id) return;
    setUploading(true);
    const formData = new FormData();
    formData.append("file", file);
    formData.append("userId", session.user.id);
    const res = await fetch("/api/upload-brand-logo", {
      method: "POST",
      body: formData,
    });
    const data = await res.json();
    setUploading(false);
    if (data.url) {
      setLogo(data.url);
    } else {
      setErrorMsg(data.error || "Failed to upload logo");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");
    createBrand.mutate(
      {
        name, description, website, logo,
        userId: session?.user?.id || "",
      },
      {
        onSuccess: () => {
          setLoading(false);
          router.push("/dashboard");
        },
        onError: (err) => {
          setLoading(false);
          setErrorMsg(err.message || "Failed to create brand.");
        },
      }
    );
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-4 dark:from-gray-900 dark:to-gray-800">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-center">Brand Identity</CardTitle>
        </CardHeader>
        <CardContent>
          <form className="space-y-4" onSubmit={handleSubmit}>
            {errorMsg && (
              <div className="text-red-500 text-sm text-center mb-2">{errorMsg}</div>
            )}
            <div>
              <Label htmlFor="brand-name">Brand Name</Label>
              <Input id="brand-name" value={name} onChange={e => setName(e.target.value)} required placeholder="Enter your brand name" />
            </div>
            <div>
              <Label htmlFor="brand-desc">Description</Label>
              <Input id="brand-desc" value={description} onChange={e => setDescription(e.target.value)} placeholder="Describe your brand (optional)" />
            </div>
            <div>
              <Label htmlFor="brand-website">Website (optional)</Label>
              <Input id="brand-website" value={website} onChange={e => setWebsite(e.target.value)} placeholder="https://yourbrand.com" />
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
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? "Saving..." : "Save & Continue"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}