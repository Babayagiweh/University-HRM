import { Check, Clock, AlertCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface WorkflowStep {
  id: string;
  title: string;
  description?: string;
  status: 'pending' | 'in-progress' | 'completed' | 'rejected';
  assignee?: string;
  dueDate?: string;
  completedDate?: string;
}

interface WorkflowStepperProps {
  steps: WorkflowStep[];
  title?: string;
  orientation?: 'horizontal' | 'vertical';
}

export const WorkflowStepper = ({ 
  steps, 
  title,
  orientation = 'vertical' 
}: WorkflowStepperProps) => {
  const getStatusIcon = (status: WorkflowStep['status']) => {
    switch (status) {
      case 'completed':
        return <Check className="h-4 w-4 text-success" />;
      case 'in-progress':
        return <Clock className="h-4 w-4 text-warning" />;
      case 'rejected':
        return <AlertCircle className="h-4 w-4 text-destructive" />;
      default:
        return <div className="h-4 w-4 rounded-full border-2 border-muted-foreground" />;
    }
  };

  const getStatusBadge = (status: WorkflowStep['status']) => {
    switch (status) {
      case 'completed':
        return <Badge className="status-active">Completed</Badge>;
      case 'in-progress':
        return <Badge className="status-pending">In Progress</Badge>;
      case 'rejected':
        return <Badge className="status-inactive">Rejected</Badge>;
      default:
        return <Badge variant="secondary">Pending</Badge>;
    }
  };

  const getStepClassName = (status: WorkflowStep['status'], index: number, isLast: boolean) => {
    const baseClasses = "flex items-start space-x-3";
    if (orientation === 'vertical' && !isLast) {
      return `${baseClasses} pb-8 relative before:absolute before:left-2 before:top-6 before:bottom-0 before:w-0.5 before:bg-border`;
    }
    return baseClasses;
  };

  if (orientation === 'horizontal') {
    return (
      <Card className="card-elevated">
        {title && (
          <CardHeader>
            <CardTitle>{title}</CardTitle>
          </CardHeader>
        )}
        <CardContent>
          <div className="flex items-center justify-between relative">
            {steps.map((step, index) => (
              <div key={step.id} className="flex flex-col items-center space-y-2 flex-1">
                <div className="flex items-center justify-center w-8 h-8 rounded-full bg-background border-2 border-border">
                  {getStatusIcon(step.status)}
                </div>
                <div className="text-center">
                  <p className="text-sm font-medium">{step.title}</p>
                  {getStatusBadge(step.status)}
                </div>
                {index < steps.length - 1 && (
                  <div className="absolute top-4 left-0 right-0 h-0.5 bg-border -z-10" 
                       style={{ 
                         left: `${((index + 1) / steps.length) * 100}%`,
                         right: `${(1 - (index + 1) / steps.length) * 100}%`
                       }} 
                  />
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="card-elevated">
      {title && (
        <CardHeader>
          <CardTitle>{title}</CardTitle>
        </CardHeader>
      )}
      <CardContent>
        <div className="space-y-4">
          {steps.map((step, index) => (
            <div 
              key={step.id} 
              className={getStepClassName(step.status, index, index === steps.length - 1)}
            >
              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-background border-2 border-border z-10">
                {getStatusIcon(step.status)}
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-medium">{step.title}</h4>
                  {getStatusBadge(step.status)}
                </div>
                
                {step.description && (
                  <p className="text-sm text-muted-foreground mt-1">{step.description}</p>
                )}
                
                <div className="flex items-center space-x-4 mt-2 text-xs text-muted-foreground">
                  {step.assignee && (
                    <span>Assigned to: {step.assignee}</span>
                  )}
                  {step.dueDate && step.status !== 'completed' && (
                    <span>Due: {step.dueDate}</span>
                  )}
                  {step.completedDate && step.status === 'completed' && (
                    <span>Completed: {step.completedDate}</span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};