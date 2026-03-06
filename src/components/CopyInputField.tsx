"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Copy, Check, Eye, EyeOff } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface CopyInputFieldProps {
  value: string;
  label?: string;
  placeholder?: string;
  className?: string;
  showToast?: boolean;
  isSecret?: boolean;
  readOnly?: boolean;
}

export function CopyInputField({ 
  value, 
  label, 
  placeholder = "Value to copy",
  className = "",
  showToast = true,
  isSecret = false,
  readOnly = true
}: CopyInputFieldProps) {
  const [copied, setCopied] = useState(false);
  const [showValue, setShowValue] = useState(!isSecret);
  const { toast } = useToast();

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      
      if (showToast) {
        toast({
          title: "Copied!",
          description: `${label || "Value"} has been copied to clipboard`,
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

  const toggleVisibility = () => {
    setShowValue(!showValue);
  };

  return (
    <div className={`space-y-2 ${className}`}>
      {label && (
        <label className="text-sm font-medium text-gray-600 dark:text-gray-400">
          {label}
        </label>
      )}
      <div className="flex items-center gap-2 p-3 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-md">
        <Input
          value={showValue ? value : "•".repeat(value.length)}
          readOnly={readOnly}
          placeholder={placeholder}
          className="border-0 bg-transparent p-0 text-sm font-mono focus-visible:ring-0"
        />
        <div className="flex items-center gap-1">
          {isSecret && (
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleVisibility}
              className="h-8 w-8 p-0 hover:bg-gray-100 dark:hover:bg-gray-800"
              title={showValue ? "Hide value" : "Show value"}
            >
              {showValue ? (
                <EyeOff className="h-4 w-4" />
              ) : (
                <Eye className="h-4 w-4" />
              )}
            </Button>
          )}
          <Button
            variant="ghost"
            size="sm"
            onClick={handleCopy}
            className={`h-8 w-8 p-0 transition-all duration-300 ease-in-out ${
              copied 
                ? "bg-green-100 text-green-700 border-green-300 hover:bg-green-200 scale-105" 
                : "hover:bg-gray-100 dark:hover:bg-gray-800 hover:scale-105"
            }`}
            title={copied ? "Copied!" : `Copy ${label || "value"}`}
            disabled={copied}
          >
            {copied ? (
              <Check className="h-4 w-4 animate-pulse" />
            ) : (
              <Copy className="h-4 w-4" />
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}
