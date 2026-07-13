import {
  LayoutGrid,
  Footprints,
  FileUp,
  CalendarRange,
  LineChart,
  Settings,
  type LucideIcon,
} from "lucide-react";

export type NavItem = {
  label: string;
  href: string;
  icon: LucideIcon;
};

export const NAV_ITEMS: NavItem[] = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutGrid },
  { label: "Activities", href: "/activities", icon: Footprints },
  { label: "Import Data", href: "/import", icon: FileUp },
  { label: "Race Planner", href: "/races", icon: CalendarRange },
  { label: "Analytics", href: "/analytics", icon: LineChart },
  { label: "Settings", href: "/settings", icon: Settings },
];
