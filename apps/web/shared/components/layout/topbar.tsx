import { Bell, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { ThemeToggle } from "./theme-toggle";
import { MobileNav } from "./mobile-nav";

export function Topbar({ actions }: { actions?: React.ReactNode }) {
  return (
    <header className="sticky top-0 z-30 flex h-[72px] items-center gap-4 border-b border-border bg-background/80 px-4 backdrop-blur md:px-8">
      <MobileNav />
      <div className="relative w-full max-w-md">
        <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Search activities, routes, or stats..."
          className="rounded-full border-0 bg-input pl-9 shadow-none focus-visible:bg-card"
        />
      </div>
      <div className="ml-auto flex items-center gap-1">
        <Button variant="ghost" size="icon" aria-label="Notifications">
          <Bell className="size-5" />
        </Button>
        <ThemeToggle />
        {actions && (
          <>
            <Separator orientation="vertical" className="mx-2 h-6!" />
            {actions}
          </>
        )}
      </div>
    </header>
  );
}
