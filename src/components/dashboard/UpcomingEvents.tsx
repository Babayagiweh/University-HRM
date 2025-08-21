import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Calendar, 
  Clock, 
  MapPin, 
  Users,
  AlertTriangle,
  BookOpen,
  Award,
  Coffee
} from "lucide-react";

const upcomingEvents = [
  {
    id: 1,
    title: "Faculty Performance Reviews",
    description: "Annual review period deadline",
    date: "Dec 15, 2024",
    time: "All Day",
    type: "deadline",
    priority: "high",
    icon: Award,
    attendees: 156,
    location: "Department Offices"
  },
  {
    id: 2,
    title: "Title IX Training Session",
    description: "Mandatory compliance training",
    date: "Dec 18, 2024",
    time: "2:00 PM - 4:00 PM",
    type: "training",
    priority: "urgent",
    icon: BookOpen,
    attendees: 45,
    location: "Conference Room A"
  },
  {
    id: 3,
    title: "Holiday Payroll Processing",
    description: "December bonus and holiday pay",
    date: "Dec 20, 2024",
    time: "9:00 AM",
    type: "payroll",
    priority: "medium",
    icon: Clock,
    attendees: 5,
    location: "HR Office"
  },
  {
    id: 4,
    title: "New Faculty Orientation",
    description: "Spring semester onboarding",
    date: "Jan 8, 2025",
    time: "10:00 AM - 3:00 PM",
    type: "orientation",
    priority: "medium",
    icon: Users,
    attendees: 23,
    location: "Main Auditorium"
  },
  {
    id: 5,
    title: "HR Team Meeting",
    description: "Monthly department sync",
    date: "Jan 10, 2025",
    time: "11:00 AM - 12:00 PM",
    type: "meeting",
    priority: "low",
    icon: Coffee,
    attendees: 12,
    location: "HR Conference Room"
  }
];

const getPriorityBadge = (priority: string) => {
  switch (priority) {
    case "urgent":
      return <Badge variant="destructive">Urgent</Badge>;
    case "high":
      return <Badge className="bg-warning/10 text-warning border-warning/20">High</Badge>;
    case "medium":
      return <Badge variant="secondary">Medium</Badge>;
    case "low":
      return <Badge variant="outline">Low</Badge>;
    default:
      return <Badge variant="outline">Normal</Badge>;
  }
};

const getTypeColor = (type: string) => {
  switch (type) {
    case "deadline":
      return "text-destructive";
    case "training":
      return "text-warning";
    case "payroll":
      return "text-success";
    case "orientation":
      return "text-primary";
    case "meeting":
      return "text-muted-foreground";
    default:
      return "text-primary";
  }
};

export function UpcomingEvents() {
  return (
    <Card className="card-elevated p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold">Upcoming Events</h3>
        <Button variant="outline" size="sm" className="gap-2">
          <Calendar className="h-4 w-4" />
          View Calendar
        </Button>
      </div>
      
      <div className="space-y-4">
        {upcomingEvents.map((event) => {
          const Icon = event.icon;
          return (
            <div key={event.id} className="p-4 rounded-lg border border-border hover:bg-muted/50 transition-colors">
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-3 flex-1">
                  <div className={`h-10 w-10 rounded-lg bg-muted flex items-center justify-center ${getTypeColor(event.type)}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="font-medium">{event.title}</h4>
                        <p className="text-sm text-muted-foreground mt-1">{event.description}</p>
                      </div>
                      {getPriorityBadge(event.priority)}
                    </div>
                    
                    <div className="flex items-center space-x-4 mt-3 text-sm text-muted-foreground">
                      <div className="flex items-center space-x-1">
                        <Calendar className="h-4 w-4" />
                        <span>{event.date}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock className="h-4 w-4" />
                        <span>{event.time}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <MapPin className="h-4 w-4" />
                        <span>{event.location}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Users className="h-4 w-4" />
                        <span>{event.attendees} people</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      
      <div className="mt-6 pt-4 border-t border-border">
        <Button variant="ghost" className="w-full">
          View All Events
        </Button>
      </div>
    </Card>
  );
}