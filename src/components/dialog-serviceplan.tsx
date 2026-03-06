"use client"
import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { Switch } from './ui/switch';
import MultiSelectDropdown from './multiSelectDropdown';
import type { TechnologySelection } from '@/interface/technology';

export default function DialogServicePlan({
    isOpen,
    onOpenChange,
    newPlan,
    setNewPlan,
    onCreate,
    onCancel,
    technologyList,
    selectedTechnologies,
    setSelectedTechnologies,
    isEditing = false,
    editingPlanName = "",
}: {
    isOpen: boolean;
    onOpenChange: (open: boolean) => void;
    newPlan: {
        name: string;
        price: number | string;
        number?: number;
        features: any[];
    };
    setNewPlan: React.Dispatch<React.SetStateAction<any>>;
    onCreate: () => void;
    onCancel: () => void;
    technologyList: any[];
    selectedTechnologies: TechnologySelection[];
    setSelectedTechnologies: React.Dispatch<React.SetStateAction<TechnologySelection[]>>;
    isEditing?: boolean;
    editingPlanName?: string;
}) {
    // console.log('===> SELECT ==> ', selectedTechnologies)
    return (
        <Dialog open={isOpen} onOpenChange={onOpenChange} >
            <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto"
                onInteractOutside={(e) => {
                    e.preventDefault();
                }}
                onPointerDownOutside={(e) => {
                    e.preventDefault();
                }}
            >
                <DialogHeader>
                    <DialogTitle>{isEditing ? `Edit Plan: ${editingPlanName}` : 'Create New Billing Plan'}</DialogTitle>
                </DialogHeader>
                <div className="space-y-4">
                    <div>
                        <Label htmlFor="planName">Plan Name</Label>
                        <Input
                            id="planName"
                            value={newPlan.name || ""}
                            onChange={(e) =>
                                setNewPlan((prev: any) => ({ ...prev, name: e.target.value }))
                            }
                            placeholder="e.g., Annual Premium, Basic Paid"
                        />
                    </div>
                    <div>
                        <Label htmlFor="planPrice">Monthly Price ($)</Label>
                        <Input
                            id="planPrice"
                            type="number"
                            value={newPlan.price || ""}
                            onChange={(e) =>
                                setNewPlan((prev: any) => ({
                                    ...prev,
                                    price: e.target.value,
                                }))
                            }
                            placeholder="e.g., 25000 for Annual Premium"
                        />
                    </div>
                    <div>
                        <Label htmlFor="planNumber">Plan Number (Order)</Label>
                        <Input
                            id="planNumber"
                            type="number"
                            value={newPlan.number || ""}
                            onChange={(e) =>
                                setNewPlan((prev: any) => ({
                                    ...prev,
                                    number: parseInt(e.target.value) || 0,
                                }))
                            }
                            placeholder="e.g., 1 for Freemium, 6 for Annual Premium"
                        />
                    </div>
                    <div>
                        <MultiSelectDropdown
                            options={technologyList}
                            selected={selectedTechnologies}
                            onChange={setSelectedTechnologies}
                        />
                    </div>
                    <div className="space-y-3">
                        {selectedTechnologies.map((tech, index) => (
                            <div key={tech.key || tech.id} className="flex items-center gap-3 p-3 border rounded-lg">
                                <div className="flex-1">
                                    <Label className="text-sm font-medium">
                                        {tech.name || technologyList.find((t) => t.id === tech.id)?.name || 'Unknown'}
                                    </Label>
                                    {!tech.isUnlimited && (
                                        <div className="mt-2 space-y-2">
                                            <Input
                                                type="number"
                                                value={tech.requestLimit}
                                                onChange={(e) => {
                                                    const updated = [...selectedTechnologies];
                                                    if (updated[index]) {
                                                        updated[index].requestLimit = parseInt(e.target.value || '0');
                                                    }
                                                    setSelectedTechnologies(updated);
                                                }}
                                                className="mt-1"
                                                placeholder="Request Limit"
                                            />
                                        </div>
                                    )}
                                </div>
                                <div className="flex items-center gap-2 mt-6">
                                    <Label className="text-xs">Unlimited</Label>
                                    <Switch
                                        checked={tech.isUnlimited}
                                        onCheckedChange={(checked) => {
                                            const updated = [...selectedTechnologies];
                                            if (updated[index]) {
                                                updated[index].isUnlimited = checked;
                                                if (checked) updated[index].requestLimit = 0;
                                            }
                                            setSelectedTechnologies(updated);
                                        }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="flex gap-2">
                        <Button onClick={onCreate} className="flex-1 cursor-pointer">
                            {isEditing ? 'Update Plan' : 'Create Plan'}
                        </Button>
                        <Button variant="outline" onClick={onCancel} className='cursor-pointer'>
                            Cancel
                        </Button>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
}
