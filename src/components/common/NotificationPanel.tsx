import { useEffect, useRef, useState } from "react";
import { CheckCheck } from "lucide-react";
import { formatDistanceToNowStrict, parseISO } from "date-fns";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { useNotificationsInfinite } from "@/hooks/notificationHook/useNotificationsInfinite";
import { useUnreadNotificationsCount } from "@/hooks/notificationHook/useUnreadNotificationsCount";
import { useMarkNotificationRead } from "@/hooks/notificationHook/useMarkNotificationRead";
import { useMarkAllNotificationsRead } from "@/hooks/notificationHook/useMarkAllNotificationsRead";
import type { NotificationDoc } from "@/types/api";
import { CROZIERICONS, Icon } from "../icons";

function NotificationRow({
    notification,
    onRead,
}: {
    notification: NotificationDoc;
    onRead: (id: string) => void;
}) {
    const isUnread = !notification.isRead;
    return (
        <button
            type="button"
            onClick={() => {
                if (isUnread) onRead(notification.id);
            }}
            className={`w-full flex items-start gap-3 text-left px-5 py-3.5 transition-colors hover:bg-crozier-surface-primary-tint cursor-pointer ${isUnread ? "bg-crozier-surface-disabled-lightest" : "bg-transparent"
                }`}
        >
            <span
                className={`mt-1.5 size-2 rounded-full shrink-0 ${isUnread ? "bg-crozier-primary-600" : "bg-transparent"
                    }`}
            />
            <div className="min-w-0 flex-1">
                <p
                    className={`text-sm truncate font-metropolis ${isUnread ? "font-semibold text-crozier-text-body-shade" : "font-medium text-crozier-text-body-light"
                        }`}
                >
                    {notification.title}
                </p>
                <p className="text-sm text-crozier-text-body-light line-clamp-2 mt-0.5">{notification.body}</p>
                <p className="text-xs text-crozier-text-disabled mt-1">
                    {formatDistanceToNowStrict(parseISO(notification.createdAt), { addSuffix: true })}
                </p>
            </div>
        </button>
    );
}

function NotificationsPanelContent() {
    const [open, setOpen] = useState(false);
    const sentinelRef = useRef<HTMLDivElement>(null);

    const { data: unreadCount } = useUnreadNotificationsCount();

    const {
        data,
        isLoading,
        fetchNextPage,
        hasNextPage,
        isFetchingNextPage,
    } = useNotificationsInfinite(open);

    const docs = data?.pages.flatMap((p) => p.data.docs) ?? [];

    const { mutate: markAsRead } = useMarkNotificationRead();
    const { mutate: markAllAsRead, isPending: isMarkingAll } = useMarkAllNotificationsRead();

    useEffect(() => {
        const el = sentinelRef.current;
        if (!el) return;
        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0].isIntersecting && hasNextPage && !isFetchingNextPage) {
                    fetchNextPage();
                }
            },
            { threshold: 0.1 }
        );
        observer.observe(el);
        return () => observer.disconnect();
    }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

    return (
        <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger asChild>
                <button
                    type="button"
                    aria-label="Notifications"
                    className="relative text-crozier-icon-accent-light cursor-pointer"
                >
                    <Icon type={CROZIERICONS.Bell} />
                    {Boolean(unreadCount) && (
                        <span className="absolute -top-1 -right-1 min-w-4.5 h-4.5 px-1 rounded-full bg-crozier-icon-accent-light text-crozier-text-action-button text-[10px] font-semibold leading-none flex items-center justify-center">
                            {unreadCount! > 99 ? "99+" : unreadCount}
                        </span>
                    )}
                </button>
            </PopoverTrigger>

            <PopoverContent align="start" className="w-[min(25rem,calc(100vw-2rem))] p-0 rounded-2xl shadow-lg overflow-hidden">
                <div className="flex items-center justify-between px-5 py-4 border-b border-crozier-border-primary-shade-3">
                    <span className="font-metropolis font-semibold text-base text-crozier-text-body-shade">
                        Notifications
                    </span>
                    <button
                        type="button"
                        onClick={() => markAllAsRead()}
                        disabled={!unreadCount || isMarkingAll}
                        className="flex items-center gap-1.5 text-xs font-medium text-crozier-text-action disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                    >
                        <CheckCheck size={14} />
                        {isMarkingAll ? "Marking..." : "Mark all as read"}
                    </button>
                </div>

                <div className="max-h-105 overflow-y-auto divide-y divide-crozier-border-primary-shade-3">
                    {isLoading ? (
                        <div className="py-12 flex items-center justify-center text-sm text-crozier-text-disabled">
                            Loading...
                        </div>
                    ) : docs.length === 0 ? (
                        <div className="py-12 flex flex-col items-center justify-center gap-2 text-crozier-text-disabled">
                            <Icon type={CROZIERICONS.Bell} />
                            <span className="text-sm">You're all caught up.</span>
                        </div>
                    ) : (
                        <>
                            {docs.map((doc) => (
                                <NotificationRow key={doc.id} notification={doc} onRead={markAsRead} />
                            ))}
                            <div ref={sentinelRef} className="py-2">
                                {isFetchingNextPage && (
                                    <p className="text-xs text-crozier-text-disabled text-center py-2">Loading more...</p>
                                )}
                            </div>
                        </>
                    )}
                </div>
            </PopoverContent>
        </Popover>
    );
}

export default NotificationsPanelContent;
