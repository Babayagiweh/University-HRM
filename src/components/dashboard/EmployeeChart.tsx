import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

const departmentData = [
  { name: "Engineering", employees: 450, change: "+12" },
  { name: "Medicine", employees: 380, change: "+8" },
  { name: "Liberal Arts", employees: 320, change: "-5" },
  { name: "Business", employees: 280, change: "+15" },
  { name: "Sciences", employees: 260, change: "+7" },
  { name: "Education", employees: 180, change: "+3" }
];

const employeeTypeData = [
  { name: "Faculty", value: 1200, color: "hsl(var(--primary))" },
  { name: "Staff", value: 980, color: "hsl(var(--accent))" },
  { name: "Postdocs", value: 420, color: "hsl(var(--success))" },
  { name: "Grad Assistants", value: 380, color: "hsl(var(--warning))" }
];

export function EmployeeChart() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Department Distribution */}
      <Card className="card-elevated p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold">Employees by Department</h3>
          <Badge variant="secondary">This Month</Badge>
        </div>
        
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={departmentData}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis 
              dataKey="name" 
              stroke="hsl(var(--muted-foreground))"
              fontSize={12}
              tickLine={false}
              axisLine={false}
            />
            <YAxis 
              stroke="hsl(var(--muted-foreground))"
              fontSize={12}
              tickLine={false}
              axisLine={false}
            />
            <Bar 
              dataKey="employees" 
              fill="hsl(var(--primary))"
              radius={[4, 4, 0, 0]}
              className="fill-primary"
            />
          </BarChart>
        </ResponsiveContainer>

        <div className="mt-4 space-y-2">
          {departmentData.slice(0, 3).map((dept) => (
            <div key={dept.name} className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">{dept.name}</span>
              <div className="flex items-center space-x-2">
                <span className="font-medium">{dept.employees}</span>
                <Badge 
                  variant={dept.change.startsWith('+') ? 'default' : 'destructive'}
                  className="text-xs"
                >
                  {dept.change}
                </Badge>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Employee Type Distribution */}
      <Card className="card-elevated p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold">Employee Types</h3>
          <Badge variant="secondary">Total: 2,980</Badge>
        </div>
        
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={employeeTypeData}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={120}
              paddingAngle={2}
              dataKey="value"
            >
              {employeeTypeData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>

        <div className="mt-4 grid grid-cols-2 gap-4">
          {employeeTypeData.map((type) => (
            <div key={type.name} className="flex items-center space-x-3">
              <div 
                className="h-3 w-3 rounded-full" 
                style={{ backgroundColor: type.color }}
              />
              <div className="flex-1">
                <div className="text-sm font-medium">{type.name}</div>
                <div className="text-xs text-muted-foreground">{type.value.toLocaleString()}</div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}