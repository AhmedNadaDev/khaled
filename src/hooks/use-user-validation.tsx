"use client";

import { useEffect, useRef } from "react";
import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { api } from "@/trpc/react";
import { logger } from "@/lib/logger";

export function useUserValidation() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const isCheckingRef = useRef(false);
  const utils = api.useUtils();

  const handleUserInvalid = () => {
    // Hapus session
    signOut({ 
      redirect: false,
      callbackUrl: "/auth"
    }).then(() => {
      // Redirect ke auth page
      router.push("/auth");
    });
  };

  // Query untuk validasi user - hanya dijalankan jika user sudah login
  const { data: userValidation, error, refetch } = api.auth.validateUser.useQuery(
    undefined,
    {
      enabled: status === "authenticated" && !!session?.user?.id,
      retry: false, // Jangan retry jika gagal
      refetchOnWindowFocus: false, // Jangan refetch saat window focus
      refetchOnMount: false, // Jangan refetch saat mount
      staleTime: 0, // Selalu fresh data
      cacheTime: 0, // Jangan cache
      onError: (error) => {
        logger.error("User validation failed", { error: error.message }, "useUserValidation");
        // Jika error, anggap user tidak valid
        handleUserInvalid();
      }
    }
  );

  useEffect(() => {
    // Hanya jalankan jika user sudah authenticated
    if (status !== "authenticated" || !session?.user?.id) {
      return;
    }

    // Clear interval sebelumnya jika ada
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }

    // Set interval untuk pengecekan setiap 5 detik
    intervalRef.current = setInterval(() => {
      // Jangan jalankan jika sedang ada pengecekan
      if (isCheckingRef.current) {
        return;
      }

      isCheckingRef.current = true;
      
      // Trigger refetch untuk validasi user
      refetch().finally(() => {
        isCheckingRef.current = false;
      });
    }, 5000); // 5 detik

    // Cleanup interval saat component unmount
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [status, session?.user?.id, refetch]);

  // Handle hasil validasi
  useEffect(() => {
    if (userValidation && !userValidation.exists) {
      handleUserInvalid();
    }
  }, [userValidation]);

  // Cleanup saat component unmount
  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  return {
    isValidating: status === "loading",
    userExists: userValidation?.exists ?? true,
    error
  };
}
