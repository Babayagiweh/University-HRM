import { Sidebar } from "@/components/layout/Sidebar";
import { Header } from "@/components/layout/Header";
import { StatsCard } from "@/components/dashboard/StatsCard";
import { RecentActivity } from "@/components/dashboard/RecentActivity";
import { QuickActions } from "@/components/dashboard/QuickActions";
import { EmployeeChart } from "@/components/dashboard/EmployeeChart";
import { UpcomingEvents } from "@/components/dashboard/UpcomingEvents";
import { 
  Users, 
  UserPlus, 
  Clock, 
  DollarSign,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Calendar
} from "lucide-react";
import universityHero from "@/assets/university-hero.jpg";

const Dashboard = () => {
  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar */}
      <Sidebar />
      
      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        
        {/* Dashboard Content */}
        <main className="flex-1 overflow-y-auto">
          {/* Hero Section */}
          <div 
            className="relative h-48 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${universityHero})` }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-primary/60" />
            <div className="relative h-full flex items-center px-8">
              <div className="text-white">
                <h1 className="text-3xl font-bold mb-2">Welcome back, John!</h1>
                <p className="text-primary-foreground/90 text-lg">
                  University HRM Dashboard - Managing 2,847 employees across 8 campuses
                </p>
                <div className="flex items-center space-x-6 mt-4 text-sm">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4" />
                    <span>System Status: Operational</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Calendar className="h-4 w-4" />
                    <span>Last Sync: 2 minutes ago</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="p-8">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <StatsCard
                title="Total Employees"
                value="2,847"
                change="+2.3%"
                changeType="positive"
                icon={Users}
                description="Active across all campuses"
              />
              <StatsCard
                title="New Hires This Month"
                value="23"
                change="+12%"
                changeType="positive"
                icon={UserPlus}
                description="15 faculty, 8 staff"
              />
              <StatsCard
                title="Pending Approvals"
                value="47"
                change="-8%"
                changeType="positive"
                icon={Clock}
                description="Reviews and requests"
              />
              <StatsCard
                title="Monthly Payroll"
                value="$24.2M"
                change="+3.1%"
                changeType="positive"
                icon={DollarSign}
                description="December processing"
              />
            </div>

            {/* Main Dashboard Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
              {/* Left Column - Charts */}
              <div className="lg:col-span-2 space-y-8">
                <EmployeeChart />
                <UpcomingEvents />
              </div>
              
              {/* Right Column - Sidebar Content */}
              <div className="space-y-8">
                <QuickActions />
                <RecentActivity />
              </div>
            </div>

            {/* Additional Stats Row */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <StatsCard
                title="Employee Satisfaction"
                value="4.2/5"
                change="+0.3"
                changeType="positive"
                icon={TrendingUp}
                description="Latest survey results"
              />
              <StatsCard
                title="Compliance Issues"
                value="3"
                change="-67%"
                changeType="positive"
                icon={AlertTriangle}
                description="Down from last month"
              />
              <StatsCard
                title="Training Completion"
                value="94.5%"
                change="+5.2%"
                changeType="positive"
                icon={CheckCircle}
                description="Mandatory courses"
              />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;