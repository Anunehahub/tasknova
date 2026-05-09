import { Card } from '@/components/ui/card'
import { BarChart3, TrendingUp, Users, Clock } from 'lucide-react'

export default function AnalyticsPage() {
  return (
    <div className="p-8 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Analytics & Reports</h1>
        <p className="text-muted-foreground mt-2">Team performance metrics and insights</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: 'Total Projects', value: '12', icon: BarChart3 },
          { label: 'Active Tasks', value: '48', icon: Clock },
          { label: 'Team Members', value: '24', icon: Users },
          { label: 'Productivity Score', value: '78%', icon: TrendingUp },
        ].map((metric, i) => {
          const Icon = metric.icon
          return (
            <Card key={i} className="bg-card border-border p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground text-sm">{metric.label}</p>
                  <p className="text-3xl font-bold text-foreground mt-2">{metric.value}</p>
                </div>
                <div className="p-3 bg-gradient-to-br from-primary to-accent rounded-lg">
                  <Icon className="w-6 h-6 text-white" />
                </div>
              </div>
            </Card>
          )
        })}
      </div>

      {/* Detailed Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="bg-card border-border p-6">
          <h3 className="text-lg font-bold text-foreground mb-6">Weekly Task Completion</h3>
          <div className="h-64 flex items-end justify-between gap-2">
            {[65, 75, 60, 85, 70, 90, 80].map((height, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-2">
                <div className="w-full bg-gradient-to-t from-primary to-accent rounded-t-lg" style={{ height: `${height * 2}px` }}></div>
                <span className="text-xs text-muted-foreground">{'MTWRFSS'[i]}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card className="bg-card border-border p-6">
          <h3 className="text-lg font-bold text-foreground mb-6">Task Distribution</h3>
          <div className="space-y-4">
            {[
              { label: 'Completed', value: 65, color: 'from-emerald-500 to-emerald-600' },
              { label: 'In Progress', value: 25, color: 'from-blue-500 to-blue-600' },
              { label: 'Overdue', value: 10, color: 'from-red-500 to-red-600' },
            ].map((item, i) => (
              <div key={i}>
                <div className="flex justify-between mb-2">
                  <span className="text-sm text-foreground">{item.label}</span>
                  <span className="text-sm font-bold text-foreground">{item.value}%</span>
                </div>
                <div className="w-full h-2 bg-border rounded-full overflow-hidden">
                  <div
                    className={`h-full bg-gradient-to-r ${item.color}`}
                    style={{ width: `${item.value}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Team Performance */}
      <Card className="bg-card border-border p-6">
        <h3 className="text-lg font-bold text-foreground mb-6">Top Performers</h3>
        <div className="space-y-4">
          {[
            { name: 'Sarah Chen', tasks: 24, efficiency: 95 },
            { name: 'Mike Johnson', tasks: 18, efficiency: 88 },
            { name: 'Alex Rodriguez', tasks: 21, efficiency: 92 },
            { name: 'Jordan Smith', tasks: 16, efficiency: 85 },
          ].map((person, i) => (
            <div key={i} className="flex items-center justify-between p-4 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold text-sm">
                  {person.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <p className="font-semibold text-foreground">{person.name}</p>
                  <p className="text-sm text-muted-foreground">{person.tasks} tasks completed</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-bold text-primary">{person.efficiency}%</p>
                <p className="text-xs text-muted-foreground">Efficiency</p>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
