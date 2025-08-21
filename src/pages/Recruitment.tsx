import { useState } from "react";
import { Sidebar } from "@/components/layout/Sidebar";
import { Header } from "@/components/layout/Header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { DataTable } from "@/components/tables/DataTable";
import { WorkflowStepper } from "@/components/workflow/WorkflowStepper";
import { 
  UserPlus, 
  Users, 
  FileText, 
  Clock, 
  CheckSquare,
  CheckCircle,
  XCircle,
  Search,
  Plus,
  Eye,
  Edit,
  Filter,
  Calendar,
  Briefcase,
  GraduationCap,
  TrendingUp,
  Send,
  Target
} from "lucide-react";

// Sample data
const openPositions = [
  {
    id: "REQ001",
    title: "Associate Professor - Computer Science",
    department: "Computer Science",
    type: "Faculty",
    status: "Active",
    applicants: 47,
    posted: "2024-01-15",
    deadline: "2024-03-15",
    budget: "$85,000 - $95,000"
  },
  {
    id: "REQ002", 
    title: "Research Scientist - Biology",
    department: "Biology", 
    type: "Research Staff",
    status: "In Review",
    applicants: 23,
    posted: "2024-01-20",
    deadline: "2024-02-28",
    budget: "$70,000 - $80,000"
  },
  {
    id: "REQ003",
    title: "Academic Advisor",
    department: "Student Services",
    type: "Staff",
    status: "Active", 
    applicants: 31,
    posted: "2024-01-25",
    deadline: "2024-03-01",
    budget: "$45,000 - $55,000"
  }
];

const recentApplications = [
  {
    id: "APP001",
    candidateName: "Dr. Maria Garcia",
    position: "Associate Professor - Computer Science",
    appliedDate: "2024-01-28",
    status: "Under Review",
    stage: "Initial Review",
    score: 8.5
  },
  {
    id: "APP002",
    candidateName: "John Smith",
    position: "Research Scientist - Biology", 
    appliedDate: "2024-01-27",
    status: "Interview Scheduled",
    stage: "First Interview",
    score: 7.8
  },
  {
    id: "APP003",
    candidateName: "Sarah Lee",
    position: "Academic Advisor",
    appliedDate: "2024-01-26", 
    status: "Reference Check",
    stage: "Background Check",
    score: 9.2
  }
];

// Sample recruitment data
const jobPostings = [
  {
    id: "JOB001",
    title: "Associate Professor - Computer Science",
    department: "Computer Science",
    type: "Faculty",
    status: "Active",
    applications: 47,
    posted: "2024-01-15",
    deadline: "2024-03-15",
    hiringManager: "Dr. Smith"
  },
  {
    id: "JOB002",
    title: "Research Scientist - Biology Lab",
    department: "Biology",
    type: "Research Staff",
    status: "In Review",
    applications: 23,
    posted: "2024-01-20",
    deadline: "2024-02-28",
    hiringManager: "Dr. Johnson"
  },
  {
    id: "JOB003",
    title: "Academic Advisor",
    department: "Student Services",
    type: "Staff",
    status: "Closed",
    applications: 89,
    posted: "2023-12-01",
    deadline: "2024-01-31",
    hiringManager: "Lisa Chen"
  }
];

const candidates = [
  {
    id: "CAND001",
    name: "Dr. Michael Thompson",
    position: "Associate Professor - Computer Science",
    status: "Interview Scheduled",
    experience: "8 years",
    education: "PhD Computer Science",
    appliedDate: "2024-01-18",
    nextStep: "Technical Interview",
    score: 85
  },
  {
    id: "CAND002",
    name: "Sarah Martinez",
    position: "Research Scientist - Biology Lab",
    status: "Under Review",
    experience: "5 years",
    education: "PhD Biology",
    appliedDate: "2024-01-22",
    nextStep: "Reference Check",
    score: 78
  },
  {
    id: "CAND003",
    name: "James Wilson",
    position: "Academic Advisor",
    status: "Offer Extended",
    experience: "6 years",
    education: "MS Education",
    appliedDate: "2024-01-10",
    nextStep: "Awaiting Response",
    score: 92
  }
];

const workflowSteps = [
  {
    id: "1",
    title: "Application Received",
    status: "completed" as const,
    completedDate: "2024-01-18"
  },
  {
    id: "2", 
    title: "Initial Screening",
    status: "completed" as const,
    assignee: "HR Team",
    completedDate: "2024-01-20"
  },
  {
    id: "3",
    title: "Department Review", 
    status: "in-progress" as const,
    assignee: "Dr. Smith",
    dueDate: "2024-02-01"
  },
  {
    id: "4",
    title: "Interview Process",
    status: "pending" as const,
    assignee: "Hiring Committee"
  },
  {
    id: "5",
    title: "Reference Check",
    status: "pending" as const,
    assignee: "HR Team"
  },
  {
    id: "6",
    title: "Offer Decision",
    status: "pending" as const,
    assignee: "Department Head"
  }
];

const Recruitment = () => {
  const [activeTab, setActiveTab] = useState("positions");
  const [selectedJob, setSelectedJob] = useState<any>(null);
  const [selectedCandidate, setSelectedCandidate] = useState<any>(null);

  const getStatusBadge = (status: string) => {
    const statusLower = status.toLowerCase();
    if (statusLower === "active") return "status-active";
    if (statusLower === "in review") return "status-pending";
    if (statusLower === "under review") return "status-pending";
    if (statusLower === "interview scheduled") return "status-active";
    if (statusLower === "reference check") return "status-pending";
    if (statusLower === "offer extended") return "status-success";
    if (statusLower === "closed") return "status-inactive";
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
              <h1 className="text-3xl font-bold">Recruitment & Hiring</h1>
              <p className="text-muted-foreground mt-2">
                Manage job postings, applications, and hiring processes
              </p>
            </div>
            
            <div className="flex items-center space-x-3">
              <Button variant="outline" className="gap-2">
                <FileText className="h-4 w-4" />
                Reports
              </Button>
              
              <Button className="gap-2">
                <UserPlus className="h-4 w-4" />
                Create Position
              </Button>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card className="card-elevated">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Open Positions</p>
                    <p className="text-3xl font-bold">12</p>
                  </div>
                  <Briefcase className="h-8 w-8 text-primary" />
                </div>
                <p className="text-xs text-success mt-2">+3 this month</p>
              </CardContent>
            </Card>

            <Card className="card-elevated">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Total Applications</p>
                    <p className="text-3xl font-bold">247</p>
                  </div>
                  <Users className="h-8 w-8 text-accent" />
                </div>
                <p className="text-xs text-success mt-2">+31 this week</p>
              </CardContent>
            </Card>

            <Card className="card-elevated">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">In Progress</p>
                    <p className="text-3xl font-bold">18</p>
                  </div>
                  <Clock className="h-8 w-8 text-warning" />
                </div>
                <p className="text-xs text-muted-foreground mt-2">7% completion rate</p>
              </CardContent>
            </Card>

            <Card className="card-elevated">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Hired This Month</p>
                    <p className="text-3xl font-bold">5</p>
                  </div>
                  <CheckCircle className="h-8 w-8 text-success" />
                </div>
                <p className="text-xs text-success mt-2">20% success rate</p>
              </CardContent>
            </Card>
          </div>

          {/* Main Content Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="positions">Open Positions</TabsTrigger>
              <TabsTrigger value="applications">Applications</TabsTrigger>
              <TabsTrigger value="pipeline">Hiring Pipeline</TabsTrigger>
            </TabsList>

            {/* Open Positions Tab */}
            <TabsContent value="positions" className="space-y-6">
              <Card className="card-elevated">
                <CardHeader>
                  <CardTitle>Active Job Postings</CardTitle>
                  <CardDescription>Currently open positions across all departments</CardDescription>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Position</TableHead>
                        <TableHead>Department</TableHead>
                        <TableHead>Type</TableHead>
                        <TableHead>Applications</TableHead>
                        <TableHead>Deadline</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {openPositions.map((position) => (
                        <TableRow key={position.id}>
                          <TableCell>
                            <div>
                              <p className="font-medium">{position.title}</p>
                              <p className="text-sm text-muted-foreground">{position.id}</p>
                            </div>
                          </TableCell>
                          <TableCell>{position.department}</TableCell>
                          <TableCell>
                            <Badge variant="secondary">{position.type}</Badge>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center space-x-2">
                              <Users className="h-4 w-4 text-muted-foreground" />
                              <span>{position.applicants}</span>
                            </div>
                          </TableCell>
                          <TableCell>{position.deadline}</TableCell>
                          <TableCell>
                            <Badge className={getStatusBadge(position.status)}>{position.status}</Badge>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center space-x-2">
                              <Button variant="ghost" size="sm">
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="sm">
                                <Send className="h-4 w-4" />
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

            {/* Applications Tab */}
            <TabsContent value="applications" className="space-y-6">
              <Card className="card-elevated">
                <CardHeader>
                  <CardTitle>Recent Applications</CardTitle>
                  <CardDescription>Latest candidate applications requiring review</CardDescription>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Candidate</TableHead>
                        <TableHead>Position</TableHead>
                        <TableHead>Applied Date</TableHead>
                        <TableHead>Current Stage</TableHead>
                        <TableHead>Score</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {recentApplications.map((application) => (
                        <TableRow key={application.id}>
                          <TableCell>
                            <div className="flex items-center space-x-3">
                              <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                                <span className="text-sm font-medium text-primary">
                                  {application.candidateName.split(' ').map(n => n[0]).join('')}
                                </span>
                              </div>
                              <div>
                                <p className="font-medium">{application.candidateName}</p>
                                <p className="text-sm text-muted-foreground">{application.id}</p>
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <p className="text-sm">{application.position}</p>
                          </TableCell>
                          <TableCell>{application.appliedDate}</TableCell>
                          <TableCell>
                            <Badge variant="outline">{application.stage}</Badge>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center space-x-2">
                              <div className="w-16 bg-muted rounded-full h-2">
                                <div 
                                  className="bg-primary h-2 rounded-full" 
                                  style={{ width: `${(application.score / 10) * 100}%` }}
                                />
                              </div>
                              <span className="text-sm font-medium">{application.score}/10</span>
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge className={getStatusBadge(application.status)}>{application.status}</Badge>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center space-x-2">
                              <Button variant="ghost" size="sm">
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="sm">
                                <CheckCircle className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="sm">
                                <XCircle className="h-4 w-4" />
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

            {/* Hiring Pipeline Tab */}
            <TabsContent value="pipeline" className="space-y-6">
              {/* Hiring Funnel */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="card-elevated">
                  <CardHeader>
                    <CardTitle>Hiring Funnel</CardTitle>
                    <CardDescription>Current month progress</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">Applications Received</span>
                        <span className="text-sm font-medium">247</span>
                      </div>
                      <Progress value={100} className="h-2" />
                    </div>
                    
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">Initial Screening</span>
                        <span className="text-sm font-medium">89 (36%)</span>
                      </div>
                      <Progress value={36} className="h-2" />
                    </div>
                    
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">First Interview</span>
                        <span className="text-sm font-medium">34 (14%)</span>
                      </div>
                      <Progress value={14} className="h-2" />
                    </div>
                    
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">Final Interview</span>
                        <span className="text-sm font-medium">12 (5%)</span>
                      </div>
                      <Progress value={5} className="h-2" />
                    </div>
                    
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">Offers Extended</span>
                        <span className="text-sm font-medium">8 (3%)</span>
                      </div>
                      <Progress value={3} className="h-2" />
                    </div>
                    
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">Hired</span>
                        <span className="text-sm font-medium">5 (2%)</span>
                      </div>
                      <Progress value={2} className="h-2" />
                    </div>
                  </CardContent>
                </Card>

                <Card className="card-elevated">
                  <CardHeader>
                    <CardTitle>Time to Hire Metrics</CardTitle>
                    <CardDescription>Average days by position type</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="flex items-center justify-between p-4 bg-muted/30 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <Target className="h-5 w-5 text-primary" />
                        <div>
                          <p className="font-medium">Faculty Positions</p>
                          <p className="text-sm text-muted-foreground">Associate/Full Professor</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold">87</p>
                        <p className="text-sm text-muted-foreground">days avg</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between p-4 bg-muted/30 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <Target className="h-5 w-5 text-accent" />
                        <div>
                          <p className="font-medium">Staff Positions</p>
                          <p className="text-sm text-muted-foreground">Administrative/Support</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold">42</p>
                        <p className="text-sm text-muted-foreground">days avg</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between p-4 bg-muted/30 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <Target className="h-5 w-5 text-success" />
                        <div>
                          <p className="font-medium">Research Staff</p>
                          <p className="text-sm text-muted-foreground">Scientists/Postdocs</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold">28</p>
                        <p className="text-sm text-muted-foreground">days avg</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </div>
  );
};

export default Recruitment;