"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Footprints } from "lucide-react";
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { NAV_ITEMS } from "@/shared/config/nav";

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden lg:flex fixed inset-y-0 left-0 z-40 w-[260px] flex-col border-r border-sidebar-border bg-sidebar">
      <div className="flex items-center gap-3 px-6 pt-6 pb-8">
        <div className="flex size-10 items-center justify-center rounded-lg bg-[#7bcb8e]">
          <Footprints className="size-5 text-[#00210c]" />
        </div>
        <div>
          <p className="text-base font-bold text-sidebar-foreground">
            Running Tracking
          </p>
          <p className="text-[10px] font-medium uppercase tracking-[0.15em] text-muted-foreground">
            Elite Performance
          </p>
        </div>
      </div>

      <nav className="flex-1 space-y-1 py-2">
        {NAV_ITEMS.map((item) => {
          const active = pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "relative flex items-center gap-3 px-6 py-3 text-sm font-medium transition-colors",
                active
                  ? "bg-sidebar-accent text-sidebar-accent-foreground"
                  : "text-muted-foreground hover:bg-sidebar-accent/60 hover:text-sidebar-foreground",
              )}
            >
              {active && (
                <span
                  className="absolute inset-y-0 left-0 w-1 bg-sidebar-primary"
                  aria-hidden
                />
              )}
              <item.icon className="size-4.5" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="p-4">
        <div className="flex items-center gap-3 rounded-lg bg-sidebar-accent p-3">
          <Avatar>
            <AvatarFallback>AT</AvatarFallback>
          </Avatar>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-sidebar-foreground">
              Alex Thompson
            </p>
            <p className="truncate text-xs text-muted-foreground">
              Pro Marathoner
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}
