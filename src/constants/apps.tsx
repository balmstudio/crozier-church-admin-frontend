import membersLogo from "@/assets/icons/navigation/members-management-logo.png";
import branchLogo from "@/assets/icons/navigation/branch-admin-logo1.svg";
import churchLogo from "@/assets/icons/navigation/church-admin-logo.svg";
import sermonsLogo from "@/assets/icons/navigation/sermon-backoffice-logo.svg";

export interface CrozierApp {
  id: string;
  label: string;
  logo: string;
  url: string | undefined;
  current?: boolean;
}

export const CROZIER_APPS: CrozierApp[] = [
  { id: "members", label: "Members Mgmt.", logo: membersLogo, url: import.meta.env.VITE_APP_MEMBERS_URL },
  { id: "branch-admin", label: "Branch Admin", logo: branchLogo, url: import.meta.env.VITE_APP_BRANCH_ADMIN_URL },
  { id: "church-admin", label: "Church Admin", logo: churchLogo, url: import.meta.env.VITE_APP_CHURCH_ADMIN_URL, current: true },
  { id: "sermons", label: "Sermons BackOffice", logo: sermonsLogo, url: import.meta.env.VITE_APP_SERMONS_URL },
];

export function isCurrentApp(app: CrozierApp): boolean {
  if (app.current) return true;
  if (!app.url) return false;
  try {
    return new URL(app.url).origin === window.location.origin;
  } catch {
    return false;
  }
}
