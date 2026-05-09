import { Card } from '@/components/ui/card'
import { Flame } from 'lucide-react'

export function ProductivityScore() {
  const score = 78
  const maxScore = 100

  return (
    <Card className="bg-card border-border p-8">
      <div className="flex items-start justify-between mb-8">
        <div>
          <h3 className="text-xl font-bold text-foreground">Team Productivity Score</h3>
          <p className="text-muted-foreground text-sm mt-1">This week&apos;s performance metrics</p>
        </div>
        <Flame className="w-6 h-6 text-orange-500" />
      </div>

      {/* Score Display */}
      <div className="flex items-center gap-8 mb-8">
        <div className="relative w-32 h-32">
          <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 120 120">
            {/* Background circle */}
            <circle
              cx="60"
              cy="60"
              r="54"
              fill="none"
              stroke="currentColor"
              strokeWidth="8"
              className="text-border"
            />
            {/* Progress circle */}
            <circle
              cx="60"
              cy="60"
              r="54"
              fill="none"
              stroke="url(#gradient)"
              strokeWidth="8"
              strokeDasharray={`${(score / maxScore) * (54 * 2 * Math.PI)} ${54 * 2 * Math.PI}`}
              strokeLinecap="round"
            />
            <defs>
              <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" style={{ stopColor: '#a855f7' }} />
                <stop offset="100%" style={{ stopColor: '#ec4899' }} />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <p className="text-4xl font-bold text-foreground">{score}</p>
              <p className="text-xs text-muted-foreground">/ {maxScore}</p>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="space-y-4">
          <div>
            <p className="text-sm text-muted-foreground mb-1">On-time Delivery</p>
            <p className="text-2xl font-bold text-foreground">92%</p>
            <div className="w-32 h-2 bg-border rounded-full mt-2 overflow-hidden">
              <div className="h-full bg-gradient-to-r from-primary to-accent" style={{ width: '92%' }}></div>
            </div>
          </div>
          <div>
            <p className="text-sm text-muted-foreground mb-1">Task Completion</p>
            <p className="text-2xl font-bold text-foreground">78%</p>
            <div className="w-32 h-2 bg-border rounded-full mt-2 overflow-hidden">
              <div className="h-full bg-gradient-to-r from-secondary to-primary" style={{ width: '78%' }}></div>
            </div>
          </div>
        </div>
      </div>

      {/* Daily Breakdown */}
      <div className="pt-8 border-t border-border">
        <p className="text-sm font-semibold text-foreground mb-4">Daily Score</p>
        <div className="grid grid-cols-7 gap-2">
          {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, i) => (
            <div key={day} className="text-center">
              <p className="text-xs text-muted-foreground mb-2">{day}</p>
              <div className="h-12 bg-border rounded-lg relative overflow-hidden">
                <div
                  className="h-full bg-gradient-to-t from-primary to-accent"
                  style={{ height: `${60 + Math.random() * 40}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Card>
  )
}
