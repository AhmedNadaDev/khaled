import { Badge } from "@/components/ui/badge";
import { useUnreadTickets } from "@/hooks/use-unread-tickets";

interface UnreadNotificationProps {
  className?: string;
}

export function UnreadNotification({ className }: UnreadNotificationProps) {
  const { unreadCount, isLoading } = useUnreadTickets();

  if (isLoading) {
    return null;
  }

  if (unreadCount === 0) {
    return null;
  }

  return (
    <Badge 
      variant="destructive" 
      className={`text-xs px-1.5 py-0.5 min-w-[18px] h-[18px] flex items-center justify-center ${className}`}
    >
      {unreadCount > 99 ? '99+' : unreadCount}
    </Badge>
  );
} 