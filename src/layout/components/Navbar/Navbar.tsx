import { ChevronRight } from "lucide-react";
import { NavLink } from "react-router-dom";
import { useAuthStore } from "@/store/authStore";
import { CROZIER_APPS, isCurrentApp } from "@/constants/apps";
import { CROZIERICONS, Icon } from "@/components/icons";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import type { NavbarProps } from "./Navbar.types";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import NotificationsPanelContent from "@/components/common/NotificationPanel";

const tenantInitials = (name: string) =>
  name.split(" ").filter(Boolean).slice(0, 2).map((word) => word[0]?.toUpperCase()).join("");

const Navbar = ({ breadcrumbs, className }: NavbarProps) => {
  const tenant = useAuthStore((state) => state.tenant);
  const tenantName = tenant?.name ?? "Nil";

  return (
    <header className={cn("flex h-18.5 shrink-0 items-center justify-between bg-crozier-surface-primary px-7", className)}>
      <nav aria-label="Breadcrumb">
        <ol className="flex items-center gap-2">
          {breadcrumbs.map((breadcrumb, index) => {
            const isCurrent = index === breadcrumbs.length - 1;
            return (
              <li key={`${breadcrumb.label}-${index}`} className="flex items-center gap-2">
                {index > 0 && <ChevronRight aria-hidden="true" className="text-crozier-text-disabled opacity-40" size={16} strokeWidth={1.8} />}
                {breadcrumb.path && !isCurrent ? (
                  <NavLink to={breadcrumb.path} className="font-metropolis text-sm font-semibold text-crozier-text-disabled no-underline transition-colors hover:text-crozier-text-body-light">
                    {breadcrumb.label}
                  </NavLink>
                ) : (
                  <span className={cn("font-metropolis text-sm font-semibold", isCurrent ? "text-crozier-text-body" : "text-crozier-text-disabled")} aria-current={isCurrent ? "page" : undefined}>
                    {breadcrumb.label}
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
      <div className="flex items-center gap-5">
        <NotificationsPanelContent />
        <DropdownMenu>
          <DropdownMenuTrigger render={
            <Button variant="ghost" size="icon" className="size-8 min-w-8 rounded-lg bg-transparent p-2 hover:bg-crozier-surface-disabled-lighter" aria-label="Open applications" />
          }>
            <Icon type={CROZIERICONS.AppGrid} className="size-4" />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="center" alignOffset={15} sideOffset={26}
            className="grid w-67 min-w-0 auto-rows-29.25 grid-cols-2 gap-0 overflow-hidden rounded-2xl border-4 border-crozier-surface-primary-tint bg-crozier-surface-primary p-0 shadow-none ring-0">
            {CROZIER_APPS.map((app) => {
              const current = isCurrentApp(app);
              const available = Boolean(app.url && /^https?:\/\//i.test(app.url));
              return (
                <DropdownMenuItem key={app.id} disabled={!current && !available} closeOnClick={!current && available}
                  render={!current && available ? <a href={app.url} target="_blank" rel="noopener noreferrer" /> : undefined}
                  aria-current={current ? "page" : undefined}
                  className={cn("m-2 flex flex-col justify-start gap-3.25 rounded-xl pt-4 text-center text-[13px] leading-4 text-crozier-text-heading hover:bg-crozier-surface-disabled-lighter focus:bg-crozier-surface-disabled-lighter", current && "bg-crozier-surface-primary-tint")}>
                  <img src={app.logo} alt="" className="h-7 w-8 object-contain" />
                  <span className="max-w-20">{app.label}</span>
                </DropdownMenuItem>
              );
            })}
          </DropdownMenuContent>
        </DropdownMenu>
        <div className="flex items-center gap-2 rounded-full">
          <Avatar className="size-7">
            <AvatarImage src={tenant?.logo ?? undefined} alt={tenantName} />
            <AvatarFallback className="bg-crozier-surface-primary-tint text-xs font-semibold text-crozier-text-info">{tenantInitials(tenantName)}</AvatarFallback>
          </Avatar>
          <span className="hidden max-w-[min(20rem,30vw)] truncate font-metropolis text-xl font-semibold text-crozier-text-heading lg:inline">{tenantName}</span>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
