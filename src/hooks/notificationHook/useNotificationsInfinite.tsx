import { useInfiniteQuery } from "@tanstack/react-query";
import { notificationsService } from "../../services/notifications.service";

const LIMIT = 15;

export const useNotificationsInfinite = (enabled: boolean) =>
    useInfiniteQuery({
        queryKey: ["notifications-infinite"],
        queryFn: ({ pageParam }) =>
            notificationsService.getNotifications({ pageNumber: pageParam as number, limit: LIMIT }),
        initialPageParam: 1,
        getNextPageParam: (lastPage) => {
            const { page, totalPages } = lastPage.data.meta;
            return page < totalPages ? page + 1 : undefined;
        },
        enabled,
    });
