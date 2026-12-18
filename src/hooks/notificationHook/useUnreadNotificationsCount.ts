import { useQuery } from "@tanstack/react-query";
import { notificationsService } from "../../services/notifications.service";

export const useUnreadNotificationsCount = () =>
  useQuery({
    queryKey: ["notifications-unread-count"],
    queryFn: () => notificationsService.getNotifications({ pageNumber: 1, limit: 1 }),
    select: (data) => data.data.unread,
    refetchInterval: 60_000,
  });
