import { CheckCircle2, Circle, ListTodo, Plus, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { PageHeader } from '@/components/layout/page-header'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { EmptyState } from '@/components/ui/empty-state'
import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils/cn'
import { DemoAppChip } from './demo-app-badge'
import type { DemoTask } from './demo-data'

function getPriorityVariant(priority: DemoTask['priority']): 'destructive' | 'warning' | 'secondary' | 'outline' {
  switch (priority) {
    case 'urgent':
      return 'destructive'
    case 'high':
      return 'warning'
    case 'medium':
      return 'secondary'
    case 'low':
      return 'outline'
  }
}

export function DemoTasksView({
  tasks,
  searchQuery,
  onToggleTask,
  onAddTask,
  onDeleteTask,
}: DemoTasksViewProps) {
  const { t } = useTranslation()
  const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all')
  const [newTaskTitle, setNewTaskTitle] = useState('')

  const normalizedQuery = searchQuery.trim().toLowerCase()

  const filteredTasks = tasks.filter((task) => {
    if (filter === 'active' && task.completed) return false
    if (filter === 'completed' && !task.completed) return false
    if (!normalizedQuery) return true
    return (
      task.title.toLowerCase().includes(normalizedQuery) ||
      task.context.toLowerCase().includes(normalizedQuery) ||
      task.sourceLabel.toLowerCase().includes(normalizedQuery)
    )
  })

  const handleAddSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const trimmed = newTaskTitle.trim()
    if (!trimmed) {
      return
    }
    onAddTask({ title: trimmed })
    setNewTaskTitle('')
  }

  return (
    <div className="space-y-5">
      <PageHeader
        title={t('Important tasks')}
        description={t(
          'Sample action items extracted from Gmail, Slack, Google Calendar, Linear, and Zoom.'
        )}
        actions={
          <div className="flex items-center gap-1.5">
            {(['all', 'active', 'completed'] as const).map((option) => (
              <Button
                key={option}
                type="button"
                size="xs"
                variant={filter === option ? 'default' : 'outline'}
                onClick={() => setFilter(option)}
              >
                {t(option === 'all' ? 'All' : option === 'active' ? 'Active' : 'Completed')}
              </Button>
            ))}
          </div>
        }
      />

      {/* Add Sample Task */}
      <Card>
        <CardContent className="p-4">
          <form onSubmit={handleAddSubmit} className="flex flex-col gap-2 sm:flex-row">
            <Input
              placeholder={t('Add a sample task to test the checklist...')}
              aria-label={t('Add a sample task')}
              value={newTaskTitle}
              onChange={(event) => setNewTaskTitle(event.target.value)}
            />
            <Button type="submit" size="default" disabled={!newTaskTitle.trim()} className="shrink-0">
              <Plus className="h-4 w-4" />
              <span>{t('Add sample task')}</span>
            </Button>
          </form>
        </CardContent>
      </Card>

      {filteredTasks.length === 0 ? (
        <EmptyState
          icon={ListTodo}
          title={t('No sample tasks match this filter')}
          description={t('Try switching tabs or add a new sample task above.')}
          actionLabel={t('Show all tasks')}
          onAction={() => setFilter('all')}
        />
      ) : (
        <Card className="overflow-hidden">
          <div className="divide-y divide-border">
            {filteredTasks.map((task) => (
              <div
                key={task.id}
                className="flex items-start gap-3 p-4 transition-colors hover:bg-muted/30"
              >
                <button
                  type="button"
                  onClick={() => onToggleTask(task.id)}
                  aria-label={task.completed ? t('Mark task incomplete') : t('Mark task complete')}
                  className="mt-0.5 shrink-0 text-muted-foreground hover:text-primary cursor-pointer"
                >
                  {task.completed ? (
                    <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                  ) : (
                    <Circle className="h-4 w-4" />
                  )}
                </button>

                <div className="flex-1 min-w-0 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <p
                      className={cn(
                        'text-sm font-medium text-foreground',
                        task.completed && 'line-through text-muted-foreground'
                      )}
                    >
                      {task.title}
                    </p>
                    <Badge variant={getPriorityVariant(task.priority)} className="text-[10px] capitalize">
                      {t(task.priority)}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">{task.context}</p>
                  <div className="flex flex-wrap items-center gap-2">
                    <DemoAppChip appId={task.sourceAppId} label={task.sourceLabel} />
                    <span className="text-[11px] text-muted-foreground">{task.dueLabel}</span>
                    <span className="text-[10px] text-muted-foreground/80">· {t('Sample task')}</span>
                  </div>
                </div>

                <Button
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  onClick={() => onDeleteTask(task.id)}
                  aria-label={t('Remove sample task')}
                  className="text-muted-foreground hover:text-destructive shrink-0"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  )
}

export interface DemoTasksViewProps {
  tasks: DemoTask[]
  searchQuery: string
  onToggleTask: (taskId: string) => void
  onAddTask: (args: { title: string }) => void
  onDeleteTask: (taskId: string) => void
}
