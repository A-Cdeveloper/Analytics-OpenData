import { BarChart2, FileText, Home, Settings } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface NavbarRoute {
  icon: LucideIcon;
  label: string;
  href: string;
}

export const navbarRoutes: NavbarRoute[] = [
  { icon: Home, label: "Dashboard", href: "/" },
  { icon: BarChart2, label: "Trends", href: "/trends" },
  { icon: FileText, label: "Reports", href: "/reports" },
  { icon: Settings, label: "Settings", href: "/settings" },
];
