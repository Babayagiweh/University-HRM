import { useState } from "react";
import { Sidebar } from "@/components/layout/Sidebar";
import { Header } from "@/components/layout/Header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { DataTable } from "@/components/tables/DataTable";
import { EmployeeForm } from "@/components/forms/EmployeeForm";
import { 
  Users, 
  UserPlus, 
  Search, 
  Filter, 
  Download, 
  Edit, 
  Eye, 
  MoreHorizontal,
  Mail,
  Phone,
  Building,
  Calendar,
  DollarSign
} from "lucide-react";

// Sample employee data
const employees = [
  {
    id: "EMP001",
    name: "Dr. Sarah Johnson",
    email: "sarah.johnson@university.edu",
    phone: "(555) 123-4567",
    department: "Computer Science",
    position: "Associate Professor",
    status: "Active",
    hireDate: "2018-08-15",
    salary: "$95,000",
    type: "Faculty",
    campus: "Main Campus"
  },
  {
    id: "EMP002", 
    name: "Michael Chen",
    email: "michael.chen@university.edu",
    phone: "(555) 234-5678",
    department: "Registrar",
    position: "Academic Advisor",
    status: "Active",
    hireDate: "2020-01-12",
    salary: "$52,000",
    type: "Staff",
    campus: "Main Campus"
  },
  {
    id: "EMP003",
    name: "Dr. Emily Rodriguez",
    email: "emily.rodriguez@university.edu", 
    phone: "(555) 345-6789",
    department: "Biology",
    position: "Research Scientist",
    status: "On Leave",
    hireDate: "2019-03-20",
    salary: "$78,000",
    type: "Research Staff",
    campus: "Science Campus"
  },
  {
    id: "EMP004",
    name: "James Wilson",
    email: "james.wilson@university.edu",
    phone: "(555) 456-7890", 
    department: "Mathematics",
    position: "Graduate Assistant",
    status: "Active",
    hireDate: "2023-08-28",
    salary: "$25,000",
    type: "Graduate Assistant",
    campus: "Main Campus"
  },
  {
    id: "EMP005",
    name: "Lisa Thompson",
    email: "lisa.thompson@university.edu",
    phone: "(555) 567-8901",
    department: "Human Resources",
    position: "HR Manager",
    status: "Active", 
    hireDate: "2016-05-10",
    salary: "$68,000",
    type: "Staff",
    campus: "Main Campus"
  }
];

const Employees = () => {
  const [selectedEmployee, setSelectedEmployee] = useState<any>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [formMode, setFormMode] = useState<"create" | "edit">("create");

  const getStatusBadge = (status: string) => {
    const statusLower = status.toLowerCase();
    if (statusLower === "active") return "status-active";
    if (statusLower === "on leave") return "status-pending";
    return "status-inactive";
  };

  const columns = [
    {
      key: "name",
      label: "Employee",
      sortable: true,
      render: (value: string, row: any) => (
        <div className="flex items-center space-x-3">
          <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
            <span className="text-sm font-medium text-primary">
              {value.split(' ').map((n: string) => n[0]).join('')}
            </span>
          </div>
          <div>
            <p className="font-medium">{value}</p>
            <p className="text-sm text-muted-foreground">{row.email}</p>
          </div>
        </div>
      )
    },
    { key: "department", label: "Department", sortable: true },
    { key: "position", label: "Position", sortable: true },
    {
      key: "type",
      label: "Type",
      render: (value: string) => <Badge variant="secondary">{value}</Badge>
    },
    {
      key: "status",
      label: "Status",
      render: (value: string) => <Badge className={getStatusBadge(value)}>{value}</Badge>
    },
    { key: "hireDate", label: "Hire Date", sortable: true }
  ];

  const filters = [
    {
      key: "status",
      label: "Status",
      options: [
        { value: "active", label: "Active" },
        { value: "on leave", label: "On Leave" },
        { value: "inactive", label: "Inactive" }
      ]
    },
    {
      key: "type",
      label: "Type",
      options: [
        { value: "faculty", label: "Faculty" },
        { value: "staff", label: "Staff" },
        { value: "research staff", label: "Research Staff" },
        { value: "graduate assistant", label: "Graduate Assistant" }
      ]
    }
  ];

  const handleAddEmployee = () => {
    setFormMode("create");
    setSelectedEmployee(null);
    setIsFormOpen(true);
  };

  const handleEditEmployee = (employee: any) => {
    setFormMode("edit");
    setSelectedEmployee(employee);
    setIsFormOpen(true);
  };

  const renderActions = (row: any) => (
    <div className="flex items-center space-x-2">
      <Button
        variant="ghost"
        size="sm"
        onClick={(e) => {
          e.stopPropagation();
          setSelectedEmployee(row);
        }}
      >
        <Eye className="h-4 w-4" />
      </Button>
      <Button 
        variant="ghost" 
        size="sm"
        onClick={(e) => {
          e.stopPropagation();
          handleEditEmployee(row);
        }}
      >
        <Edit className="h-4 w-4" />
      </Button>
      <Button variant="ghost" size="sm">
        <MoreHorizontal className="h-4 w-4" />
      </Button>
    </div>
  );

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        
        <main className="flex-1 overflow-y-auto p-8">
          {/* Page Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold">Employee Management</h1>
              <p className="text-muted-foreground mt-2">
                Manage university employees, faculty, and staff across all campuses
              </p>
            </div>
            
            <div className="flex items-center space-x-3">
              <Button variant="outline" className="gap-2">
                <Download className="h-4 w-4" />
                Export
              </Button>
              
              <Button className="gap-2" onClick={handleAddEmployee}>
                <UserPlus className="h-4 w-4" />
                Add Employee
              </Button>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card className="card-elevated">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Total Employees</p>
                    <p className="text-3xl font-bold">2,847</p>
                  </div>
                  <Users className="h-8 w-8 text-primary" />
                </div>
                <p className="text-xs text-success mt-2">+12 from last month</p>
              </CardContent>
            </Card>

            <Card className="card-elevated">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Faculty</p>
                    <p className="text-3xl font-bold">1,205</p>
                  </div>
                  <Building className="h-8 w-8 text-accent" />
                </div>
                <p className="text-xs text-success mt-2">42% of workforce</p>
              </CardContent>
            </Card>

            <Card className="card-elevated">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">On Leave</p>
                    <p className="text-3xl font-bold">47</p>
                  </div>
                  <Calendar className="h-8 w-8 text-warning" />
                </div>
                <p className="text-xs text-muted-foreground mt-2">1.6% of workforce</p>
              </CardContent>
            </Card>

            <Card className="card-elevated">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Avg Salary</p>
                    <p className="text-3xl font-bold">$67K</p>
                  </div>
                  <DollarSign className="h-8 w-8 text-success" />
                </div>
                <p className="text-xs text-success mt-2">+3.2% YoY</p>
              </CardContent>
            </Card>
          </div>

          {/* Employee Table */}
          <DataTable
            data={employees}
            columns={columns}
            title="Employee Directory"
            description={`University employees across all campuses`}
            searchPlaceholder="Search employees..."
            filters={filters}
            actions={renderActions}
            onRowClick={(employee) => setSelectedEmployee(employee)}
          />

          {/* Employee Form */}
          <EmployeeForm
            open={isFormOpen}
            onOpenChange={setIsFormOpen}
            employee={selectedEmployee}
            mode={formMode}
          />

          {/* Employee Details Dialog */}
          {selectedEmployee && !isFormOpen && (
            <Dialog open={!!selectedEmployee} onOpenChange={() => setSelectedEmployee(null)}>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle>{selectedEmployee.name}</DialogTitle>
                  <DialogDescription>Employee ID: {selectedEmployee.id}</DialogDescription>
                </DialogHeader>
                
                <div className="grid grid-cols-2 gap-6 py-4">
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <Mail className="h-4 w-4 text-muted-foreground" />
                      <span>{selectedEmployee.email}</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Phone className="h-4 w-4 text-muted-foreground" />
                      <span>{selectedEmployee.phone}</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Building className="h-4 w-4 text-muted-foreground" />
                      <span>{selectedEmployee.department}</span>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Position</p>
                      <p>{selectedEmployee.position}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Hire Date</p>
                      <p>{selectedEmployee.hireDate}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Campus</p>
                      <p>{selectedEmployee.campus}</p>
                    </div>
                  </div>
                </div>
                
                <DialogFooter>
                  <Button variant="outline" onClick={() => setSelectedEmployee(null)}>
                    Close
                  </Button>
                  <Button onClick={() => handleEditEmployee(selectedEmployee)}>
                    Edit Employee
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          )}
        </main>
      </div>
    </div>
  );
};

export default Employees;