import { Card } from '@/components/ui/card'
import { Calendar, AlertCircle } from 'lucide-react'
import { Badge } from '@/components/ui/badge'

export function UpcomingDeadlines() {
  const deadlines = [
    {
      title: 'Design System Update',
      dueDate: 'Today',
      priority: 'high',
      status: 'overdue',
    },
    {
      title: 'API Integration',
      dueDate: 'Tomorrow',
      priority: 'high',
      status: 'pending',
    },
    {
      title: 'Bug Fixes Review',
      dueDate: 'Mar 15',
      priority: 'medium',
      status: 'pending',
    },
    {
      title: 'Database Migration',
      dueDate: 'Mar 18',
      priority: 'medium',
      status: 'pending',
    },
  ]

  return (
    <Card className="bg-card border-border p-6">
      <div className="flex items-center gap-2 mb-6">
        <Calendar className="w-5 h-5 text-primary" />
        <h3 className="text-lg font-bold text-foreground">Upcoming</h3>
      </div>

      <div className="space-y-3">
        {deadlines.map((deadline, index) => (
          <div key={index} className="flex items-start gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors">
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2">
                <p className="text-sm font-medium text-foreground truncate">{deadline.title}</p>
                {deadline.status === 'overdue' && (
                  <AlertCircle className="w-4 h-4 text-destructive flex-shrink-0" />
                )}
              </div>
              <p className="text-xs text-muted-foreground mt-1">{deadline.dueDate}</p>
            </div>
            <Badge
              variant="outline"
              className={`text-xs flex-shrink-0 ${
                deadline.priority === 'high'
                  ? 'bg-destructive/20 text-destructive border-destructive/20'
                  : 'bg-primary/20 text-primary border-primary/20'
              }`}
            >
              {deadline.priority === 'high' ? 'Urgent' : 'Normal'}
            </Badge>
          </div>
        ))}
      </div>
    </Card>
  )
}
