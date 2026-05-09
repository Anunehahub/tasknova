import { KanbanBoard } from '@/components/kanban-board'

export default function TasksPage() {
  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Task Board</h1>
        <p className="text-muted-foreground mt-2">Manage and track all team tasks</p>
      </div>

      {/* Kanban Board */}
      <KanbanBoard />
    </div>
  )
}
