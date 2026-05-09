import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Users, MoreHorizontal, CheckCircle2, Circle } from 'lucide-react'

interface Project {
  id: string
  name: string
  description: string
  status: 'active' | 'on-hold' | 'completed'
  progress: number
  teamSize: number
  dueDate: string
}

export function ProjectsGrid() {
  const projects: Project[] = [
    {
      id: '1',
      name: 'Web Platform Redesign',
      description: 'Complete redesign of the main web platform with modern UI/UX',
      status: 'active',
      progress: 65,
      teamSize: 8,
      dueDate: 'Mar 28, 2024',
    },
    {
      id: '2',
      name: 'Mobile App Development',
      description: 'Native iOS and Android app development for team management',
      status: 'active',
      progress: 42,
      teamSize: 6,
      dueDate: 'Apr 15, 2024',
    },
    {
      id: '3',
      name: 'API Gateway Migration',
      description: 'Migrate from v1 to v2 API gateway with zero downtime',
      status: 'active',
      progress: 80,
      teamSize: 4,
      dueDate: 'Mar 18, 2024',
    },
    {
      id: '4',
      name: 'Dashboard Analytics',
      description: 'Build advanced analytics dashboard with real-time data',
      status: 'on-hold',
      progress: 25,
      teamSize: 3,
      dueDate: 'Apr 20, 2024',
    },
    {
      id: '5',
      name: 'Documentation Portal',
      description: 'Create comprehensive documentation and knowledge base',
      status: 'completed',
      progress: 100,
      teamSize: 2,
      dueDate: 'Mar 10, 2024',
    },
    {
      id: '6',
      name: 'Security Audit',
      description: 'Comprehensive security audit and vulnerability assessment',
      status: 'active',
      progress: 55,
      teamSize: 5,
      dueDate: 'Mar 25, 2024',
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-emerald-500/20 text-emerald-400'
      case 'on-hold':
        return 'bg-amber-500/20 text-amber-400'
      case 'completed':
        return 'bg-primary/20 text-primary'
      default:
        return 'bg-muted'
    }
  }

  const getStatusIcon = (status: string) => {
    return status === 'completed' ? (
      <CheckCircle2 className="w-4 h-4" />
    ) : (
      <Circle className="w-4 h-4" />
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {projects.map((project) => (
        <Card key={project.id} className="bg-card border-border p-6 flex flex-col hover:border-primary/50 transition-all">
          {/* Header */}
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <h3 className="text-lg font-bold text-foreground">{project.name}</h3>
              <p className="text-sm text-muted-foreground mt-1">{project.description}</p>
            </div>
            <Button variant="ghost" size="icon" className="w-8 h-8 -m-2">
              <MoreHorizontal className="w-4 h-4" />
            </Button>
          </div>

          {/* Status & Due Date */}
          <div className="flex items-center gap-2 mb-4">
            <Badge className={`text-xs gap-1.5 ${getStatusColor(project.status)}`}>
              {getStatusIcon(project.status)}
              {project.status.replace('-', ' ')}
            </Badge>
            <span className="text-xs text-muted-foreground">{project.dueDate}</span>
          </div>

          {/* Progress */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-medium text-foreground">Progress</span>
              <span className="text-xs font-bold text-primary">{project.progress}%</span>
            </div>
            <div className="w-full h-2 bg-border rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-primary to-accent transition-all"
                style={{ width: `${project.progress}%` }}
              ></div>
            </div>
          </div>

          {/* Team */}
          <div className="flex items-center gap-2 pt-4 border-t border-border">
            <Users className="w-4 h-4 text-muted-foreground" />
            <span className="text-sm text-muted-foreground">{project.teamSize} Team Members</span>
            <div className="flex -space-x-2 ml-auto">
              {[...Array(Math.min(project.teamSize, 3))].map((_, i) => (
                <div
                  key={i}
                  className="w-6 h-6 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white text-xs font-bold border border-card"
                >
                  {String.fromCharCode(65 + i)}
                </div>
              ))}
              {project.teamSize > 3 && (
                <div className="w-6 h-6 rounded-full bg-muted flex items-center justify-center text-muted-foreground text-xs font-bold border border-card">
                  +{project.teamSize - 3}
                </div>
              )}
            </div>
          </div>
        </Card>
      ))}
    </div>
  )
}
