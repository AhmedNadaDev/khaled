"use client";

import { useUserValidation } from "@/hooks/use-user-validation";

interface UserValidationWrapperProps {
  children: React.ReactNode;
}

export function UserValidationWrapper({ children }: UserValidationWrapperProps) {
  // Hook untuk validasi user setiap 5 detik
  useUserValidation();

  // Render children tanpa wrapper tambahan
  return <>{children}</>;
}
