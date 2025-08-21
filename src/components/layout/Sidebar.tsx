import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { 
  Users, 
  UserPlus, 
  Calendar, 
  DollarSign, 
  Shield, 
  BarChart3, 
  Settings, 
  GraduationCap,
  FileText,
  Award,
  Clock,
  Home
} from "lucide-react";

const navigationItems = [
  { id: "dashboard", label: "Dashboard", icon: Home, path: "/" },
  { id: "employees", label: "Employees", icon: Users, path: "/employees" },
  { id: "recruitment", label: "Recruitment", icon: UserPlus, path: "/recruitment" },
  { id: "performance", label: "Performance", icon: Award, path: "/performance" },
  { id: "time-leave", label: "Time & Leave", icon: Clock, path: "/time-leave" },
  { id: "payroll", label: "Payroll", icon: DollarSign, path: "/payroll" },
  { id: "benefits", label: "Benefits", icon: Shield, path: "/benefits" },
  { id: "learning", label: "Learning", icon: GraduationCap, path: "/learning" },
  { id: "analytics", label: "Analytics", icon: BarChart3, path: "/analytics" },
  { id: "compliance", label: "Compliance", icon: FileText, path: "/compliance" },
  { id: "settings", label: "Settings", icon: Settings, path: "/settings" },
];

interface SidebarProps {
  className?: string;
}

export function Sidebar({ className }: SidebarProps) {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <div className={cn("flex h-full w-64 flex-col bg-card border-r border-border", className)}>
      {/* Header */}
      <div className="flex h-16 items-center px-6 border-b border-border">
        <div className="flex items-center space-x-2">
          <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-primary to-primary-light flex items-center justify-center">
            <GraduationCap className="h-5 w-5 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-lg font-semibold">University HRM</h1>
            <p className="text-xs text-muted-foreground">Enterprise System</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 p-4">
        {navigationItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          
          return (
            <Button
              key={item.id}
              variant={isActive ? "default" : "ghost"}
              className={cn(
                "w-full justify-start gap-3 h-11",
                isActive && "bg-primary text-primary-foreground shadow-sm"
              )}
              onClick={() => navigate(item.path)}
            >
              <Icon className="h-4 w-4" />
              {item.label}
            </Button>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-border">
        <div className="flex items-center space-x-3">
          <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center">
            <span className="text-sm font-medium">JD</span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate">John Doe</p>
            <p className="text-xs text-muted-foreground truncate">HR Administrator</p>
          </div>
        </div>
      </div>
    </div>
  );
}