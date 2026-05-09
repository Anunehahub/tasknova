'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Plus, GripVertical, AlertCircle } from 'lucide-react'

interface Task {
  id: string
  title: string
  assignee: string
  priority: 'high' | 'medium' | 'low'
  dueDate?: string
  isOverdue?: boolean
}

interface Column {
  id: string
  title: string
  color: string
  tasks: Task[]
}

export function KanbanBoard() {
  const [columns, setColumns] = useState<Column[]>([
    {
      id: 'todo',
      title: 'To Do',
      color: 'from-slate-500 to-slate-600',
      tasks: [
        {
          id: '1',
          title: 'Setup project documentation',
          assignee: 'Sarah',
          priority: 'medium',
          dueDate: 'Mar 15',
        },
        {
          id: '2',
          title: 'Create database schema',
          assignee: 'Alex',
          priority: 'high',
          dueDate: 'Mar 12',
          isOverdue: true,
        },
      ],
    },
    {
      id: 'in-progress',
      title: 'In Progress',
      color: 'from-blue-500 to-blue-600',
      tasks: [
        {
          id: '3',
          title: 'Implement authentication',
          assignee: 'Mike',
          priority: 'high',
          dueDate: 'Mar 13',
        },
        {
          id: '4',
          title: 'Design mobile layouts',
          assignee: 'Jordan',
          priority: 'medium',
          dueDate: 'Mar 16',
        },
        {
          id: '5',
          title: 'API endpoint testing',
          assignee: 'Casey',
          priority: 'high',
          dueDate: 'Mar 14',
        },
      ],
    },
    {
      id: 'review',
      title: 'In Review',
      color: 'from-amber-500 to-amber-600',
      tasks: [
        {
          id: '6',
          title: 'Code review - Auth module',
          assignee: 'Sam',
          priority: 'high',
          dueDate: 'Mar 13',
        },
        {
          id: '7',
          title: 'UI/UX review',
          assignee: 'Jamie',
          priority: 'medium',
          dueDate: 'Mar 15',
        },
      ],
    },
    {
      id: 'done',
      title: 'Done',
      color: 'from-emerald-500 to-emerald-600',
      tasks: [
        {
          id: '8',
          title: 'Project setup',
          assignee: 'Alex',
          priority: 'high',
        },
        {
          id: '9',
          title: 'Initial planning meeting',
          assignee: 'Team',
          priority: 'medium',
        },
      ],
    },
  ])

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'bg-destructive/20 text-destructive'
      case 'medium':
        return 'bg-amber-500/20 text-amber-400'
      default:
        return 'bg-primary/20 text-primary'
    }
  }

  return (
    <div className="overflow-x-auto pb-4">
      <div className="grid grid-cols-4 gap-6 min-w-max">
        {columns.map((column) => (
          <div key={column.id} className="w-80 flex flex-col">
            {/* Column Header */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className={`w-3 h-3 rounded-full bg-gradient-to-r ${column.color}`}></div>
                <h2 className="font-bold text-foreground">{column.title}</h2>
                <Badge variant="secondary" className="text-xs">
                  {column.tasks.length}
                </Badge>
              </div>
              <Button variant="ghost" size="icon" className="w-8 h-8">
                <Plus className="w-4 h-4" />
              </Button>
            </div>

            {/* Tasks Container */}
            <div className="space-y-3 flex-1">
              {column.tasks.map((task) => (
                <div
                  key={task.id}
                  className={`p-4 rounded-lg border-2 border-transparent hover:border-primary/50 transition-all cursor-grab active:cursor-grabbing group ${
                    task.isOverdue ? 'bg-destructive/10' : 'bg-card hover:bg-card/80'
                  }`}
                >
                  {/* Task Header */}
                  <div className="flex items-start gap-2 mb-3">
                    <GripVertical className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 flex-shrink-0 mt-0.5" />
                    <p className="text-sm font-medium text-foreground flex-1">{task.title}</p>
                  </div>

                  {/* Priority & Date */}
                  <div className="flex items-center gap-2 mb-3 flex-wrap">
                    <Badge className={`text-xs ${getPriorityColor(task.priority)}`}>
                      {task.priority === 'high' ? '🔴' : task.priority === 'medium' ? '🟡' : '🟢'}{' '}
                      {task.priority}
                    </Badge>
                    {task.dueDate && (
                      <span className={`text-xs ${task.isOverdue ? 'text-destructive font-semibold' : 'text-muted-foreground'}`}>
                        {task.isOverdue && <AlertCircle className="w-3 h-3 inline mr-1" />}
                        {task.dueDate}
                      </span>
                    )}
                  </div>

                  {/* Assignee */}
                  <div className="flex items-center justify-between">
                    <div className="w-6 h-6 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white text-xs font-bold">
                      {task.assignee.split(' ')[0][0]}
                    </div>
                    <span className="text-xs text-muted-foreground">{task.assignee}</span>
                  </div>
                </div>
              ))}

              {/* Empty State */}
              {column.tasks.length === 0 && (
                <div className="p-8 border-2 border-dashed border-border rounded-lg text-center">
                  <p className="text-sm text-muted-foreground">No tasks yet</p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
