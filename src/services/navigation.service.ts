import { 
  LayoutDashboard, 
  Users, 
  FolderOpen, 
  Network, 
  Target, 
  TrendingUp, 
  History, 
  FileBarChart, 
  BarChart3,
  ShieldCheck,
  Zap,
  Inbox,
  Activity,
  Building,
  Briefcase,
  GraduationCap,
  Award,
  Stethoscope,
  MapPin,
  Settings2,
  Info,
  LucideIcon
} from "lucide-react";
import { UserRole } from "@/types/auth.types";

/**
 * NAVIGATION SERVICE
 * Manages dynamic, permission-aware menus.
 */
export interface NavItem {
  title: string;
  icon: LucideIcon;
  url: string;
  roles?: UserRole[];
  items?: { title: string; url: string; roles?: UserRole[] }[];
}

export class NavigationService {
  static getMainNavigation(): NavItem[] {
    return [
      { title: "Dashboard", icon: LayoutDashboard, url: "/dashboard" },
      { title: "Personnel Master", icon: Users, url: "/employees" },
      { title: "Digital 201 Folder", icon: FolderOpen, url: "/documents" },
      { title: "Organization", icon: Network, url: "/organization" },
      { title: "Performance (SPMS)", icon: Target, url: "/performance" },
      { title: "Talent & Career", icon: TrendingUp, url: "/talent" },
      { title: "Leave & Benefits", icon: History, url: "/leaves" },
      { title: "Intelligence & Reports", icon: FileBarChart, url: "/reports" },
      { title: "Maturity Analytics", icon: BarChart3, url: "/analytics" },
    ];
  }

  static getIntelligenceNavigation(): NavItem[] {
    return [
      { title: "Compliance Hub", icon: ShieldCheck, url: "/compliance" },
      { title: "Rule Orchestration", icon: Zap, url: "/rules", roles: ['Administrator', 'HR_Manager'] },
      { title: "My Task Queue", icon: Inbox, url: "/tasks" },
      { title: "Audit Trail", icon: Activity, url: "/audit", roles: ['Administrator'] },
    ];
  }

  static getMasterDataNavigation(): NavItem[] {
    return [
      {
        title: "Master Data",
        icon: Building,
        url: "#",
        roles: ['Administrator'],
        items: [
          { title: "Offices & Structure", url: "/master-data/offices" },
          { title: "Employment Types", url: "/master-data/employment-types" },
          { title: "Document Categories", url: "/master-data/document-categories" },
          { title: "Education Levels", url: "/master-data/education-levels" },
          { title: "Awards & Recognition", url: "/master-data/award-types" },
          { title: "Medical Types", url: "/master-data/medical-types" },
          { title: "Location Management", url: "/master-data/locations" },
        ]
      }
    ];
  }

  static getAdminNavigation(): NavItem[] {
    return [
      { title: "User Management", icon: Users, url: "/users", roles: ['Administrator'] },
      { title: "System Settings", icon: Settings2, url: "/settings", roles: ['Administrator'] },
      { title: "About System", icon: Info, url: "/about" },
    ];
  }

  /**
   * Filters navigation items based on user role.
   */
  static filterByRole(items: NavItem[], role?: UserRole): NavItem[] {
    if (!role) return [];
    return items.filter(item => {
      if (item.roles && !item.roles.includes(role)) return false;
      return true;
    });
  }
}
