import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { 
  UserPlus, 
  Clock, 
  FileText, 
  Award,
  AlertCircle,
  CheckCircle
} from "lucide-react";

const activities = [
  {
    id: 1,
    type: "hire",
    icon: UserPlus,
    title: "New Employee Onboarded",
    description: "Sarah Johnson joined as Assistant Professor",
    time: "2 hours ago",
    status: "completed",
    user: { name: "Sarah Johnson", initials: "SJ" }
  },
  {
    id: 2,
    type: "review",
    icon: Award,
    title: "Performance Review Submitted",
    description: "Annual review for Dr. Michael Chen",
    time: "4 hours ago",
    status: "pending",
    user: { name: "Michael Chen", initials: "MC" }
  },
  {
    id: 3,
    type: "leave",
    icon: Clock,
    title: "Leave Request Approved",
    description: "2-week sabbatical for Dr. Emily Rodriguez",
    time: "6 hours ago",
    status: "approved",
    user: { name: "Emily Rodriguez", initials: "ER" }
  },
  {
    id: 4,
    type: "document",
    icon: FileText,
    title: "Policy Update Required",
    description: "Title IX training compliance deadline approaching",
    time: "1 day ago",
    status: "urgent",
    user: { name: "System", initials: "SY" }
  },
  {
    id: 5,
    type: "attendance",
    icon: CheckCircle,
    title: "Payroll Processing Complete",
    description: "Monthly payroll for 2,847 employees processed",
    time: "1 day ago",
    status: "completed",
    user: { name: "System", initials: "SY" }
  }
];

const getStatusBadge = (status: string) => {
  switch (status) {
    case "completed":
      return <Badge className="status-active">Completed</Badge>;
    case "pending":
      return <Badge className="status-pending">Pending</Badge>;
    case "approved":
      return <Badge className="status-active">Approved</Badge>;
    case "urgent":
      return <Badge variant="destructive">Urgent</Badge>;
    default:
      return <Badge className="status-inactive">Unknown</Badge>;
  }
};

const getActivityIcon = (type: string, status: string) => {
  const iconClass = status === "urgent" ? "text-destructive" : "text-primary";
  
  switch (type) {
    case "hire":
      return <UserPlus className={`h-4 w-4 ${iconClass}`} />;
    case "review":
      return <Award className={`h-4 w-4 ${iconClass}`} />;
    case "leave":
      return <Clock className={`h-4 w-4 ${iconClass}`} />;
    case "document":
      return status === "urgent" ? <AlertCircle className="h-4 w-4 text-destructive" /> : <FileText className={`h-4 w-4 ${iconClass}`} />;
    case "attendance":
      return <CheckCircle className={`h-4 w-4 ${iconClass}`} />;
    default:
      return <AlertCircle className={`h-4 w-4 ${iconClass}`} />;
  }
};

export function RecentActivity() {
  return (
    <Card className="card-elevated p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold">Recent Activity</h3>
        <Badge variant="secondary" className="text-xs">
          Live Updates
        </Badge>
      </div>
      
      <div className="space-y-4">
        {activities.map((activity) => (
          <div key={activity.id} className="flex items-start space-x-4 p-3 rounded-lg hover:bg-muted/50 transition-colors">
            <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center">
              {getActivityIcon(activity.type, activity.status)}
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h4 className="text-sm font-medium">{activity.title}</h4>
                  <p className="text-sm text-muted-foreground mt-1">{activity.description}</p>
                </div>
                <div className="flex items-center space-x-2 ml-4">
                  {getStatusBadge(activity.status)}
                  <Avatar className="h-6 w-6">
                    <AvatarFallback className="text-xs">{activity.user.initials}</AvatarFallback>
                  </Avatar>
                </div>
              </div>
              <p className="text-xs text-muted-foreground mt-2">{activity.time}</p>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-4 pt-4 border-t border-border">
        <button className="text-sm text-primary hover:text-primary-hover font-medium">
          View all activity →
        </button>
      </div>
    </Card>
  );
}