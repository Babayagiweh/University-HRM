import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  UserPlus, 
  FileText, 
  Clock, 
  BarChart3,
  Users,
  Calendar,
  DollarSign,
  Award
} from "lucide-react";

const quickActions = [
  {
    id: "new-employee",
    title: "Add New Employee",
    description: "Onboard a new team member",
    icon: UserPlus,
    variant: "default" as const,
    href: "/employees/new"
  },
  {
    id: "approve-requests",
    title: "Approve Requests",
    description: "12 pending approvals",
    icon: FileText,
    variant: "outline" as const,
    href: "/requests"
  },
  {
    id: "time-tracking",
    title: "Time & Attendance",
    description: "Review timesheets",
    icon: Clock,
    variant: "outline" as const,
    href: "/time-attendance"
  },
  {
    id: "reports",
    title: "Generate Reports",
    description: "Analytics & insights",
    icon: BarChart3,
    variant: "outline" as const,
    href: "/reports"
  }
];

const shortcuts = [
  {
    id: "employee-directory",
    title: "Employee Directory",
    icon: Users,
    count: "2,847"
  },
  {
    id: "upcoming-reviews",
    title: "Upcoming Reviews",
    icon: Award,
    count: "23"
  },
  {
    id: "payroll-schedule",
    title: "Next Payroll",
    icon: DollarSign,
    count: "Dec 15"
  },
  {
    id: "events",
    title: "HR Events",
    icon: Calendar,
    count: "5"
  }
];

export function QuickActions() {
  return (
    <div className="space-y-6">
      {/* Primary Actions */}
      <Card className="card-elevated p-6">
        <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 gap-3">
          {quickActions.map((action) => {
            const Icon = action.icon;
            return (
              <Button
                key={action.id}
                variant={action.variant}
                className="h-auto p-4 justify-start space-x-3"
              >
                <Icon className="h-5 w-5" />
                <div className="text-left">
                  <div className="font-medium">{action.title}</div>
                  <div className="text-sm text-muted-foreground">{action.description}</div>
                </div>
              </Button>
            );
          })}
        </div>
      </Card>

      {/* Quick Stats/Shortcuts */}
      <Card className="card-elevated p-6">
        <h3 className="text-lg font-semibold mb-4">Quick View</h3>
        <div className="space-y-4">
          {shortcuts.map((shortcut) => {
            const Icon = shortcut.icon;
            return (
              <div key={shortcut.id} className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 cursor-pointer transition-colors">
                <div className="flex items-center space-x-3">
                  <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Icon className="h-4 w-4 text-primary" />
                  </div>
                  <span className="font-medium text-sm">{shortcut.title}</span>
                </div>
                <span className="text-sm font-semibold text-primary">{shortcut.count}</span>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}