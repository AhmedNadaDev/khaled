"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Copy, Check } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface CopyButtonProps {
  value: string;
  label?: string;
  className?: string;
  size?: "sm" | "default" | "lg";
  variant?: "ghost" | "outline" | "default";
  showToast?: boolean;
}

export function CopyButton({ 
  value, 
  label = "Copy", 
  className = "", 
  size = "sm",
  variant = "ghost",
  showToast = true
}: CopyButtonProps) {
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      
      if (showToast) {
        toast({
          title: "Copied!",
          description: `${label} has been copied to clipboard`,
          variant: "default",
        });
      }

      // Reset copied state after 2 seconds
      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch (error) {
      if (showToast) {
        toast({
          title: "Copy failed",
          description: "Failed to copy to clipboard",
          variant: "destructive",
        });
      }
    }
  };

  return (
    <Button
      variant={variant}
      size={size}
      onClick={handleCopy}
      className={`transition-all duration-300 ease-in-out ${className} ${
        copied 
          ? "bg-green-100 text-green-700 border-green-300 hover:bg-green-200 scale-105" 
          : "hover:bg-gray-100 dark:hover:bg-gray-800 hover:scale-105"
      }`}
      title={copied ? "Copied!" : `Copy ${label}`}
      disabled={copied}
    >
      {copied ? (
        <Check className="h-4 w-4 animate-pulse" />
      ) : (
        <Copy className="h-4 w-4" />
      )}
    </Button>
  );
}
