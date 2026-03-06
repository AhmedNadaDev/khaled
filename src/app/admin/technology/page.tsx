'use client'

import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { 
  Plus, 
  Edit, 
  Trash2, 
  Eye,
  EyeOff,
  Search,
  Filter,
  MoreHorizontal,
  ChevronDown,
  ChevronRight,
  Loader2,
  Save,
  X,
  AlertTriangle,
  CheckCircle,
  Clock,
  Settings,
  Layers,
  FolderOpen,
  Star,
  Palette,
  Target,
  Heart,
  Scissors,
  Crown,
  Gem,
  Shield,
  Camera,
  Monitor,
  Smartphone,
  Cpu,
  Database,
  BarChart3,
  Droplets,
  ShoppingBag,
  Sparkles,
  Brush,
  Zap,
  Activity,
  Globe,
  Users,
  FileText,
  Mail,
  Languages,
  Upload,
  Share2,
  RotateCcw,
  Video,
  RotateCw
} from "lucide-react"
import { api } from "@/trpc/react"
import { useEffect, useState } from "react"
import { toast } from "sonner"

// Icon mapping functions
const getGroupIcon = (groupName: string) => {
  const name = groupName.toLowerCase();
  if (name.includes('virtual')) return Eye;
  if (name.includes('skin')) return Target;
  if (name.includes('hair')) return Scissors;
  if (name.includes('makeup')) return Sparkles;
  if (name.includes('accessories')) return Crown;
  return Layers;
};

const getCategoryIcon = (categoryName: string) => {
  const name = categoryName.toLowerCase();
  if (name.includes('makeup')) return Sparkles;
  if (name.includes('lips')) return Heart;
  if (name.includes('eyes')) return Eye;
  if (name.includes('face')) return Star;
  if (name.includes('hair')) return Scissors;
  if (name.includes('accessories')) return Crown;
  if (name.includes('nails')) return Gem;
  if (name.includes('analysis')) return Target;
  if (name.includes('acne')) return Activity;
  if (name.includes('moisture')) return Droplets;
  return Palette;
};

// Interfaces
interface TechnologyItem {
  id: string;
  name: string;
  key: string;
  description?: string;
  isAvailable: boolean;
  createdAt: Date;
  updatedAt: Date;
}

interface FeatureGroup extends TechnologyItem {
  categories?: Category[];
  price?: number; // ✅ Add price field
}

interface Category extends TechnologyItem {
  featureGroupId: string;
  features?: Feature[];
}

interface Feature extends TechnologyItem {
  categoryId: string;
  subFeatures?: SubFeature[];
  // Note: Feature model doesn't have description field in Prisma schema
}

interface SubFeature extends TechnologyItem {
  featureId: string;
  options?: Option[];
}

interface Option extends TechnologyItem {
  subFeatureId: string;
  variants?: Variant[];
}

interface Variant extends TechnologyItem {
  optionId: string;
}

// Interface untuk Common Technology Settings
interface CommonTechnologySettings {
  numberOfAdminAccounts: string;
  documentCenter: string;
  webBrowserSupport: string;
  emailSupport: string;
  supportedLanguages: string;
  businessInsights: boolean;
  beforeAndAfter: boolean;
  uploadImage: boolean;
  uploadVideo: boolean;
  uploadModel: boolean;
  shareImage: boolean;
  resetOption: boolean;
  shareVideo: boolean;
  videoRecording: boolean;
  rotateCamera: boolean;
}

// CRUD Modal Component
const CRUDModal = ({ 
  isOpen, 
  onClose, 
  title, 
  data, 
  onSubmit, 
  isLoading,
  type,
  parentData
}: {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  data: any;
  onSubmit: (data: any) => void;
  isLoading: boolean;
  type: 'create' | 'edit';
  parentData?: any;
}) => {
  const [formData, setFormData] = useState({
    name: '',
    key: '',
    description: '',
    isAvailable: true,
    price: 0, // ✅ Add price field
    ...(parentData && { [parentData.type + 'Id']: parentData.id })
  });

  useEffect(() => {
    if (type === 'edit' && data) {
      setFormData({
        name: data.name || '',
        key: data.key || '',
        description: data.description || '',
        isAvailable: data.isAvailable ?? true,
        price: data.price || 0, // Already in USD
        ...(parentData && { [parentData.type + 'Id']: parentData.id })
      });
    } else {
      setFormData({
        name: '',
        key: '',
        description: '',
        isAvailable: true,
        price: 0, // Already in USD
        ...(parentData && { [parentData.type + 'Id']: parentData.id })
      });
    }
  }, [data, type, parentData]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const generateKey = () => {
    const key = formData.name.toLowerCase().replace(/[^a-z0-9]/g, '_');
    setFormData(prev => ({ ...prev, key }));
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>
            {type === 'create' ? 'Create new' : 'Edit'} {data?.type || 'item'}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Name</Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
              placeholder="Enter name"
              required
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="key">Key</Label>
            <div className="flex gap-2">
              <Input
                id="key"
                value={formData.key}
                onChange={(e) => setFormData(prev => ({ ...prev, key: e.target.value }))}
                placeholder="Enter key"
                required
              />
              <Button type="button" variant="outline" onClick={generateKey} size="sm">
                Generate
              </Button>
            </div>
          </div>
          
          {/* Hide description field for features since they don't have it in schema */}
          {data?.type !== 'features' && (
            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                placeholder="Enter description"
                rows={3}
              />
            </div>
          )}
          
          {/* ✅ Add price field for feature groups only */}
          {data?.type === 'feature-groups' && (
            <div className="space-y-2">
              <Label htmlFor="price">Price (USD)</Label>
              <Input
                id="price"
                type="number"
                step="0.01"
                value={formData.price}
                onChange={(e) => setFormData(prev => ({ ...prev, price: parseFloat(e.target.value) || 0 }))}
                placeholder="Enter price in USD"
                min="0"
              />
            </div>
          )}
          
          <div className="flex items-center space-x-2">
            <Switch
              id="isAvailable"
              checked={formData.isAvailable}
              onCheckedChange={(checked) => setFormData(prev => ({ ...prev, isAvailable: checked }))}
            />
            <Label htmlFor="isAvailable">Available</Label>
          </div>
          
          <div className="flex justify-end space-x-2 pt-4">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" disabled={isLoading}>
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {type === 'create' ? 'Create' : 'Save'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

// Common Technology Settings Modal
const CommonTechnologyModal = ({ 
  isOpen, 
  onClose, 
  settings, 
  onSave, 
  isLoading,
  updatedByUser,
  updatedAt
}: {
  isOpen: boolean;
  onClose: () => void;
  settings: CommonTechnologySettings;
  onSave: (settings: CommonTechnologySettings) => void;
  isLoading: boolean;
  updatedByUser?: { id: string; name: string; email: string } | null;
  updatedAt?: Date;
}) => {
  const [formData, setFormData] = useState<CommonTechnologySettings>(settings);

  useEffect(() => {
    setFormData(settings);
  }, [settings]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Globe className="h-5 w-5" />
            Common for all technologies
          </DialogTitle>
          <DialogDescription>
            Configure global settings that apply to all technologies
            {updatedByUser && updatedAt && (
              <div className="mt-2 text-xs text-gray-500">
                Last updated by {updatedByUser.name} on {new Date(updatedAt).toLocaleDateString()}
              </div>
            )}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Account Settings */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <Users className="h-4 w-4" />
              Account & Support Settings
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="adminAccounts">Number of Admin Accounts</Label>
                <Select 
                  value={formData.numberOfAdminAccounts} 
                  onValueChange={(value) => setFormData(prev => ({ ...prev, numberOfAdminAccounts: value }))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select range" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">1</SelectItem>
                    <SelectItem value="1-5">1-5</SelectItem>
                    <SelectItem value="1-10">1-10</SelectItem>
                    <SelectItem value="1-50">1-50</SelectItem>
                    <SelectItem value="unlimited">Unlimited</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="languages">Supported Languages</Label>
                <Select 
                  value={formData.supportedLanguages} 
                  onValueChange={(value) => setFormData(prev => ({ ...prev, supportedLanguages: value }))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select languages" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="english_only">English only</SelectItem>
                    <SelectItem value="arabic_only">Arabic only</SelectItem>
                    <SelectItem value="english_arabic">English & Arabic</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="documentCenter">Document Center</Label>
                <Input
                  id="documentCenter"
                  value={formData.documentCenter}
                  onChange={(e) => setFormData(prev => ({ ...prev, documentCenter: e.target.value }))}
                  placeholder="Enter document center URL"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="webBrowserSupport">Web Browser Support</Label>
                <Input
                  id="webBrowserSupport"
                  value={formData.webBrowserSupport}
                  onChange={(e) => setFormData(prev => ({ ...prev, webBrowserSupport: e.target.value }))}
                  placeholder="e.g., Chrome, Firefox, Safari"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="emailSupport">Email Support</Label>
                <Input
                  id="emailSupport"
                  value={formData.emailSupport}
                  onChange={(e) => setFormData(prev => ({ ...prev, emailSupport: e.target.value }))}
                  placeholder="support@example.com"
                />
              </div>
            </div>
          </div>

          {/* Feature Toggles */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <Settings className="h-4 w-4" />
              Feature Settings
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center gap-2">
                  <BarChart3 className="h-4 w-4" />
                  <Label htmlFor="businessInsights">Business Insights</Label>
                </div>
                <Switch
                  id="businessInsights"
                  checked={formData.businessInsights}
                  onCheckedChange={(checked) => setFormData(prev => ({ ...prev, businessInsights: checked }))}
                />
              </div>

              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center gap-2">
                  <Eye className="h-4 w-4" />
                  <Label htmlFor="beforeAndAfter">Before & After</Label>
                </div>
                <Switch
                  id="beforeAndAfter"
                  checked={formData.beforeAndAfter}
                  onCheckedChange={(checked) => setFormData(prev => ({ ...prev, beforeAndAfter: checked }))}
                />
              </div>

              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center gap-2">
                  <Upload className="h-4 w-4" />
                  <Label htmlFor="uploadImage">Upload Image</Label>
                </div>
                <Switch
                  id="uploadImage"
                  checked={formData.uploadImage}
                  onCheckedChange={(checked) => setFormData(prev => ({ ...prev, uploadImage: checked }))}
                />
              </div>

              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center gap-2">
                  <Video className="h-4 w-4" />
                  <Label htmlFor="uploadVideo">Upload Video</Label>
                </div>
                <Switch
                  id="uploadVideo"
                  checked={formData.uploadVideo}
                  onCheckedChange={(checked) => setFormData(prev => ({ ...prev, uploadVideo: checked }))}
                />
              </div>

              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center gap-2">
                  <Cpu className="h-4 w-4" />
                  <Label htmlFor="uploadModel">Upload Model</Label>
                </div>
                <Switch
                  id="uploadModel"
                  checked={formData.uploadModel}
                  onCheckedChange={(checked) => setFormData(prev => ({ ...prev, uploadModel: checked }))}
                />
              </div>

              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center gap-2">
                  <Share2 className="h-4 w-4" />
                  <Label htmlFor="shareImage">Share Image</Label>
                </div>
                <Switch
                  id="shareImage"
                  checked={formData.shareImage}
                  onCheckedChange={(checked) => setFormData(prev => ({ ...prev, shareImage: checked }))}
                />
              </div>

              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center gap-2">
                  <RotateCcw className="h-4 w-4" />
                  <Label htmlFor="resetOption">Reset Option</Label>
                </div>
                <Switch
                  id="resetOption"
                  checked={formData.resetOption}
                  onCheckedChange={(checked) => setFormData(prev => ({ ...prev, resetOption: checked }))}
                />
              </div>

              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center gap-2">
                  <Share2 className="h-4 w-4" />
                  <Label htmlFor="shareVideo">Share Video</Label>
                </div>
                <Switch
                  id="shareVideo"
                  checked={formData.shareVideo}
                  onCheckedChange={(checked) => setFormData(prev => ({ ...prev, shareVideo: checked }))}
                />
              </div>

              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center gap-2">
                  <Video className="h-4 w-4" />
                  <Label htmlFor="videoRecording">Video Recording</Label>
                </div>
                <Switch
                  id="videoRecording"
                  checked={formData.videoRecording}
                  onCheckedChange={(checked) => setFormData(prev => ({ ...prev, videoRecording: checked }))}
                />
              </div>

              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center gap-2">
                  <RotateCw className="h-4 w-4" />
                  <Label htmlFor="rotateCamera">Rotate Camera</Label>
                </div>
                <Switch
                  id="rotateCamera"
                  checked={formData.rotateCamera}
                  onCheckedChange={(checked) => setFormData(prev => ({ ...prev, rotateCamera: checked }))}
                />
              </div>
            </div>
          </div>

          <div className="flex justify-end space-x-2 pt-4 border-t">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" disabled={isLoading}>
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Save Settings
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

// Delete Confirmation Modal
const DeleteModal = ({ 
  isOpen, 
  onClose, 
  onConfirm, 
  itemName,
  isLoading 
}: {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  itemName: string;
  isLoading: boolean;
}) => {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[400px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-red-500" />
            Confirm Delete
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <p>Are you sure you want to delete <strong>{itemName}</strong>?</p>
          <p className="text-sm text-muted-foreground">
            This action cannot be undone. All related data will also be deleted.
          </p>
          <div className="flex justify-end space-x-2">
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={onConfirm} disabled={isLoading} className="text-white">
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Delete
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

// Technology Item Component
const TechnologyItem = ({ 
  item, 
  onEdit, 
  onDelete, 
  onToggle, 
  onAddChild,
  isLoading,
  icon: Icon,
  children,
  level = 'item'
}: {
  item: TechnologyItem;
  onEdit: () => void;
  onDelete: () => void;
  onToggle: (enabled: boolean) => void;
  onAddChild: (parentType: string, parentId: string) => void;
  isLoading: boolean;
  icon: any;
  children?: React.ReactNode;
  level?: string;
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const hasChildren = Boolean(children);

  const getChildType = (currentLevel: string) => {
    switch (currentLevel) {
      case 'group': return 'categories';
      case 'category': return 'features';
      case 'feature': return 'subfeatures';
      case 'subfeature': return 'options';
      case 'option': return 'variants';
      default: return null;
    }
  };

  const childType = getChildType(level);

  return (
    <Card className="mb-3">
      <CardContent className="p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3 flex-1">
            {hasChildren && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsExpanded(!isExpanded)}
                className="h-6 w-6 p-0"
              >
                {isExpanded ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
              </Button>
            )}
            
            <Icon className="h-5 w-5 text-muted-foreground" />
            
            <div className="flex-1">
              <div className="flex items-center space-x-2">
                <h3 className="font-medium">{item.name}</h3>
                <Badge variant={item.isAvailable ? "default" : "secondary"}>
                  {item.isAvailable ? "Active" : "Inactive"}
                </Badge>
                {/* ✅ Display price for feature groups */}
                {level === 'group' && (item as FeatureGroup).price && (
                  <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                    ${(item as FeatureGroup).price!.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </Badge>
                )}
              </div>
              <p className="text-sm text-muted-foreground">{item.key}</p>
              {item.description && (
                <p className="text-sm text-muted-foreground mt-1">{item.description}</p>
              )}
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <Switch
              checked={item.isAvailable}
              onCheckedChange={onToggle}
              disabled={isLoading}
            />
            
            {childType && (
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => onAddChild(childType, item.id)}
                title={`Add ${childType.slice(0, -1)}`}
              >
                <Plus className="h-4 w-4" />
              </Button>
            )}
            
            <Button variant="ghost" size="sm" onClick={onEdit}>
              <Edit className="h-4 w-4" />
            </Button>
            
            <Button variant="ghost" size="sm" onClick={onDelete}>
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
        
        {hasChildren && isExpanded && (
          <div className="mt-4 ml-8 border-l-2 border-muted pl-4">
            {children}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

const getTypeFromLevel = (level: string) => {
  switch (level) {
    case 'group': return 'feature-groups';
    case 'category': return 'categories';
    case 'feature': return 'features';
    case 'subfeature': return 'subfeatures';
    case 'option': return 'options';
    case 'variant': return 'variants';
    default: return 'feature-groups';
  }
};

export default function TechnologyControl() {
  // State management
  const [searchTerm, setSearchTerm] = useState('');
  const [modalData, setModalData] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deleteItem, setDeleteItem] = useState<any>(null);
  const [parentData, setParentData] = useState<any>(null);
  
  // API calls
  const utils = api.useUtils();
  const { data: featureGroups, isLoading } = api.service.getService.useQuery();
  
  // Common Technology Settings API
  const { data: commonSettingsData, isLoading: isLoadingCommonSettings } = api.service.getCommonTechnologySettings.useQuery();

  // Common Technology Settings state
  const [isCommonSettingsModalOpen, setIsCommonSettingsModalOpen] = useState(false);
  
  // Use data from backend or default values
  const commonSettings: CommonTechnologySettings = commonSettingsData ? {
    numberOfAdminAccounts: commonSettingsData.numberOfAdminAccounts,
    documentCenter: commonSettingsData.documentCenter,
    webBrowserSupport: commonSettingsData.webBrowserSupport,
    emailSupport: commonSettingsData.emailSupport,
    supportedLanguages: commonSettingsData.supportedLanguages,
    businessInsights: commonSettingsData.businessInsights,
    beforeAndAfter: commonSettingsData.beforeAndAfter,
    uploadImage: commonSettingsData.uploadImage,
    uploadVideo: commonSettingsData.uploadVideo,
    uploadModel: commonSettingsData.uploadModel,
    shareImage: commonSettingsData.shareImage,
    resetOption: commonSettingsData.resetOption,
    shareVideo: commonSettingsData.shareVideo,
    videoRecording: commonSettingsData.videoRecording,
    rotateCamera: commonSettingsData.rotateCamera
  } : {
    numberOfAdminAccounts: 'unlimited',
    documentCenter: '',
    webBrowserSupport: '',
    emailSupport: '',
    supportedLanguages: 'english_arabic',
    businessInsights: true,
    beforeAndAfter: true,
    uploadImage: true,
    uploadVideo: true,
    uploadModel: true,
    shareImage: true,
    resetOption: true,
    shareVideo: true,
    videoRecording: true,
    rotateCamera: true
  };
  
  // Mutations
  const createMutation = api.service.createService.useMutation({
    onSuccess: () => {
      toast.success('Item created successfully');
      utils.service.getService.invalidate();
      setIsModalOpen(false);
    },
    onError: (error) => {
      toast.error(error.message);
    }
  });

  const updateMutation = api.service.updateService.useMutation({
    onSuccess: () => {
      toast.success('Item updated successfully');
      utils.service.getService.invalidate();
      setIsModalOpen(false);
    },
    onError: (error) => {
      toast.error(error.message);
    }
  });

  const deleteMutation = api.service.deleteService.useMutation({
    onSuccess: () => {
      toast.success('Item deleted successfully');
      utils.service.getService.invalidate();
      setIsDeleteModalOpen(false);
    },
    onError: (error) => {
      console.log('Delete error:', error); // Debug log
      toast.error(error.message || 'Failed to delete item');
      setIsDeleteModalOpen(false); // Close modal even on error
    }
  });

  const toggleMutation = api.service.toggleService.useMutation({
    onSuccess: () => {
      toast.success('Status updated successfully');
      utils.service.getService.invalidate();
    },
    onError: (error) => {
      toast.error(error.message);
    }
  });

  const saveCommonSettingsMutation = api.service.saveCommonTechnologySettings.useMutation({
    onSuccess: () => {
      toast.success('Common technology settings saved successfully');
      utils.service.getCommonTechnologySettings.invalidate();
      setIsCommonSettingsModalOpen(false);
    },
    onError: (error) => {
      toast.error(error.message || 'Failed to save settings');
    }
  });

  // Handlers
  const handleCreate = (type: string, parent?: any) => {
    setModalData({ type });
    setParentData(parent);
    setIsModalOpen(true);
  };

  const handleAddChild = (parentType: string, parentId: string) => {
    const parentItem = findParentItem(parentId, parentType);
    setModalData({ type: parentType });
    setParentData({ type: parentType, id: parentId, item: parentItem });
    setIsModalOpen(true);
  };

  const findParentItem = (id: string, type: string) => {
    // This is a simplified version - in a real app you'd want to traverse the tree
    return { id, type };
  };

  const handleEdit = (item: any) => {
    setModalData({ ...item, type: getTypeFromLevel(item.level) });
    setParentData(null);
    setIsModalOpen(true);
  };

  const handleDelete = (item: any) => {
    setDeleteItem(item);
    setIsDeleteModalOpen(true);
  };

  const handleToggle = (item: any, enabled: boolean) => {
    toggleMutation.mutate({ 
      id: item.id, 
      isAvailable: enabled,
      type: getTypeFromLevel(item.level)
    });
  };

  const handleSubmit = (data: any) => {
    if (modalData.id) {
      // Edit
      updateMutation.mutate({ 
        id: modalData.id, 
        type: modalData.type,
        ...data 
      });
    } else {
      // Create
      const createData: any = { 
        ...data, 
        type: modalData.type
      };

      // Map parent data correctly
      if (parentData) {
        switch (modalData.type) {
          case 'categories':
            createData.groupId = parentData.id;
            break;
          case 'features':
            createData.categoryId = parentData.id;
            break;
          case 'subfeatures':
            createData.featureId = parentData.id;
            break;
          case 'options':
            createData.subFeatureId = parentData.id;
            break;
          case 'variants':
            createData.optionId = parentData.id;
            break;
        }
      }

      createMutation.mutate(createData);
    }
  };

  const handleDeleteConfirm = () => {
    if (deleteItem) {
      deleteMutation.mutate({ 
        id: deleteItem.id, 
        type: getTypeFromLevel(deleteItem.level) 
      });
    }
  };

  const handleCommonSettingsSave = (settings: CommonTechnologySettings) => {
    saveCommonSettingsMutation.mutate(settings);
  };

  const getModalTitle = () => {
    if (!modalData) return '';
    const action = modalData.id ? 'Edit' : 'Create';
    const type = modalData.type || 'item';
    return `${action} ${type.replace(/([A-Z])/g, ' $1').trim()}`;
  };

  const getIsLoading = () => {
    return createMutation.isPending || updateMutation.isPending || deleteMutation.isPending || toggleMutation.isPending;
  };

  // Filter data based on search term
  const filterData = (data: any[]) => {
    if (!searchTerm) return data;
    return data.filter(item => 
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.key.toLowerCase().includes(searchTerm.toLowerCase())
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Technology Management</h1>
          <p className="text-muted-foreground">
            Manage all technology features, categories, and configurations
          </p>
        </div>
        <div className="flex gap-2">
          <Button 
            variant="outline" 
            onClick={() => setIsCommonSettingsModalOpen(true)}
            className="flex items-center gap-2"
          >
            <Globe className="h-4 w-4" />
            Common Settings
          </Button>
        </div>
      </div>

      {/* System Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <Globe className="h-5 w-5 text-blue-600" />
                              <div>
                  <p className="text-2xl font-bold text-blue-600">
                    {isLoadingCommonSettings ? "..." : Object.values(commonSettings).filter(value => typeof value === 'boolean' && value).length}
                  </p>
                  <p className="text-sm text-gray-600 dark:text-amber-50">Features Enabled</p>
                </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <Users className="h-5 w-5 text-green-600" />
                              <div>
                  <p className="text-2xl font-bold text-green-600">
                    {isLoadingCommonSettings ? "..." : (commonSettings.numberOfAdminAccounts === 'unlimited' ? '∞' : commonSettings.numberOfAdminAccounts)}
                  </p>
                  <p className="text-sm text-gray-600 dark:text-amber-50">Admin Accounts</p>
                </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <Languages className="h-5 w-5 text-purple-600" />
                              <div>
                  <p className="text-2xl font-bold text-purple-600">
                    {isLoadingCommonSettings ? "..." : (commonSettings.supportedLanguages === 'english_arabic' ? '2' : '1')}
                  </p>
                  <p className="text-sm text-gray-600 dark:text-amber-50">Languages</p>
                </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <Settings className="h-5 w-5 text-orange-600" />
                              <div>
                  <p className="text-2xl font-bold text-orange-600">
                    {isLoadingCommonSettings ? "..." : Object.values(commonSettings).filter(value => typeof value === 'boolean' && !value).length}
                  </p>
                  <p className="text-sm text-gray-600 dark:text-amber-50">Features Disabled</p>
                </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Original System Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-green-600" />
              <div>
                <p className="text-2xl font-bold text-green-600">{featureGroups?.filter((e) => e.isAvailable).length || 0}</p>
                <p className="text-sm text-gray-600 dark:text-amber-50">Services Active</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-orange-600" />
              <div>
                <p className="text-2xl font-bold text-orange-600">{featureGroups?.filter((e) => !e.isAvailable).length || 0}</p>
                <p className="text-sm text-gray-600 dark:text-amber-50">Under Maintenance</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <Activity className="h-5 w-5 text-blue-600" />
              <div>
                <p className="text-2xl font-bold text-blue-600">3.2M</p>
                <p className="text-sm text-gray-600 dark:text-amber-50">Total Requests</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <Zap className="h-5 w-5 text-purple-600" />
              <div>
                <p className="text-2xl font-bold text-purple-600">99.1%</p>
                <p className="text-sm text-gray-600 dark:text-amber-50">Avg Uptime</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>


      <div className="flex items-center space-x-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search items..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        <Button onClick={() => handleCreate('feature-groups')}>
          <Plus className="mr-2 h-4 w-4" />
          Add Feature Group
        </Button>
      </div>

      <div className="space-y-4">
        {isLoading ? (
          <div className="flex items-center justify-center py-8">
            <Loader2 className="h-8 w-8 animate-spin" />
          </div>
        ) : (
          filterData(featureGroups || [])
            .sort((a, b) => a.name.localeCompare(b.name)) // ✅ Sort by name alphabetically
            .map((group) => (
            <TechnologyItem
              key={group.id}
              item={group}
              onEdit={() => handleEdit({ ...group, level: 'group' })}
              onDelete={() => handleDelete({ ...group, level: 'group' })}
              onToggle={(enabled) => handleToggle({ ...group, level: 'group' }, enabled)}
              onAddChild={handleAddChild}
              isLoading={getIsLoading()}
              icon={getGroupIcon(group.name)}
              level="group"
            >
              {group.categories?.sort((a, b) => a.name.localeCompare(b.name)).map((category) => (
                <TechnologyItem
                  key={category.id}
                  item={category}
                  onEdit={() => handleEdit({ ...category, level: 'category' })}
                  onDelete={() => handleDelete({ ...category, level: 'category' })}
                  onToggle={(enabled) => handleToggle({ ...category, level: 'category' }, enabled)}
                  onAddChild={handleAddChild}
                  isLoading={getIsLoading()}
                  icon={getCategoryIcon(category.name)}
                  level="category"
                >
                  {category.features?.sort((a, b) => a.name.localeCompare(b.name)).map((feature) => (
                    <TechnologyItem
                      key={feature.id}
                      item={feature}
                      onEdit={() => handleEdit({ ...feature, level: 'feature' })}
                      onDelete={() => handleDelete({ ...feature, level: 'feature' })}
                      onToggle={(enabled) => handleToggle({ ...feature, level: 'feature' }, enabled)}
                      onAddChild={handleAddChild}
                      isLoading={getIsLoading()}
                      icon={Settings}
                      level="feature"
                    >
                      {feature.subFeatures?.sort((a, b) => a.name.localeCompare(b.name)).map((subFeature) => (
                        <TechnologyItem
                          key={subFeature.id}
                          item={subFeature}
                          onEdit={() => handleEdit({ ...subFeature, level: 'subfeature' })}
                          onDelete={() => handleDelete({ ...subFeature, level: 'subfeature' })}
                          onToggle={(enabled) => handleToggle({ ...subFeature, level: 'subfeature' }, enabled)}
                          onAddChild={handleAddChild}
                          isLoading={getIsLoading()}
                          icon={Settings}
                          level="subfeature"
                        >
                          {subFeature.options?.sort((a, b) => a.name.localeCompare(b.name)).map((option) => (
                            <TechnologyItem
                              key={option.id}
                              item={option}
                              onEdit={() => handleEdit({ ...option, level: 'option' })}
                              onDelete={() => handleDelete({ ...option, level: 'option' })}
                              onToggle={(enabled) => handleToggle({ ...option, level: 'option' }, enabled)}
                              onAddChild={handleAddChild}
                              isLoading={getIsLoading()}
                              icon={Settings}
                              level="option"
                            >
                              {option.variants?.sort((a, b) => a.name.localeCompare(b.name)).map((variant) => (
                                <TechnologyItem
                                  key={variant.id}
                                  item={variant}
                                  onEdit={() => handleEdit({ ...variant, level: 'variant' })}
                                  onDelete={() => handleDelete({ ...variant, level: 'variant' })}
                                  onToggle={(enabled) => handleToggle({ ...variant, level: 'variant' }, enabled)}
                                  onAddChild={handleAddChild}
                                  isLoading={getIsLoading()}
                                  icon={Settings}
                                  level="variant"
                                />
                              ))}
                            </TechnologyItem>
                          ))}
                        </TechnologyItem>
                      ))}
                    </TechnologyItem>
                  ))}
                </TechnologyItem>
              ))}
            </TechnologyItem>
          ))
        )}
      </div>

      {/* CRUD Modal */}
      <CRUDModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={getModalTitle()}
        data={modalData}
        onSubmit={handleSubmit}
        isLoading={getIsLoading()}
        type={modalData?.id ? 'edit' : 'create'}
        parentData={parentData}
      />

      {/* Delete Confirmation Modal */}
      <DeleteModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={handleDeleteConfirm}
        itemName={deleteItem?.name || ''}
        isLoading={deleteMutation.isPending}
      />

      {/* Common Technology Settings Modal */}
      <CommonTechnologyModal
        isOpen={isCommonSettingsModalOpen}
        onClose={() => setIsCommonSettingsModalOpen(false)}
        settings={commonSettings}
        onSave={handleCommonSettingsSave}
        isLoading={saveCommonSettingsMutation.isPending}
        updatedByUser={commonSettingsData?.updatedByUser}
        updatedAt={commonSettingsData?.updatedAt}
      />
    </div>
  );
}
