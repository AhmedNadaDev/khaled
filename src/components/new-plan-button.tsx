"use client"
import React from 'react';
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

interface NewPlanButtonProps {
  onClick: () => void;
}

export default function NewPlanButton({ onClick }: NewPlanButtonProps) {
  return (
    <Button 
      onClick={onClick}
      className="bg-purple-600 hover:bg-purple-700 cursor-pointer"
    >
      <Plus className="h-4 w-4 mr-2" />
      New Plan
    </Button>
  );
}
