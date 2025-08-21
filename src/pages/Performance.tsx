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
  Award, 
  TrendingUp, 
  Calendar, 
  FileText, 
  Star,
  Clock,
  Users,
  Target,
  Eye,
  Edit,
  Send,
  CheckCircle,
  AlertCircle
} from "lucide-react";

// Sample data
const upcomingReviews = [
  {
    id: "REV001",
    employeeName: "Dr. Sarah Johnson",
    department: "Computer Science", 
    reviewType: "Annual Review",
    dueDate: "2024-02-15",
    status: "Pending",
    reviewer: "Dr. Michael Brown",
    progress: 25
  },
  {
    id: "REV002",
    employeeName: "Emily Rodriguez",
    department: "Biology",
    reviewType: "Mid-Year Review", 
    dueDate: "2024-02-20",
    status: "In Progress",
    reviewer: "Dr. Lisa Chen",
    progress: 65
  },
  {
    id: "REV003",
    employeeName: "James Wilson",
    department: "Mathematics",
    reviewType: "Probationary Review",
    dueDate: "2024-02-28", 
    status: "Completed",
    reviewer: "Dr. Robert Davis",
    progress: 100
  }
];

const tenureDossiers = [
  {
    id: "TEN001",
    candidateName: "Dr. Maria Garcia",
    department: "Computer Science",
    submittedDate: "2024-01-10",
    status: "Under Review",
    stage: "Department Committee",
    deadline: "2024-04-15"
  },
  {
    id: "TEN002",
    candidateName: "Dr. Alex Kumar", 
    department: "Biology",
    submittedDate: "2024-01-05",
    status: "College Review",
    stage: "College Committee",
    deadline: "2024-05-01"
  }
];

const performanceMetrics = [
  {
    category: "Teaching Excellence",
    score: 4.2,
    target: 4.0,
    trend: "up",
    change: "+0.3"
  },
  {
    category: "Research Output",
    score: 3.8,
    target: 4.0,  
    trend: "down",
    change: "-0.1"
  },
  {
    category: "Service Contribution",
    score: 4.1,
    target: 3.5,
    trend: "up", 
    change: "+0.4"
  },
  {
    category: "Professional Development",
    score: 3.9,
    target: 3.8,
    trend: "up",
    change: "+0.2"
  }
];

const Performance = () => {
  const [activeTab, setActiveTab] = useState("reviews");

  const getStatusBadge = (status: string) => {
    const statusLower = status.toLowerCase();
    if (statusLower === "completed") return "status-active";
    if (statusLower === "in progress") return "status-pending";
    if (statusLower === "under review") return "status-pending";
    if (statusLower === "college review") return "status-pending";
    return "status-inactive";
  };

  const getTrendIcon = (trend: string) => {
    return trend === "up" ? <TrendingUp className="h-4 w-4 text-success" /> : <TrendingUp className="h-4 w-4 text-destructive rotate-180" />;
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
              <h1 className="text-3xl font-bold">Performance Management</h1>
              <p className="text-muted-foreground mt-2">
                Manage performance reviews, tenure processes, and employee development
              </p>
            </div>
            
            <div className="flex items-center space-x-3">
              <Button variant="outline" className="gap-2">
                <FileText className="h-4 w-4" />
                Reports
              </Button>
              
              <Button className="gap-2">
                <Award className="h-4 w-4" />
                New Review
              </Button>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card className="card-elevated">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Due This Month</p>
                    <p className="text-3xl font-bold">47</p>
                  </div>
                  <Calendar className="h-8 w-8 text-primary" />
                </div>
                <p className="text-xs text-warning mt-2">12 overdue</p>
              </CardContent>
            </Card>

            <Card className="card-elevated">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Completed Reviews</p>
                    <p className="text-3xl font-bold">234</p>
                  </div>
                  <CheckCircle className="h-8 w-8 text-success" />
                </div>
                <p className="text-xs text-success mt-2">+18 this month</p>
              </CardContent>
            </Card>

            <Card className="card-elevated">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Tenure Cases</p>
                    <p className="text-3xl font-bold">8</p>
                  </div>
                  <Award className="h-8 w-8 text-accent" />
                </div>
                <p className="text-xs text-muted-foreground mt-2">Active dossiers</p>
              </CardContent>
            </Card>

            <Card className="card-elevated">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Avg Score</p>
                    <p className="text-3xl font-bold">4.1</p>
                  </div>
                  <Star className="h-8 w-8 text-warning" />
                </div>
                <p className="text-xs text-success mt-2">+0.2 vs last year</p>
              </CardContent>
            </Card>
          </div>

          {/* Main Content Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="reviews">Performance Reviews</TabsTrigger>
              <TabsTrigger value="tenure">Tenure & Promotion</TabsTrigger>
              <TabsTrigger value="metrics">Performance Metrics</TabsTrigger>
              <TabsTrigger value="goals">Goal Management</TabsTrigger>
            </TabsList>

            {/* Performance Reviews Tab */}
            <TabsContent value="reviews" className="space-y-6">
              <Card className="card-elevated">
                <CardHeader>
                  <CardTitle>Upcoming Performance Reviews</CardTitle>
                  <CardDescription>Reviews scheduled for the next 30 days</CardDescription>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Employee</TableHead>
                        <TableHead>Department</TableHead>
                        <TableHead>Review Type</TableHead>
                        <TableHead>Due Date</TableHead>
                        <TableHead>Reviewer</TableHead>
                        <TableHead>Progress</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {upcomingReviews.map((review) => (
                        <TableRow key={review.id}>
                          <TableCell>
                            <div className="flex items-center space-x-3">
                              <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                                <span className="text-sm font-medium text-primary">
                                  {review.employeeName.split(' ').map(n => n[0]).join('')}
                                </span>
                              </div>
                              <div>
                                <p className="font-medium">{review.employeeName}</p>
                                <p className="text-sm text-muted-foreground">{review.id}</p>
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>{review.department}</TableCell>
                          <TableCell>
                            <Badge variant="outline">{review.reviewType}</Badge>
                          </TableCell>
                          <TableCell>{review.dueDate}</TableCell>
                          <TableCell>{review.reviewer}</TableCell>
                          <TableCell>
                            <div className="flex items-center space-x-2">
                              <Progress value={review.progress} className="w-16 h-2" />
                              <span className="text-sm text-muted-foreground">{review.progress}%</span>
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge className={getStatusBadge(review.status)}>{review.status}</Badge>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center space-x-2">
                              <Button variant="ghost" size="sm">
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="sm">
                                <Edit className="h-4 w-4" />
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

            {/* Tenure & Promotion Tab */}
            <TabsContent value="tenure" className="space-y-6">
              <Card className="card-elevated">
                <CardHeader>
                  <CardTitle>Active Tenure Dossiers</CardTitle>
                  <CardDescription>Current tenure and promotion cases under review</CardDescription>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Candidate</TableHead>
                        <TableHead>Department</TableHead>
                        <TableHead>Submitted Date</TableHead>
                        <TableHead>Current Stage</TableHead>
                        <TableHead>Deadline</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {tenureDossiers.map((dossier) => (
                        <TableRow key={dossier.id}>
                          <TableCell>
                            <div className="flex items-center space-x-3">
                              <div className="h-8 w-8 rounded-full bg-accent/10 flex items-center justify-center">
                                <span className="text-sm font-medium text-accent">
                                  {dossier.candidateName.split(' ').map(n => n[0]).join('')}
                                </span>
                              </div>
                              <div>
                                <p className="font-medium">{dossier.candidateName}</p>
                                <p className="text-sm text-muted-foreground">{dossier.id}</p>
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>{dossier.department}</TableCell>
                          <TableCell>{dossier.submittedDate}</TableCell>
                          <TableCell>
                            <Badge variant="outline">{dossier.stage}</Badge>
                          </TableCell>
                          <TableCell>{dossier.deadline}</TableCell>
                          <TableCell>
                            <Badge className={getStatusBadge(dossier.status)}>{dossier.status}</Badge>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center space-x-2">
                              <Button variant="ghost" size="sm">
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="sm">
                                <FileText className="h-4 w-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>

              {/* Tenure Process Timeline */}
              <Card className="card-elevated">
                <CardHeader>
                  <CardTitle>Tenure Process Timeline</CardTitle>
                  <CardDescription>Standard timeline for tenure review process</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <div className="flex items-center space-x-4 p-4 bg-muted/30 rounded-lg">
                      <div className="h-10 w-10 rounded-full bg-primary flex items-center justify-center">
                        <span className="text-primary-foreground font-medium">1</span>
                      </div>
                      <div className="flex-1">
                        <p className="font-medium">Dossier Submission</p>
                        <p className="text-sm text-muted-foreground">Candidate submits complete dossier</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium">Month 0</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-4 p-4 bg-muted/30 rounded-lg">
                      <div className="h-10 w-10 rounded-full bg-accent flex items-center justify-center">
                        <span className="text-accent-foreground font-medium">2</span>
                      </div>
                      <div className="flex-1">
                        <p className="font-medium">Department Review</p>
                        <p className="text-sm text-muted-foreground">Department committee evaluation</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium">Months 1-2</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-4 p-4 bg-muted/30 rounded-lg">
                      <div className="h-10 w-10 rounded-full bg-success flex items-center justify-center">
                        <span className="text-success-foreground font-medium">3</span>
                      </div>
                      <div className="flex-1">
                        <p className="font-medium">College Review</p>
                        <p className="text-sm text-muted-foreground">College committee and dean review</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium">Months 3-4</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-4 p-4 bg-muted/30 rounded-lg">
                      <div className="h-10 w-10 rounded-full bg-warning flex items-center justify-center">
                        <span className="text-warning-foreground font-medium">4</span>
                      </div>
                      <div className="flex-1">
                        <p className="font-medium">University Review</p>
                        <p className="text-sm text-muted-foreground">Provost and president final decision</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium">Months 5-6</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Performance Metrics Tab */}
            <TabsContent value="metrics" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {performanceMetrics.map((metric, index) => (
                  <Card key={index} className="card-elevated">
                    <CardHeader className="pb-3">
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-base">{metric.category}</CardTitle>
                        {getTrendIcon(metric.trend)}
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <span className="text-2xl font-bold">{metric.score}</span>
                          <Badge variant={metric.trend === "up" ? "default" : "destructive"}>
                            {metric.change}
                          </Badge>
                        </div>
                        
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span>Current</span>
                            <span>Target: {metric.target}</span>
                          </div>
                          <Progress 
                            value={(metric.score / 5) * 100} 
                            className="h-2"
                          />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Goal Management Tab */}
            <TabsContent value="goals" className="space-y-6">
              <Card className="card-elevated">
                <CardHeader>
                  <CardTitle>University Goals Dashboard</CardTitle>
                  <CardDescription>Track progress on institutional objectives</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <div className="p-4 bg-muted/30 rounded-lg">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center space-x-3">
                          <Target className="h-5 w-5 text-primary" />
                          <div>
                            <p className="font-medium">Faculty Development</p>
                            <p className="text-sm text-muted-foreground">Increase professional development participation</p>
                          </div>
                        </div>
                        <Badge className="status-active">On Track</Badge>
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Progress: 78%</span>
                          <span>Target: 85% by Q2</span>
                        </div>
                        <Progress value={78} className="h-2" />
                      </div>
                    </div>
                    
                    <div className="p-4 bg-muted/30 rounded-lg">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center space-x-3">
                          <Target className="h-5 w-5 text-warning" />
                          <div>
                            <p className="font-medium">Research Excellence</p>
                            <p className="text-sm text-muted-foreground">Improve average research output scores</p>
                          </div>
                        </div>
                        <Badge className="status-pending">At Risk</Badge>
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Progress: 62%</span>
                          <span>Target: 75% by Q2</span>
                        </div>
                        <Progress value={62} className="h-2" />
                      </div>
                    </div>
                    
                    <div className="p-4 bg-muted/30 rounded-lg">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center space-x-3">
                          <Target className="h-5 w-5 text-success" />
                          <div>
                            <p className="font-medium">Student Success</p>
                            <p className="text-sm text-muted-foreground">Maintain high teaching effectiveness ratings</p>
                          </div>
                        </div>
                        <Badge className="status-active">Achieved</Badge>
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Progress: 92%</span>
                          <span>Target: 90% by Q2</span>
                        </div>
                        <Progress value={92} className="h-2" />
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

export default Performance;