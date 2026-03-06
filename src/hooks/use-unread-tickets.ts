import { api } from "@/trpc/react";

export function useUnreadTickets() {
  const { data: unreadCount, isLoading, error } = api.support_ticket.getUnreadTicketsCount.useQuery();

  return {
    unreadCount: unreadCount?.unreadTickets ?? 0,
    isLoading,
    error,
  };
} 