import { useState } from "react";
import { Sidebar } from "@/components/layout/Sidebar";
import { Header } from "@/components/layout/Header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { 
  Shield, 
  Heart, 
  Briefcase, 
  GraduationCap, 
  Search,
  Plus,
  Eye,
  Edit,
  Users,
  Calendar,
  DollarSign,
  FileText,
  Clock,
  Check,
  X
} from "lucide-react";

// Sample benefits data
const benefitPlans = [
  {
    id: "HEALTH001",
    name: "University Health Plus",
    type: "Health Insurance",
    provider: "BlueCross BlueShield",
    monthlyPremium: "$285",
    enrollment: 2456,
    status: "Active",
    openEnrollment: "Oct 1 - Oct 31, 2024"
  },
  {
    id: "DENTAL001", 
    name: "Comprehensive Dental",
    type: "Dental Insurance",
    provider: "Delta Dental",
    monthlyPremium: "$45",
    enrollment: 2198,
    status: "Active",
    openEnrollment: "Oct 1 - Oct 31, 2024"
  },
  {
    id: "RETIRE001",
    name: "403(b) Retirement Plan",
    type: "Retirement",
    provider: "TIAA-CREF",
    monthlyPremium: "Varies",
    enrollment: 2087,
    status: "Active",
    openEnrollment: "Year-round"
  },
  {
    id: "TUITION001",
    name: "Tuition Remission",
    type: "Education",
    provider: "University",
    monthlyPremium: "$0",
    enrollment: 743,
    status: "Active",
    openEnrollment: "Before each semester"
  }
];

const enrollmentData = [
  { 
    employeeId: "EMP001", 
    name: "Dr. Sarah Johnson", 
    department: "Computer Science",
    plans: ["HEALTH001", "DENTAL001", "RETIRE001"],
    status: "Enrolled",
    lastUpdated: "2024-01-15"
  },
  { 
    employeeId: "EMP002", 
    name: "Michael Chen", 
    department: "Registrar",
    plans: ["HEALTH001", "RETIRE001"],
    status: "Pending",
    lastUpdated: "2024-01-20"
  },
  { 
    employeeId: "EMP003", 
    name: "Dr. Emily Rodriguez", 
    department: "Biology",
    plans: ["HEALTH001", "DENTAL001", "TUITION001"],
    status: "Enrolled",
    lastUpdated: "2024-01-10"
  }
];

const Benefits = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState("overview");
  const [selectedPlan, setSelectedPlan] = useState<any>(null);

  const filteredPlans = benefitPlans.filter(plan =>
    plan.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    plan.type.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusBadge = (status: string) => {
    if (status === "Active") return "status-active";
    if (status === "Pending") return "status-pending";
    return "status-inactive";
  };

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto p-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold">Benefits Administration</h1>
              <p className="text-muted-foreground mt-2">Manage employee benefits, enrollment, and claims</p>
            </div>
            
            <div className="flex items-center space-x-3">
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="outline" className="gap-2">
                    <Plus className="h-4 w-4" />
                    Add Plan
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl">
                  <DialogHeader>
                    <DialogTitle>Add New Benefit Plan</DialogTitle>
                    <DialogDescription>
                      Create a new benefit plan for university employees.
                    </DialogDescription>
                  </DialogHeader>
                  
                  <div className="grid grid-cols-2 gap-4 py-4">
                    <div className="space-y-2">
                      <Label htmlFor="planName">Plan Name</Label>
                      <Input id="planName" placeholder="Enter plan name" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="planType">Plan Type</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Select type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="health">Health Insurance</SelectItem>
                          <SelectItem value="dental">Dental Insurance</SelectItem>
                          <SelectItem value="vision">Vision Insurance</SelectItem>
                          <SelectItem value="retirement">Retirement</SelectItem>
                          <SelectItem value="education">Education</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="provider">Provider</Label>
                      <Input id="provider" placeholder="Insurance provider" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="premium">Monthly Premium</Label>
                      <Input id="premium" placeholder="$0.00" />
                    </div>
                  </div>
                  
                  <DialogFooter>
                    <Button variant="outline">Cancel</Button>
                    <Button>Create Plan</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
              
              <Dialog>
                <DialogTrigger asChild>
                  <Button className="gap-2">
                    <Shield className="h-4 w-4" />
                    Enroll Employee
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl">
                  <DialogHeader>
                    <DialogTitle>Employee Enrollment</DialogTitle>
                    <DialogDescription>
                      Enroll an employee in benefit plans.
                    </DialogDescription>
                  </DialogHeader>
                  
                  <div className="space-y-4 py-4">
                    <div className="space-y-2">
                      <Label htmlFor="employee">Select Employee</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Choose employee" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="emp001">Dr. Sarah Johnson - Computer Science</SelectItem>
                          <SelectItem value="emp002">Michael Chen - Registrar</SelectItem>
                          <SelectItem value="emp003">Dr. Emily Rodriguez - Biology</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div className="space-y-2">
                      <Label>Select Benefit Plans</Label>
                      <div className="space-y-2">
                        {benefitPlans.map((plan) => (
                          <div key={plan.id} className="flex items-center space-x-2">
                            <input type="checkbox" id={plan.id} className="rounded" />
                            <label htmlFor={plan.id} className="text-sm">
                              {plan.name} - {plan.monthlyPremium}/month
                            </label>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                  
                  <DialogFooter>
                    <Button variant="outline">Cancel</Button>
                    <Button>Enroll Employee</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card className="card-elevated">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Health Insurance</CardTitle>
                <Heart className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">2,456</div>
                <p className="text-xs text-muted-foreground">enrolled employees</p>
                <Progress value={86} className="mt-2" />
              </CardContent>
            </Card>
            
            <Card className="card-elevated">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Retirement Plans</CardTitle>
                <Briefcase className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">2,198</div>
                <p className="text-xs text-muted-foreground">active participants</p>
                <Progress value={77} className="mt-2" />
              </CardContent>
            </Card>
            
            <Card className="card-elevated">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Tuition Benefits</CardTitle>
                <GraduationCap className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">743</div>
                <p className="text-xs text-muted-foreground">eligible families</p>
                <Progress value={26} className="mt-2" />
              </CardContent>
            </Card>
            
            <Card className="card-elevated">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Open Enrollment</CardTitle>
                <Shield className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">89%</div>
                <p className="text-xs text-muted-foreground">completion rate</p>
                <Progress value={89} className="mt-2" />
              </CardContent>
            </Card>
          </div>

          {/* Tabs Navigation */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="overview">Benefit Plans</TabsTrigger>
              <TabsTrigger value="enrollment">Enrollments</TabsTrigger>
              <TabsTrigger value="claims">Claims & Usage</TabsTrigger>
            </TabsList>

            {/* Benefit Plans Tab */}
            <TabsContent value="overview" className="space-y-6">
              <Card className="card-elevated">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>Benefit Plans</CardTitle>
                      <CardDescription>Manage all university benefit plans</CardDescription>
                    </div>
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        placeholder="Search plans..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10 w-64"
                      />
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Plan Name</TableHead>
                        <TableHead>Type</TableHead>
                        <TableHead>Provider</TableHead>
                        <TableHead>Premium</TableHead>
                        <TableHead>Enrollment</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredPlans.map((plan) => (
                        <TableRow key={plan.id}>
                          <TableCell className="font-medium">{plan.name}</TableCell>
                          <TableCell>
                            <Badge variant="secondary">{plan.type}</Badge>
                          </TableCell>
                          <TableCell>{plan.provider}</TableCell>
                          <TableCell>{plan.monthlyPremium}</TableCell>
                          <TableCell>{plan.enrollment.toLocaleString()}</TableCell>
                          <TableCell>
                            <Badge className={getStatusBadge(plan.status)}>{plan.status}</Badge>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center space-x-2">
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => setSelectedPlan(plan)}
                              >
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="sm">
                                <Edit className="h-4 w-4" />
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

            {/* Enrollments Tab */}
            <TabsContent value="enrollment" className="space-y-6">
              <Card className="card-elevated">
                <CardHeader>
                  <CardTitle>Employee Enrollments</CardTitle>
                  <CardDescription>View and manage employee benefit enrollments</CardDescription>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Employee</TableHead>
                        <TableHead>Department</TableHead>
                        <TableHead>Enrolled Plans</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Last Updated</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {enrollmentData.map((enrollment) => (
                        <TableRow key={enrollment.employeeId}>
                          <TableCell>
                            <div>
                              <p className="font-medium">{enrollment.name}</p>
                              <p className="text-sm text-muted-foreground">{enrollment.employeeId}</p>
                            </div>
                          </TableCell>
                          <TableCell>{enrollment.department}</TableCell>
                          <TableCell>
                            <div className="flex flex-wrap gap-1">
                              {enrollment.plans.map((planId) => {
                                const plan = benefitPlans.find(p => p.id === planId);
                                return plan ? (
                                  <Badge key={planId} variant="outline" className="text-xs">
                                    {plan.type}
                                  </Badge>
                                ) : null;
                              })}
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge className={getStatusBadge(enrollment.status)}>
                              {enrollment.status}
                            </Badge>
                          </TableCell>
                          <TableCell>{enrollment.lastUpdated}</TableCell>
                          <TableCell>
                            <div className="flex items-center space-x-2">
                              <Button variant="ghost" size="sm">
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="sm">
                                <Edit className="h-4 w-4" />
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

            {/* Claims Tab */}
            <TabsContent value="claims" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="card-elevated">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-muted-foreground">Total Claims</p>
                        <p className="text-2xl font-bold">1,247</p>
                      </div>
                      <FileText className="h-8 w-8 text-primary" />
                    </div>
                    <p className="text-xs text-success mt-2">+8% from last month</p>
                  </CardContent>
                </Card>

                <Card className="card-elevated">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-muted-foreground">Pending Claims</p>
                        <p className="text-2xl font-bold">23</p>
                      </div>
                      <Clock className="h-8 w-8 text-warning" />
                    </div>
                    <p className="text-xs text-muted-foreground mt-2">Avg 3.2 days</p>
                  </CardContent>
                </Card>

                <Card className="card-elevated">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-muted-foreground">Claims Paid</p>
                        <p className="text-2xl font-bold">$2.4M</p>
                      </div>
                      <DollarSign className="h-8 w-8 text-success" />
                    </div>
                    <p className="text-xs text-success mt-2">YTD total</p>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>

          {/* Plan Details Dialog */}
          {selectedPlan && (
            <Dialog open={!!selectedPlan} onOpenChange={() => setSelectedPlan(null)}>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle>{selectedPlan.name}</DialogTitle>
                  <DialogDescription>Plan ID: {selectedPlan.id}</DialogDescription>
                </DialogHeader>
                
                <div className="grid grid-cols-2 gap-6 py-4">
                  <div className="space-y-4">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Plan Type</p>
                      <p>{selectedPlan.type}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Provider</p>
                      <p>{selectedPlan.provider}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Monthly Premium</p>
                      <p className="text-lg font-semibold">{selectedPlan.monthlyPremium}</p>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Enrollment</p>
                      <p className="text-lg font-semibold">{selectedPlan.enrollment.toLocaleString()} employees</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Open Enrollment</p>
                      <p>{selectedPlan.openEnrollment}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Status</p>
                      <Badge className={getStatusBadge(selectedPlan.status)}>
                        {selectedPlan.status}
                      </Badge>
                    </div>
                  </div>
                </div>
                
                <DialogFooter>
                  <Button variant="outline" onClick={() => setSelectedPlan(null)}>
                    Close
                  </Button>
                  <Button>Edit Plan</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          )}
        </main>
      </div>
    </div>
  );
};

export default Benefits;