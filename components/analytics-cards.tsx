import { Card } from '@/components/ui/card'
import { CheckCircle2, Clock, AlertCircle, TrendingUp } from 'lucide-react'

export function AnalyticsCards() {
  const cards = [
    {
      label: 'Completed Tasks',
      value: '24',
      change: '+12%',
      icon: CheckCircle2,
      color: 'from-emerald-500 to-emerald-600',
    },
    {
      label: 'In Progress',
      value: '8',
      change: '+3',
      icon: Clock,
      color: 'from-blue-500 to-blue-600',
    },
    {
      label: 'Overdue Tasks',
      value: '2',
      change: '-1',
      icon: AlertCircle,
      color: 'from-red-500 to-red-600',
    },
    {
      label: 'Team Velocity',
      value: '4.2x',
      change: '+0.3x',
      icon: TrendingUp,
      color: 'from-violet-500 to-violet-600',
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {cards.map((card, index) => {
        const Icon = card.icon
        return (
          <Card key={index} className="bg-card border-border p-6">
            <div className="flex items-start justify-between mb-4">
              <div className={`p-3 rounded-lg bg-gradient-to-br ${card.color}`}>
                <Icon className="w-6 h-6 text-white" />
              </div>
              <span className="text-sm font-semibold text-emerald-400">{card.change}</span>
            </div>
            <p className="text-muted-foreground text-sm mb-1">{card.label}</p>
            <p className="text-3xl font-bold text-foreground">{card.value}</p>
          </Card>
        )
      })}
    </div>
  )
}
