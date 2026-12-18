import api from "./api";
import { API_ENDPOINTS } from "../constants/api";
import type { NotificationsParams, NotificationsResponse } from "../types/api";

export const notificationsService = {
  getNotifications: async (params: NotificationsParams): Promise<NotificationsResponse> => {
    const { data } = await api.get<NotificationsResponse>(API_ENDPOINTS.NOTIFICATIONS.LIST, {
      params,
    });
    return data;
  },

  markAsRead: async (notificationId: string) => {
    const { data } = await api.patch(API_ENDPOINTS.NOTIFICATIONS.MARK_READ(notificationId));
    return data;
  },

  markAllAsRead: async () => {
    const { data } = await api.patch(API_ENDPOINTS.NOTIFICATIONS.MARK_ALL_READ);
    return data;
  },
};
