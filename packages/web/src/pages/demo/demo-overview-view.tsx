import {
  ArrowRight,
  ArrowUpRight,
  Blocks,
  CalendarDays,
  CheckCircle2,
  Circle,
  Inbox,
  ListTodo,
  LogOut,
  Sparkles,
} from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { cn } from '@/lib/utils/cn'
import { DemoAppChip } from './demo-app-badge'
import { DemoAudioBriefing } from './demo-audio-briefing'
import {
  DEMO_UNIFIED_FEED,
  type DemoApp,
  type DemoEmail,
  type DemoMeeting,
  type DemoTabId,
  type DemoTask,
} from './demo-data'

export function DemoOverviewView({
  email,
  emails,
  tasks,
  meetings,
  apps,
  enabledAppIds,
  repliedEmailIds,
  onSelectTab,
  onOpenEmail,
  onToggleTask,
  onExitDemo,
}: DemoOverviewViewProps) {
  const { t } = useTranslation()

  const activeEmails = emails.filter((item) => !item.archived)
  const unreadCount = activeEmails.filter((item) => item.unread).length
  const urgentEmailCount = activeEmails.filter((item) => item.priority === 'urgent').length
  const openTasks = tasks.filter((item) => !item.completed)
  const previewedApps = apps.filter((app) => enabledAppIds.includes(app.id))
  const visibleFeed = DEMO_UNIFIED_FEED.filter((item) => enabledAppIds.includes(item.sourceAppId)).slice(0, 5)

  return (
    <div className="space-y-6">
      {/* Personalized Welcome Banner */}
      <Card className="border-primary/25 bg-primary/5">
        <CardContent className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1.5 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="outline" className="border-primary/30 bg-card text-primary">
                <Sparkles className="h-3 w-3" />
                <span>{t('Sample workspace preview')}</span>
              </Badge>
              <Badge variant="secondary" className="font-mono text-[11px] font-normal">
                {email}
              </Badge>
            </div>
            <h1 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
              {t("Welcome to InboxFM! Here's what your workday could look like.")}
            </h1>
            <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
              {t(
                'Explore a realistic daily command center built entirely from sample data. Click any email, task, meeting, or app preview to see how InboxFM unifies your tools.'
              )}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <Button size="sm" onClick={() => onSelectTab('briefing')}>
              <span>{t('Open daily briefing')}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Metrics Grid */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <button
          type="button"
          onClick={() => onSelectTab('inbox')}
          className="rounded-lg border border-border bg-card p-4 text-left shadow-xs transition-colors hover:border-primary/40 hover:bg-muted/30 cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-muted-foreground">{t('Unread emails')}</span>
            <div className="flex h-7 w-7 items-center justify-center rounded-md bg-primary/10 text-primary">
              <Inbox className="h-3.5 w-3.5" />
            </div>
          </div>
          <div className="mt-2">
            <p className="text-2xl font-bold tracking-tight text-foreground">{unreadCount}</p>
            <p className="mt-0.5 text-[11px] text-muted-foreground">
              {t('{{count}} urgent · Sample data', { count: urgentEmailCount })}
            </p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onSelectTab('tasks')}
          className="rounded-lg border border-border bg-card p-4 text-left shadow-xs transition-colors hover:border-primary/40 hover:bg-muted/30 cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-muted-foreground">{t('Open tasks')}</span>
            <div className="flex h-7 w-7 items-center justify-center rounded-md bg-amber-500/10 text-amber-600 dark:text-amber-400">
              <ListTodo className="h-3.5 w-3.5" />
            </div>
          </div>
          <div className="mt-2">
            <p className="text-2xl font-bold tracking-tight text-foreground">{openTasks.length}</p>
            <p className="mt-0.5 text-[11px] text-muted-foreground">
              {t('{{count}} completed · Sample data', { count: tasks.length - openTasks.length })}
            </p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onSelectTab('meetings')}
          className="rounded-lg border border-border bg-card p-4 text-left shadow-xs transition-colors hover:border-primary/40 hover:bg-muted/30 cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-muted-foreground">{t('Meetings today')}</span>
            <div className="flex h-7 w-7 items-center justify-center rounded-md bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
              <CalendarDays className="h-3.5 w-3.5" />
            </div>
          </div>
          <div className="mt-2">
            <p className="text-2xl font-bold tracking-tight text-foreground">{meetings.length}</p>
            <p className="mt-0.5 text-[11px] text-muted-foreground">
              {t('1 recap ready · 2 upcoming')}
            </p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onSelectTab('apps')}
          className="rounded-lg border border-border bg-card p-4 text-left shadow-xs transition-colors hover:border-primary/40 hover:bg-muted/30 cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-muted-foreground">{t('Apps in preview')}</span>
            <div className="flex h-7 w-7 items-center justify-center rounded-md bg-primary/10 text-primary">
              <Blocks className="h-3.5 w-3.5" />
            </div>
          </div>
          <div className="mt-2">
            <p className="text-2xl font-bold tracking-tight text-foreground">
              {previewedApps.length}
            </p>
            <p className="mt-0.5 text-[11px] text-muted-foreground">
              {t('Of {{total}} sample apps (not connected)', { total: apps.length })}
            </p>
          </div>
        </button>
      </div>

      {/* Daily Audio Briefing + Cross-App Feed */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-5">
        <Card className="xl:col-span-3">
          <CardHeader className="pb-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <CardTitle>{t('AI daily work briefing')}</CardTitle>
                <CardDescription className="mt-1">
                  {t('Sample executive summary combining emails, tasks, and calendar updates.')}
                </CardDescription>
              </div>
              <Button variant="outline" size="xs" onClick={() => onSelectTab('briefing')}>
                <span>{t('View full brief')}</span>
                <ArrowUpRight className="h-3 w-3" />
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <DemoAudioBriefing email={email} compact />
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              <div className="rounded-md border border-border/80 bg-muted/30 p-3 space-y-1">
                <p className="text-[11px] font-semibold text-foreground">{t('Top priority')}</p>
                <p className="text-[11px] leading-relaxed text-muted-foreground">
                  {t('Q2 launch sign-off due before 2:00 PM from Maya Patel.')}
                </p>
              </div>
              <div className="rounded-md border border-border/80 bg-muted/30 p-3 space-y-1">
                <p className="text-[11px] font-semibold text-foreground">{t('Cross-app alert')}</p>
                <p className="text-[11px] leading-relaxed text-muted-foreground">
                  {t('SSO security audit flagged 1 copy tweak across Gmail & Slack.')}
                </p>
              </div>
              <div className="rounded-md border border-border/80 bg-muted/30 p-3 space-y-1">
                <p className="text-[11px] font-semibold text-foreground">{t('Next meeting')}</p>
                <p className="text-[11px] leading-relaxed text-muted-foreground">
                  {t('Northwind check-in at 11:30 AM with pre-read ready.')}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="xl:col-span-2">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between gap-2">
              <div>
                <CardTitle>{t('Unified app stream')}</CardTitle>
                <CardDescription className="mt-1">
                  {t('Sample updates aggregated from selected preview apps.')}
                </CardDescription>
              </div>
              <Button variant="ghost" size="xs" onClick={() => onSelectTab('apps')}>
                {t('Manage')}
              </Button>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            {visibleFeed.length === 0 ? (
              <div className="px-5 pb-5 text-xs text-muted-foreground">
                {t('Enable at least one sample app in Supported Apps to preview unified updates.')}
              </div>
            ) : (
              <div className="divide-y divide-border">
                {visibleFeed.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onSelectTab(item.targetTab)}
                    className="flex w-full items-start justify-between gap-3 px-5 py-3 text-left transition-colors hover:bg-muted/40 cursor-pointer"
                  >
                    <div className="space-y-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <DemoAppChip appId={item.sourceAppId} label={item.sourceLabel} />
                        <span className="text-[10px] text-muted-foreground">{item.timestamp}</span>
                      </div>
                      <p className="truncate text-xs font-medium text-foreground">{item.title}</p>
                      <p className="truncate text-[11px] text-muted-foreground">{item.detail}</p>
                    </div>
                    <ArrowUpRight className="mt-1 h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                  </button>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Priority Emails & Action Items */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between gap-2">
              <div>
                <CardTitle>{t('Priority inbox')}</CardTitle>
                <CardDescription className="mt-1">
                  {t('Sample emails with AI summaries and suggested replies.')}
                </CardDescription>
              </div>
              <Button variant="outline" size="xs" onClick={() => onSelectTab('inbox')}>
                {t('Open inbox')}
              </Button>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-border">
              {activeEmails.slice(0, 3).map((item) => {
                const isReplied = repliedEmailIds.includes(item.id)
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onOpenEmail(item.id)}
                    className="flex w-full items-start justify-between gap-3 px-5 py-3.5 text-left transition-colors hover:bg-muted/40 cursor-pointer"
                  >
                    <div className="space-y-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className={cn('text-xs text-foreground', item.unread ? 'font-semibold' : 'font-medium')}>
                          {item.senderName}
                        </span>
                        {item.priority === 'urgent' && (
                          <Badge variant="destructive" className="text-[10px]">
                            {t('Urgent')}
                          </Badge>
                        )}
                        {isReplied && (
                          <Badge variant="success" className="text-[10px]">
                            {t('Sample reply sent')}
                          </Badge>
                        )}
                      </div>
                      <p className="truncate text-xs font-medium text-foreground">{item.subject}</p>
                      <p className="truncate text-[11px] text-muted-foreground">{item.preview}</p>
                    </div>
                    <span className="shrink-0 text-[10px] text-muted-foreground">{item.receivedAt}</span>
                  </button>
                )
              })}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between gap-2">
              <div>
                <CardTitle>{t('Important tasks')}</CardTitle>
                <CardDescription className="mt-1">
                  {t('Sample tasks extracted from emails, Slack, and meetings.')}
                </CardDescription>
              </div>
              <Button variant="outline" size="xs" onClick={() => onSelectTab('tasks')}>
                {t('View all tasks')}
              </Button>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-border">
              {tasks.slice(0, 4).map((task) => (
                <div
                  key={task.id}
                  className="flex items-start gap-3 px-5 py-3 transition-colors hover:bg-muted/30"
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
                  <div className="flex-1 min-w-0 space-y-1">
                    <p
                      className={cn(
                        'text-xs font-medium text-foreground',
                        task.completed && 'line-through text-muted-foreground'
                      )}
                    >
                      {task.title}
                    </p>
                    <div className="flex flex-wrap items-center gap-2">
                      <DemoAppChip appId={task.sourceAppId} label={task.sourceLabel} />
                      <span className="text-[10px] text-muted-foreground">{task.dueLabel}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Bottom CTA Strip */}
      <Card className="border-border bg-card">
        <CardContent className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <h2 className="text-base font-semibold text-foreground">
              {t('Ready to connect your real tools?')}
            </h2>
            <p className="text-xs text-muted-foreground">
              {t(
                'Create your account to connect Gmail, Google Calendar, Slack, and other supported integrations securely.'
              )}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <Button variant="outline" size="sm" onClick={onExitDemo}>
              <LogOut className="h-3.5 w-3.5" />
              <span>{t('Exit demo')}</span>
            </Button>
            <Button size="sm" asChild className="font-semibold">
              <Link to="/login">
                <span>{t('Create Your Account')}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export interface DemoOverviewViewProps {
  email: string
  emails: DemoEmail[]
  tasks: DemoTask[]
  meetings: DemoMeeting[]
  apps: DemoApp[]
  enabledAppIds: string[]
  repliedEmailIds: string[]
  onSelectTab: (tab: DemoTabId) => void
  onOpenEmail: (emailId: string) => void
  onToggleTask: (taskId: string) => void
  onExitDemo: () => void
}
