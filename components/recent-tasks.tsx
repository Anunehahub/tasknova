import { Card } from '@/components/ui/card'
import { CheckCircle2, Circle, AlertCircle } from 'lucide-react'
import { Badge } from '@/components/ui/badge'

export function RecentTasks() {
  const tasks = [
    {
      id: 1,
      title: 'Implement authentication flow',
      project: 'Web Platform',
      assignee: 'Sarah',
      status: 'completed',
      priority: 'high',
    },
    {
      id: 2,
      title: 'Design mobile layouts',
      project: 'Mobile App',
      assignee: 'Mike',
      status: 'in-progress',
      priority: 'high',
    },
    {
      id: 3,
      title: 'Write API documentation',
      project: 'Backend',
      assignee: 'Alex',
      status: 'overdue',
      priority: 'medium',
    },
    {
      id: 4,
      title: 'Code review - Pull request #234',
      project: 'Web Platform',
      assignee: 'Jordan',
      status: 'in-progress',
      priority: 'medium',
    },
  ]

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle2 className="w-5 h-5 text-emerald-500" />
      case 'overdue':
        return <AlertCircle className="w-5 h-5 text-destructive" />
      default:
        return <Circle className="w-5 h-5 text-primary" />
    }
  }

  return (
    <Card className="bg-card border-border p-6">
      <h3 className="text-lg font-bold text-foreground mb-6">Recent Tasks</h3>

      <div className="space-y-3">
        {tasks.map((task) => (
          <div
            key={task.id}
            className={`flex items-start gap-3 p-4 rounded-lg border transition-all hover:border-primary/50 ${
              task.status === 'overdue'
                ? 'border-destructive/30 bg-destructive/5'
                : 'border-border hover:bg-muted/50'
            }`}
          >
            <div className="mt-0.5">
              {getStatusIcon(task.status)}
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2 mb-2">
                <p
                  className={`font-medium text-sm ${
                    task.status === 'completed' ? 'line-through text-muted-foreground' : 'text-foreground'
                  }`}
                >
                  {task.title}
                </p>
              </div>
              <div className="flex items-center gap-2 flex-wrap">
                <Badge variant="secondary" className="text-xs">
                  {task.project}
                </Badge>
                <span className="text-xs text-muted-foreground">by {task.assignee}</span>
              </div>
            </div>

            <Badge
              className={`text-xs flex-shrink-0 ${
                task.priority === 'high'
                  ? 'bg-destructive/20 text-destructive'
                  : 'bg-primary/20 text-primary'
              }`}
            >
              {task.priority === 'high' ? '🔴' : '🟡'} {task.priority}
            </Badge>
          </div>
        ))}
      </div>
    </Card>
  )
}
