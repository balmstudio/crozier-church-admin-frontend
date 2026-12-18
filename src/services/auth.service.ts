import { API_ENDPOINTS } from "@/constants/api";
import type {
  BranchDetailsResponse,
  InviteWorkerPayload,
  InviteWorkerResponse,
  CurrentUserResponse,
  LoginUser,
  TenantOption,
} from "../types/api";
import api from "./api";

export type CurrentSession = {
  user: LoginUser;
  tenant: TenantOption | null;
};

const toSession = ({ data }: CurrentUserResponse): CurrentSession => ({
  user: {
    id: data.id,
    userId: data.userId,
    tenantId: data.tenantId,
    email: data.email,
    firstName: data.user.firstName,
    lastName: data.user.lastName,
    profileImage: data.user.profileImage,
    registrationDate: data.createdAt,
    role: data.role,
    unitId: data.unitId,
    branchId: data.branchId,
    phoneNumber: data.user.phoneNumber,
    secondaryPhoneNumber: data.user.secondaryPhoneNumber,
    birthday: data.user.birthday,
    weddingAnniversary: data.user.weddingAnniversary,
    gender: data.user.gender,
    relationship: data.user.relationship,
  },
  tenant: data.tenant ?? null,
});

export const authService = {
   getCurrentUser: async (): Promise<CurrentSession> => {
    const { data } = await api.get<CurrentUserResponse>(API_ENDPOINTS.AUTH.CURRENT_USER);
    const session = toSession(data);
    if (session.tenant) return session;

    try {
      const { data: branch } = await api.get<BranchDetailsResponse>(
        API_ENDPOINTS.BRANCH.FIND(session.user.branchId),
      );
      return {
        ...session,
        tenant: {
          id: branch.data.id,
          name: branch.data.name,
          logo: branch.data.logo,
        },
      };
    } catch {
      return session;
    }
  },

  logout: async () => {
    const { data } = await api.post(API_ENDPOINTS.AUTH.LOGOUT);
    return data;
  },

  inviteWorker: async (payload: InviteWorkerPayload) => {
    const { data } = await api.post<InviteWorkerResponse>(API_ENDPOINTS.AUTH.INVITE, payload);
    return data;
  },
};
