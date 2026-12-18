import type { CurrentUserProfileData } from "@/features/profile/types/profile.types";

export type LoginUser = {
  id: string;
  userId: string;
  tenantId: string;
  email: string;
  firstName: string;
  lastName: string;
  profileImage: string | null;
  registrationDate: string;
  role: string;
  unitId: string | null;
  branchId: string;
  phoneNumber: string | null;
  secondaryPhoneNumber: string | null;
  birthday: string | null;
  weddingAnniversary: string | null;
  gender: string | null;
  relationship: string | null;
};

export type TenantOption = {
  id: string;
  name: string;
  logo: string | null;
};


export type BranchDetailsResponse = {
  success: boolean;
  status: number;
  message: string;
  data: {
    id: string;
    tenantId: string;
    name: string;
    logo: string | null;
  };
};

export type CurrentUserResponse = {
  success: boolean;
  status: number;
  message: string;
  data: {
    id: string;
    userId: string;
    tenantId: string;
    branchId: string;
    email: string;
    lastSeen: string | null;
    isAccountActivated: boolean;
    isAccountLocked: boolean;
    isInviteAccepted: boolean;
    isAccountDeleted: boolean;
    isTenantSuperAdmin: boolean;
    isTenantAdmin: boolean;
    isBranchSuperAdmin: boolean;
    isBranchAdmin: boolean;
    isLoggedIn: boolean;
    unitId: string | null;
    roleId: string | null;
    role: string;
    status: string;
    completedTaskCount: number;
    createdAt: string;
    updatedAt: string;
    tenant?: TenantOption | null;
    user: CurrentUserProfileData;
  };
  timestamp: string;
};

export type InviteWorkerPayload = {
  email: string;
  role: "Worker" | "Member" | "Admin";
  unitId: string;
};

export type InviteWorkerResponse = {
  success: boolean;
  status: number;
  message: string;
  data: {
    id: string;
    status: string;
    email: string;
    role: string;
    unitId: string;
    dateSent: string;
    branchId: string;
    updatedAt: string;
    createdAt: string;
  };
  timestamp: string;
};


export type NotificationsParams = {
  pageNumber: number;
  limit: number;
};

export type NotificationsResponse = {
  success: boolean;
  status: number;
  message: string;
  data: {
    meta: {
      page: number;
      pageSize: number;
      totalRecord: number;
      totalPages: number;
    };
    unread: number;
    docs: NotificationDoc[];
  };
  timestamp: string;
};
export type NotificationDoc = {
  id: string;
  workerId: string;
  title: string;
  body: string;
  tag: string;
  type: string;
  isRead: boolean;
  route: string;
  createdAt: string;
  updatedAt: string;
};
