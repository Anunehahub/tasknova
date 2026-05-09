import { AnalyticsCards } from '@/components/analytics-cards'
import { ProductivityScore } from '@/components/productivity-score'
import { RecentTasks } from '@/components/recent-tasks'
import { UpcomingDeadlines } from '@/components/upcoming-deadlines'
import { TeamActivity } from '@/components/team-activity'

export default function DashboardPage() {
  return (
    <div className="p-8 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Welcome back ! 👋</h1>
        <p className="text-muted-foreground mt-2">Here&apos;s what&apos;s happening with your team today</p>
      </div>

      {/* Analytics Cards */}
      <AnalyticsCards />

      {/* Productivity Score & Upcoming */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <ProductivityScore />
        </div>
        <div>
          <UpcomingDeadlines />
        </div>
      </div>

      {/* Recent Tasks & Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <RecentTasks />
        <TeamActivity />
      </div>
    </div>
  )
}
