import { useState } from "react";
import { Sidebar } from "@/components/layout/Sidebar";
import { Header } from "@/components/layout/Header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { 
  DollarSign, 
  Calculator, 
  FileText, 
  AlertTriangle,
  CheckCircle,
  Clock,
  TrendingUp,
  Download,
  Eye,
  Edit,
  Play,
  Pause
} from "lucide-react";

// Sample data
const payrollRuns = [
  {
    id: "PR001",
    period: "January 2024",
    payDate: "2024-01-31",
    employeeCount: 2847,
    grossPay: "$24,250,000",
    netPay: "$18,890,000",
    status: "Completed",
    processedDate: "2024-01-29"
  },
  {
    id: "PR002",
    period: "February 2024", 
    payDate: "2024-02-29",
    employeeCount: 2851,
    grossPay: "$24,380,000",
    netPay: "$18,960,000",
    status: "In Progress",
    processedDate: null
  },
  {
    id: "PR003",
    period: "March 2024",
    payDate: "2024-03-31",
    employeeCount: null,
    grossPay: null,
    netPay: null,
    status: "Scheduled",
    processedDate: null
  }
];

const payrollIssues = [
  {
    id: "PI001",
    employeeName: "Dr. Sarah Johnson",
    department: "Computer Science",
    issue: "Missing Timesheet",
    severity: "High",
    dueDate: "2024-02-15",
    assignedTo: "Lisa Thompson"
  },
  {
    id: "PI002",
    employeeName: "Michael Chen",
    department: "Registrar",
    issue: "Overtime Calculation Error", 
    severity: "Medium",
    dueDate: "2024-02-16",
    assignedTo: "HR Team"
  },
  {
    id: "PI003",
    employeeName: "Emily Rodriguez",
    department: "Biology",
    issue: "Tax Withholding Adjustment",
    severity: "Low",
    dueDate: "2024-02-20",
    assignedTo: "Payroll Team"
  }
];

const compensationData = [
  {
    category: "Faculty",
    count: 1205,
    avgSalary: "$89,500",
    totalCost: "$107,847,500",
    change: "+3.2%"
  },
  {
    category: "Staff",
    count: 980,
    avgSalary: "$54,200",
    totalCost: "$53,116,000", 
    change: "+2.8%"
  },
  {
    category: "Research Staff",
    count: 420,
    avgSalary: "$76,300",
    totalCost: "$32,046,000",
    change: "+4.1%"
  },
  {
    category: "Graduate Assistants",
    count: 380,
    avgSalary: "$28,000",
    totalCost: "$10,640,000",
    change: "+1.5%"
  }
];

const Payroll = () => {
  const [activeTab, setActiveTab] = useState("overview");

  const getStatusBadge = (status: string) => {
    const statusLower = status.toLowerCase();
    if (statusLower === "completed") return "status-active";
    if (statusLower === "in progress") return "status-pending";
    if (statusLower === "scheduled") return "status-inactive";
    return "status-inactive";
  };

  const getSeverityBadge = (severity: string) => {
    const severityLower = severity.toLowerCase();
    if (severityLower === "high") return "destructive";
    if (severityLower === "medium") return "default";
    return "secondary";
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
              <h1 className="text-3xl font-bold">Payroll & Compensation</h1>
              <p className="text-muted-foreground mt-2">
                Manage payroll processing, compensation, and employee pay data
              </p>
            </div>
            
            <div className="flex items-center space-x-3">
              <Button variant="outline" className="gap-2">
                <Download className="h-4 w-4" />
                Export Reports
              </Button>
              
              <Button className="gap-2">
                <Play className="h-4 w-4" />
                Run Payroll
              </Button>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card className="card-elevated">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Monthly Payroll</p>
                    <p className="text-3xl font-bold">$24.2M</p>
                  </div>
                  <DollarSign className="h-8 w-8 text-primary" />
                </div>
                <p className="text-xs text-success mt-2">+3.1% vs last month</p>
              </CardContent>
            </Card>

            <Card className="card-elevated">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Employees Paid</p>
                    <p className="text-3xl font-bold">2,851</p>
                  </div>
                  <CheckCircle className="h-8 w-8 text-success" />
                </div>
                <p className="text-xs text-success mt-2">100% success rate</p>
              </CardContent>
            </Card>

            <Card className="card-elevated">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Pending Issues</p>
                    <p className="text-3xl font-bold">7</p>
                  </div>
                  <AlertTriangle className="h-8 w-8 text-warning" />
                </div>
                <p className="text-xs text-warning mt-2">3 high priority</p>
              </CardContent>
            </Card>

            <Card className="card-elevated">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Avg Processing Time</p>
                    <p className="text-3xl font-bold">2.3hrs</p>
                  </div>
                  <Clock className="h-8 w-8 text-accent" />
                </div>
                <p className="text-xs text-success mt-2">-15min improvement</p>
              </CardContent>
            </Card>
          </div>

          {/* Main Content Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="overview">Payroll Overview</TabsTrigger>
              <TabsTrigger value="runs">Payroll Runs</TabsTrigger>
              <TabsTrigger value="issues">Issues & Exceptions</TabsTrigger>
              <TabsTrigger value="compensation">Compensation Analysis</TabsTrigger>
            </TabsList>

            {/* Payroll Overview Tab */}
            <TabsContent value="overview" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Current Payroll Status */}
                <Card className="card-elevated">
                  <CardHeader>
                    <CardTitle>Current Payroll Status</CardTitle>
                    <CardDescription>February 2024 Processing Progress</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">Time Collection</span>
                        <Badge className="status-active">Complete</Badge>
                      </div>
                      <Progress value={100} className="h-2" />
                    </div>
                    
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">Payroll Calculations</span> 
                        <Badge className="status-pending">In Progress</Badge>
                      </div>
                      <Progress value={75} className="h-2" />
                    </div>
                    
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">Review & Approval</span>
                        <Badge className="status-inactive">Pending</Badge>
                      </div>
                      <Progress value={0} className="h-2" />
                    </div>
                    
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">Direct Deposit</span>
                        <Badge className="status-inactive">Scheduled</Badge>
                      </div>
                      <Progress value={0} className="h-2" />
                    </div>
                  </CardContent>
                </Card>

                {/* Payroll Calendar */}
                <Card className="card-elevated">
                  <CardHeader>
                    <CardTitle>Payroll Calendar</CardTitle>
                    <CardDescription>Upcoming payroll dates and deadlines</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="p-4 bg-muted/30 rounded-lg border-l-4 border-primary">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">February Payroll</p>
                          <p className="text-sm text-muted-foreground">Pay Date: Feb 29, 2024</p>
                        </div>
                        <Badge className="status-pending">Active</Badge>
                      </div>
                    </div>
                    
                    <div className="p-4 bg-muted/30 rounded-lg border-l-4 border-muted">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">March Payroll</p>
                          <p className="text-sm text-muted-foreground">Pay Date: Mar 31, 2024</p>
                        </div>
                        <Badge className="status-inactive">Upcoming</Badge>
                      </div>
                    </div>
                    
                    <div className="p-4 bg-muted/30 rounded-lg border-l-4 border-muted">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">April Payroll</p>
                          <p className="text-sm text-muted-foreground">Pay Date: Apr 30, 2024</p>
                        </div>
                        <Badge className="status-inactive">Scheduled</Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Payroll Runs Tab */}
            <TabsContent value="runs" className="space-y-6">
              <Card className="card-elevated">
                <CardHeader>
                  <CardTitle>Payroll Run History</CardTitle>
                  <CardDescription>Recent and upcoming payroll processing runs</CardDescription>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Period</TableHead>
                        <TableHead>Pay Date</TableHead>
                        <TableHead>Employees</TableHead>
                        <TableHead>Gross Pay</TableHead>
                        <TableHead>Net Pay</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {payrollRuns.map((run) => (
                        <TableRow key={run.id}>
                          <TableCell>
                            <div>
                              <p className="font-medium">{run.period}</p>
                              <p className="text-sm text-muted-foreground">{run.id}</p>
                            </div>
                          </TableCell>
                          <TableCell>{run.payDate}</TableCell>
                          <TableCell>{run.employeeCount?.toLocaleString() || "—"}</TableCell>
                          <TableCell className="font-medium">{run.grossPay || "—"}</TableCell>
                          <TableCell className="font-medium">{run.netPay || "—"}</TableCell>
                          <TableCell>
                            <Badge className={getStatusBadge(run.status)}>{run.status}</Badge>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center space-x-2">
                              <Button variant="ghost" size="sm">
                                <Eye className="h-4 w-4" />
                              </Button>
                              {run.status === "In Progress" && (
                                <Button variant="ghost" size="sm">
                                  <Pause className="h-4 w-4" />
                                </Button>
                              )}
                              {run.status === "Scheduled" && (
                                <Button variant="ghost" size="sm">
                                  <Play className="h-4 w-4" />
                                </Button>
                              )}
                              <Button variant="ghost" size="sm">
                                <Download className="h-4 w-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Issues & Exceptions Tab */}
            <TabsContent value="issues" className="space-y-6">
              <Card className="card-elevated">
                <CardHeader>
                  <CardTitle>Payroll Issues & Exceptions</CardTitle>
                  <CardDescription>Items requiring attention before payroll processing</CardDescription>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Employee</TableHead>
                        <TableHead>Issue</TableHead>
                        <TableHead>Severity</TableHead>
                        <TableHead>Due Date</TableHead>
                        <TableHead>Assigned To</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {payrollIssues.map((issue) => (
                        <TableRow key={issue.id}>
                          <TableCell>
                            <div>
                              <p className="font-medium">{issue.employeeName}</p>
                              <p className="text-sm text-muted-foreground">{issue.department}</p>
                            </div>
                          </TableCell>
                          <TableCell>{issue.issue}</TableCell>
                          <TableCell>
                            <Badge variant={getSeverityBadge(issue.severity)}>{issue.severity}</Badge>
                          </TableCell>
                          <TableCell>{issue.dueDate}</TableCell>
                          <TableCell>{issue.assignedTo}</TableCell>
                          <TableCell>
                            <div className="flex items-center space-x-2">
                              <Button variant="ghost" size="sm">
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="sm">
                                <Edit className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="sm" className="text-success">
                                <CheckCircle className="h-4 w-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Compensation Analysis Tab */}
            <TabsContent value="compensation" className="space-y-6">
              <Card className="card-elevated">
                <CardHeader>
                  <CardTitle>Compensation by Employee Category</CardTitle>
                  <CardDescription>Total compensation costs and trends</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {compensationData.map((comp, index) => (
                      <div key={index} className="p-4 bg-muted/30 rounded-lg">
                        <div className="flex items-center justify-between mb-3">
                          <div>
                            <p className="font-medium text-lg">{comp.category}</p>
                            <p className="text-sm text-muted-foreground">{comp.count.toLocaleString()} employees</p>
                          </div>
                          <div className="flex items-center space-x-2">
                            <TrendingUp className="h-4 w-4 text-success" />
                            <span className="text-sm font-medium text-success">{comp.change}</span>
                          </div>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <p className="text-sm text-muted-foreground">Average Salary</p>
                            <p className="text-xl font-bold">{comp.avgSalary}</p>
                          </div>
                          <div>
                            <p className="text-sm text-muted-foreground">Total Annual Cost</p>
                            <p className="text-xl font-bold">{comp.totalCost}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Pay Equity Analysis */}
              <Card className="card-elevated">
                <CardHeader>
                  <CardTitle>Pay Equity Analysis</CardTitle>
                  <CardDescription>Compensation equity metrics across demographics</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <h4 className="font-semibold">Gender Pay Equity</h4>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-sm">Faculty</span>
                          <div className="flex items-center space-x-2">
                            <span className="text-sm font-medium">98.2%</span>
                            <CheckCircle className="h-4 w-4 text-success" />
                          </div>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm">Staff</span>
                          <div className="flex items-center space-x-2">
                            <span className="text-sm font-medium">96.8%</span>
                            <CheckCircle className="h-4 w-4 text-success" />
                          </div>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm">Research Staff</span>
                          <div className="flex items-center space-x-2">
                            <span className="text-sm font-medium">94.1%</span>
                            <AlertTriangle className="h-4 w-4 text-warning" />
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="space-y-4">
                      <h4 className="font-semibold">Ethnicity Pay Equity</h4>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-sm">Faculty</span>
                          <div className="flex items-center space-x-2">
                            <span className="text-sm font-medium">97.5%</span>
                            <CheckCircle className="h-4 w-4 text-success" />
                          </div>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm">Staff</span>
                          <div className="flex items-center space-x-2">
                            <span className="text-sm font-medium">95.9%</span>
                            <CheckCircle className="h-4 w-4 text-success" />
                          </div>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm">Research Staff</span>
                          <div className="flex items-center space-x-2">
                            <span className="text-sm font-medium">96.3%</span>
                            <CheckCircle className="h-4 w-4 text-success" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </div>
  );
};

export default Payroll;