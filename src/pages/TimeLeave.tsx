import { useState } from "react";
import { Sidebar } from "@/components/layout/Sidebar";
import { Header } from "@/components/layout/Header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Calendar } from "@/components/ui/calendar";
import { 
  Clock, 
  Calendar as CalendarIcon, 
  Users, 
  CheckCircle, 
  AlertCircle,
  Plus,
  Download,
  Eye,
  Edit,
  X
} from "lucide-react";

// Sample data
const leaveRequests = [
  {
    id: "LR001",
    employeeName: "Dr. Sarah Johnson",
    department: "Computer Science",
    leaveType: "Vacation",
    startDate: "2024-02-15",
    endDate: "2024-02-22",
    days: 6,
    status: "Pending",
    requestDate: "2024-01-28",
    manager: "Dr. Michael Brown"
  },
  {
    id: "LR002", 
    employeeName: "Emily Rodriguez",
    department: "Biology",
    leaveType: "Sick Leave",
    startDate: "2024-02-05",
    endDate: "2024-02-07",
    days: 3,
    status: "Approved",
    requestDate: "2024-02-04",
    manager: "Dr. Lisa Chen"
  },
  {
    id: "LR003",
    employeeName: "James Wilson", 
    department: "Mathematics",
    leaveType: "Personal",
    startDate: "2024-02-20",
    endDate: "2024-02-20",
    days: 1,
    status: "Denied",
    requestDate: "2024-02-18",
    manager: "Dr. Robert Davis"
  }
];

const timesheetData = [
  {
    id: "TS001",
    employeeName: "Michael Chen",
    department: "Registrar", 
    weekEnding: "2024-02-02",
    regularHours: 40,
    overtimeHours: 5,
    totalHours: 45,
    status: "Submitted",
    manager: "Lisa Thompson"
  },
  {
    id: "TS002",
    employeeName: "Jessica Adams",
    department: "Student Services",
    weekEnding: "2024-02-02", 
    regularHours: 35,
    overtimeHours: 0,
    totalHours: 35,
    status: "Approved",
    manager: "Mark Johnson"
  }
];

const attendanceStats = [
  {
    metric: "Average Hours/Week",
    value: "38.5",
    change: "+2.1",
    trend: "up"
  },
  {
    metric: "Attendance Rate", 
    value: "94.2%",
    change: "+1.8%",
    trend: "up"
  },
  {
    metric: "Leave Utilization",
    value: "68%",
    change: "-5%", 
    trend: "down"
  }
];

const TimeLeave = () => {
  const [activeTab, setActiveTab] = useState("requests");
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());

  const getStatusBadge = (status: string) => {
    const statusLower = status.toLowerCase();
    if (statusLower === "approved") return "status-active";
    if (statusLower === "pending") return "status-pending";
    if (statusLower === "submitted") return "status-pending";
    if (statusLower === "denied") return "status-inactive";
    return "status-inactive";
  };

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        
        <main className="flex-1 overflow-y-auto p-8">
          {/* Page Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold">Time & Leave Management</h1>
              <p className="text-muted-foreground mt-2">
                Manage employee time tracking, leave requests, and attendance
              </p>
            </div>
            
            <div className="flex items-center space-x-3">
              <Button variant="outline" className="gap-2">
                <Download className="h-4 w-4" />
                Export Reports
              </Button>
              
              <Button className="gap-2">
                <Plus className="h-4 w-4" />
                New Request
              </Button>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card className="card-elevated">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Pending Requests</p>
                    <p className="text-3xl font-bold">23</p>
                  </div>
                  <Clock className="h-8 w-8 text-warning" />
                </div>
                <p className="text-xs text-muted-foreground mt-2">Awaiting approval</p>
              </CardContent>
            </Card>

            <Card className="card-elevated">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">This Month</p>
                    <p className="text-3xl font-bold">147</p>
                  </div>
                  <CalendarIcon className="h-8 w-8 text-primary" />
                </div>
                <p className="text-xs text-success mt-2">+12 vs last month</p>
              </CardContent>
            </Card>

            <Card className="card-elevated">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Out Today</p>
                    <p className="text-3xl font-bold">18</p>
                  </div>
                  <Users className="h-8 w-8 text-accent" />
                </div>
                <p className="text-xs text-muted-foreground mt-2">0.6% of workforce</p>
              </CardContent>
            </Card>

            <Card className="card-elevated">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Approval Rate</p>
                    <p className="text-3xl font-bold">89%</p>
                  </div>
                  <CheckCircle className="h-8 w-8 text-success" />
                </div>
                <p className="text-xs text-success mt-2">+3% this quarter</p>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column - Main Content */}
            <div className="lg:col-span-2">
              <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="requests">Leave Requests</TabsTrigger>
                  <TabsTrigger value="timesheets">Timesheets</TabsTrigger>
                  <TabsTrigger value="attendance">Attendance</TabsTrigger>
                </TabsList>

                {/* Leave Requests Tab */}
                <TabsContent value="requests" className="space-y-6">
                  <Card className="card-elevated">
                    <CardHeader>
                      <CardTitle>Recent Leave Requests</CardTitle>
                      <CardDescription>Employee leave requests requiring action</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Employee</TableHead>
                            <TableHead>Leave Type</TableHead>
                            <TableHead>Dates</TableHead>
                            <TableHead>Days</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead>Actions</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {leaveRequests.map((request) => (
                            <TableRow key={request.id}>
                              <TableCell>
                                <div>
                                  <p className="font-medium">{request.employeeName}</p>
                                  <p className="text-sm text-muted-foreground">{request.department}</p>
                                </div>
                              </TableCell>
                              <TableCell>
                                <Badge variant="outline">{request.leaveType}</Badge>
                              </TableCell>
                              <TableCell>
                                <div>
                                  <p className="text-sm">{request.startDate}</p>
                                  <p className="text-xs text-muted-foreground">to {request.endDate}</p>
                                </div>
                              </TableCell>
                              <TableCell>{request.days}</TableCell>
                              <TableCell>
                                <Badge className={getStatusBadge(request.status)}>{request.status}</Badge>
                              </TableCell>
                              <TableCell>
                                <div className="flex items-center space-x-2">
                                  <Button variant="ghost" size="sm">
                                    <Eye className="h-4 w-4" />
                                  </Button>
                                  {request.status === "Pending" && (
                                    <>
                                      <Button variant="ghost" size="sm" className="text-success">
                                        <CheckCircle className="h-4 w-4" />
                                      </Button>
                                      <Button variant="ghost" size="sm" className="text-destructive">
                                        <X className="h-4 w-4" />
                                      </Button>
                                    </>
                                  )}
                                </div>
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </CardContent>
                  </Card>
                </TabsContent>

                {/* Timesheets Tab */}
                <TabsContent value="timesheets" className="space-y-6">
                  <Card className="card-elevated">
                    <CardHeader>
                      <CardTitle>Timesheet Approvals</CardTitle>
                      <CardDescription>Weekly timesheets pending approval</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Employee</TableHead>
                            <TableHead>Week Ending</TableHead>
                            <TableHead>Regular Hours</TableHead>
                            <TableHead>Overtime</TableHead>
                            <TableHead>Total Hours</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead>Actions</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {timesheetData.map((timesheet) => (
                            <TableRow key={timesheet.id}>
                              <TableCell>
                                <div>
                                  <p className="font-medium">{timesheet.employeeName}</p>
                                  <p className="text-sm text-muted-foreground">{timesheet.department}</p>
                                </div>
                              </TableCell>
                              <TableCell>{timesheet.weekEnding}</TableCell>
                              <TableCell>{timesheet.regularHours}</TableCell>
                              <TableCell className={timesheet.overtimeHours > 0 ? "text-warning font-medium" : ""}>
                                {timesheet.overtimeHours}
                              </TableCell>
                              <TableCell className="font-medium">{timesheet.totalHours}</TableCell>
                              <TableCell>
                                <Badge className={getStatusBadge(timesheet.status)}>{timesheet.status}</Badge>
                              </TableCell>
                              <TableCell>
                                <div className="flex items-center space-x-2">
                                  <Button variant="ghost" size="sm">
                                    <Eye className="h-4 w-4" />
                                  </Button>
                                  {timesheet.status === "Submitted" && (
                                    <>
                                      <Button variant="ghost" size="sm" className="text-success">
                                        <CheckCircle className="h-4 w-4" />
                                      </Button>
                                      <Button variant="ghost" size="sm">
                                        <Edit className="h-4 w-4" />
                                      </Button>
                                    </>
                                  )}
                                </div>
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </CardContent>
                  </Card>
                </TabsContent>

                {/* Attendance Tab */}
                <TabsContent value="attendance" className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {attendanceStats.map((stat, index) => (
                      <Card key={index} className="card-elevated">
                        <CardContent className="p-6">
                          <div className="space-y-2">
                            <p className="text-sm font-medium text-muted-foreground">{stat.metric}</p>
                            <p className="text-2xl font-bold">{stat.value}</p>
                            <div className="flex items-center space-x-2">
                              {stat.trend === "up" ? (
                                <div className="flex items-center text-success text-sm">
                                  <CheckCircle className="h-4 w-4 mr-1" />
                                  {stat.change}
                                </div>
                              ) : (
                                <div className="flex items-center text-destructive text-sm">
                                  <AlertCircle className="h-4 w-4 mr-1" />
                                  {stat.change}
                                </div>
                              )}
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>

                  <Card className="card-elevated">
                    <CardHeader>
                      <CardTitle>Attendance Summary</CardTitle>
                      <CardDescription>Department-wise attendance metrics</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between p-4 bg-muted/30 rounded-lg">
                          <div>
                            <p className="font-medium">Computer Science</p>
                            <p className="text-sm text-muted-foreground">127 employees</p>
                          </div>
                          <div className="text-right">
                            <p className="text-2xl font-bold text-success">96.2%</p>
                            <p className="text-sm text-muted-foreground">Attendance rate</p>
                          </div>
                        </div>
                        
                        <div className="flex items-center justify-between p-4 bg-muted/30 rounded-lg">
                          <div>
                            <p className="font-medium">Biology</p>
                            <p className="text-sm text-muted-foreground">89 employees</p>
                          </div>
                          <div className="text-right">
                            <p className="text-2xl font-bold text-success">94.8%</p>
                            <p className="text-sm text-muted-foreground">Attendance rate</p>
                          </div>
                        </div>
                        
                        <div className="flex items-center justify-between p-4 bg-muted/30 rounded-lg">
                          <div>
                            <p className="font-medium">Mathematics</p>
                            <p className="text-sm text-muted-foreground">76 employees</p>
                          </div>
                          <div className="text-right">
                            <p className="text-2xl font-bold text-warning">91.5%</p>
                            <p className="text-sm text-muted-foreground">Attendance rate</p>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </div>

            {/* Right Column - Calendar & Quick Stats */}
            <div className="space-y-6">
              {/* Calendar */}
              <Card className="card-elevated">
                <CardHeader>
                  <CardTitle>Leave Calendar</CardTitle>
                  <CardDescription>View leave schedules</CardDescription>
                </CardHeader>
                <CardContent>
                  <Calendar
                    mode="single"
                    selected={selectedDate}
                    onSelect={setSelectedDate}
                    className="rounded-md border-0"
                  />
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <Card className="card-elevated">
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button className="w-full justify-start gap-2" variant="outline">
                    <Plus className="h-4 w-4" />
                    Submit Leave Request
                  </Button>
                  <Button className="w-full justify-start gap-2" variant="outline">
                    <Clock className="h-4 w-4" />
                    View My Timesheet
                  </Button>
                  <Button className="w-full justify-start gap-2" variant="outline">
                    <CalendarIcon className="h-4 w-4" />
                    Check Leave Balance
                  </Button>
                  <Button className="w-full justify-start gap-2" variant="outline">
                    <Download className="h-4 w-4" />
                    Download Report
                  </Button>
                </CardContent>
              </Card>

              {/* Leave Balances */}
              <Card className="card-elevated">
                <CardHeader>
                  <CardTitle>My Leave Balances</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Vacation</span>
                    <span className="text-sm font-bold">18.5 days</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Sick Leave</span>
                    <span className="text-sm font-bold">12 days</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Personal</span>
                    <span className="text-sm font-bold">3 days</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Comp Time</span>
                    <span className="text-sm font-bold">24 hours</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default TimeLeave;