import {
  ArrowUpRight,
  BarChart3,
  Check,
  ChevronDown,
  ChevronRight,
  Copy,
  Crown,
  Gift,
  Home,
  LayoutPanelLeft,
  LogOut,
  Menu,
  PanelLeft,
  Plus,
  Settings,
  Users,
  X,
} from "lucide-react";
import type { DashboardIconName } from "@/constants/config";

interface IconProps {
  className?: string;
}

export function NavIcon({
  name,
  className = "w-4 h-4",
}: {
  name: DashboardIconName;
  className?: string;
}) {
  switch (name) {
    case "home":
      return (
        <Home className={className} strokeWidth={1.75} aria-hidden="true" />
      );
    case "page":
      return (
        <LayoutPanelLeft
          className={className}
          strokeWidth={1.75}
          aria-hidden="true"
        />
      );
    case "leads":
      return (
        <Users className={className} strokeWidth={1.75} aria-hidden="true" />
      );
    case "analytics":
      return (
        <BarChart3
          className={className}
          strokeWidth={1.75}
          aria-hidden="true"
        />
      );
    case "settings":
      return (
        <Settings className={className} strokeWidth={1.75} aria-hidden="true" />
      );
  }
}

export function PlusIcon({ className = "w-4 h-4" }: IconProps) {
  return <Plus className={className} strokeWidth={2} aria-hidden="true" />;
}

export function ChevronDownIcon({ className = "w-4 h-4" }: IconProps) {
  return (
    <ChevronDown className={className} strokeWidth={1.75} aria-hidden="true" />
  );
}

export function ChevronRightIcon({ className = "w-4 h-4" }: IconProps) {
  return (
    <ChevronRight className={className} strokeWidth={1.75} aria-hidden="true" />
  );
}

export function ExternalLinkIcon({ className = "w-3.5 h-3.5" }: IconProps) {
  return (
    <ArrowUpRight className={className} strokeWidth={1.75} aria-hidden="true" />
  );
}

export function CopyIcon({ className = "w-3.5 h-3.5" }: IconProps) {
  return <Copy className={className} strokeWidth={1.75} aria-hidden="true" />;
}

export function CheckIcon({ className = "w-3.5 h-3.5" }: IconProps) {
  return <Check className={className} strokeWidth={2} aria-hidden="true" />;
}

export function MenuIcon({ className = "w-5 h-5" }: IconProps) {
  return <Menu className={className} strokeWidth={1.75} aria-hidden="true" />;
}

export function CloseIcon({ className = "w-5 h-5" }: IconProps) {
  return <X className={className} strokeWidth={1.75} aria-hidden="true" />;
}

export function LogoutIcon({ className = "w-4 h-4" }: IconProps) {
  return <LogOut className={className} strokeWidth={1.75} aria-hidden="true" />;
}

export function GiftIcon({ className = "w-3.5 h-3.5" }: IconProps) {
  return <Gift className={className} strokeWidth={1.75} aria-hidden="true" />;
}

export function CrownIcon({ className = "w-4 h-4" }: IconProps) {
  return <Crown className={className} strokeWidth={1.75} aria-hidden="true" />;
}

export function SidebarToggleIcon({ className = "w-4 h-4" }: IconProps) {
  return (
    <PanelLeft className={className} strokeWidth={1.75} aria-hidden="true" />
  );
}
