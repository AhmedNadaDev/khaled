# Active Team System - Usage Guide

Sistem Active Team memungkinkan user untuk memilih tim mana yang ingin digunakan untuk mengambil data. Pilihan tim akan disimpan di localStorage dan tersedia di seluruh aplikasi.

## 🚀 Setup

### 1. Provider Setup (Sudah disetup di dashboard layout)
```tsx
// src/app/dashboard/layout.tsx
import { ActiveTeamProvider } from "@/hooks/use-active-team";

export default function DashboardLayout({ children }) {
  return (
    <ActiveTeamProvider>
      {/* Dashboard content */}
    </ActiveTeamProvider>
  );
}
```

### 2. Team Selector di Navbar (Sudah disetup di header)
```tsx
// src/components/header.tsx
import { TeamSelector } from "./team-selector";

export function Header() {
  return (
    <header>
      {/* Header content */}
      <TeamSelector />
    </header>
  );
}
```

## 🎯 Usage dalam Komponen

### 1. Dasar Penggunaan
```tsx
import { useActiveTeam } from "@/hooks/use-active-team";

function MyComponent() {
  const { activeTeam, setActiveTeam, teams, isLoading } = useActiveTeam();

  if (isLoading) return <div>Loading teams...</div>;

  return (
    <div>
      <h1>Current Team: {activeTeam?.name}</h1>
      <p>Your role: {activeTeam?.role}</p>
      <p>Members: {activeTeam?.membersCount}</p>
    </div>
  );
}
```

### 2. Filtering Data berdasarkan Active Team
```tsx
import { useActiveTeam } from "@/hooks/use-active-team";
import { api } from "@/trpc/react";

function TeamDataComponent() {
  const { activeTeam } = useActiveTeam();
  
  // Query hanya akan dijalankan jika ada active team
  const { data: teamData } = api.someEndpoint.getTeamData.useQuery(
    { teamId: activeTeam?.id! },
    { enabled: !!activeTeam }
  );

  if (!activeTeam) {
    return <div>Please select a team first</div>;
  }

  return (
    <div>
      <h2>Data for {activeTeam.name}</h2>
      {/* Render team-specific data */}
    </div>
  );
}
```

### 3. Conditional Rendering berdasarkan Team Role
```tsx
import { useActiveTeam } from "@/hooks/use-active-team";

function TeamActionsComponent() {
  const { activeTeam } = useActiveTeam();

  const canEdit = activeTeam?.role === 'OWNER' || activeTeam?.role === 'ADMIN';
  const canView = ['OWNER', 'ADMIN', 'MEMBER', 'VIEWER'].includes(activeTeam?.role || '');

  return (
    <div>
      {canView && <ViewComponent />}
      {canEdit && <EditComponent />}
      {activeTeam?.role === 'OWNER' && <DeleteComponent />}
    </div>
  );
}
```

### 4. Team Info Display
```tsx
import { useActiveTeam } from "@/hooks/use-active-team";
import { Badge } from "@/components/ui/badge";

function TeamInfoComponent() {
  const { activeTeam } = useActiveTeam();

  if (!activeTeam) return null;

  return (
    <Card className="p-4 bg-blue-50 border-blue-200">
      <div className="flex items-center gap-3">
        <Info className="h-5 w-5 text-blue-600" />
        <div>
          <p className="text-sm text-blue-900">
            Currently viewing: <strong>{activeTeam.name}</strong>
          </p>
          <p className="text-xs text-blue-700">
            Your role: <Badge variant="outline">{activeTeam.role}</Badge>
          </p>
        </div>
      </div>
    </Card>
  );
}
```

### 5. API Calls dengan Team Context
```tsx
// Untuk API yang membutuhkan teamId
function TeamSpecificDataComponent() {
  const { activeTeam } = useActiveTeam();
  
  const { data: members } = api.managementTeam.getTeamDetail.useQuery(
    { teamId: activeTeam?.id! },
    { enabled: !!activeTeam }
  );

  const addMember = api.managementTeam.addMember.useMutation();

  const handleAddMember = (email: string, role: string) => {
    if (!activeTeam) return;
    
    addMember.mutate({
      teamId: activeTeam.id,
      email,
      role
    });
  };

  return (
    <div>
      {/* Component content */}
    </div>
  );
}
```

## 📝 Interface Team

```typescript
interface Team {
  id: string;
  name: string;
  description?: string;
  membersCount: number;
  role?: string; // User's role in this team
}
```

## 🔄 Context Methods

```typescript
interface ActiveTeamContextType {
  activeTeam: Team | null;        // Tim yang sedang aktif
  setActiveTeam: (team: Team | null) => void; // Ganti tim aktif
  teams: Team[];                  // Semua tim user
  isLoading: boolean;             // Loading state
  refetchTeams: () => void;       // Refresh data tim
}
```

## 💾 Persistence

- Tim aktif disimpan di `localStorage` dengan key `"activeTeamId"`
- Otomatis load saat aplikasi dimuat
- Fallback ke tim pertama jika tim yang disimpan tidak ditemukan

## 🎨 Team Selector Features

- **Dropdown menu** dengan daftar semua tim
- **Team avatar** dengan initial nama tim
- **Role badge** menunjukkan role user di setiap tim
- **Active indicator** untuk tim yang sedang dipilih
- **Member count** untuk setiap tim
- **Responsive design** untuk mobile dan desktop

## ⚡ Performance Tips

1. **Enable/Disable Queries**: Gunakan `enabled` option untuk query yang membutuhkan teamId
2. **Memoization**: Data tim di-cache otomatis oleh tRPC
3. **Conditional Rendering**: Render komponen hanya jika ada active team

## 🔒 Security Considerations

- API endpoint harus memvalidasi bahwa user memiliki akses ke tim
- Role-based access control diterapkan di setiap endpoint
- Audit log mencatat semua perubahan tim

## 📱 Mobile Responsive

Team selector sudah responsive dan dapat digunakan di mobile device dengan touch-friendly interface.
