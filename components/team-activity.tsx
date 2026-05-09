import { Card } from '@/components/ui/card'
import { Users, CheckCircle2, MessageSquare, GitCommit } from 'lucide-react'

export function TeamActivity() {
  const activities = [
    {
      user: 'Sarah Chen',
      action: 'completed task',
      target: 'Implement authentication',
      time: '2 hours ago',
      icon: CheckCircle2,
    },
    {
      user: 'Mike Johnson',
      action: 'commented on',
      target: 'Design Review - Mobile App',
      time: '4 hours ago',
      icon: MessageSquare,
    },
    {
      user: 'Alex Rodriguez',
      action: 'pushed code to',
      target: 'main branch',
      time: '5 hours ago',
      icon: GitCommit,
    },
    {
      user: 'Jordan Smith',
      action: 'completed task',
      target: 'API Documentation',
      time: '6 hours ago',
      icon: CheckCircle2,
    },
  ]

  return (
    <Card className="bg-card border-border p-6">
      <div className="flex items-center gap-2 mb-6">
        <Users className="w-5 h-5 text-primary" />
        <h3 className="text-lg font-bold text-foreground">Team Activity</h3>
      </div>

      <div className="space-y-4">
        {activities.map((activity, index) => {
          const Icon = activity.icon
          return (
            <div key={index} className="flex items-start gap-3 pb-4 border-b border-border last:border-0 last:pb-0">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center flex-shrink-0 text-white text-sm font-bold">
                {activity.user.split(' ')[0][0]}{activity.user.split(' ')[1][0]}
              </div>

              <div className="flex-1 min-w-0">
                <p className="text-sm text-foreground">
                  <span className="font-semibold">{activity.user}</span>
                  <span className="text-muted-foreground"> {activity.action} </span>
                  <span className="font-medium text-primary">{activity.target}</span>
                </p>
                <p className="text-xs text-muted-foreground mt-1">{activity.time}</p>
              </div>

              <Icon className="w-4 h-4 text-muted-foreground flex-shrink-0 mt-0.5" />
            </div>
          )
        })}
      </div>
    </Card>
  )
}
