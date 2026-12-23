import { ArrowLeft, Sparkles } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { Toaster } from '@/components/ui/sonner'
import { LogoMark } from '@/pages/welcome/logo-mark'
import { DemoAppsView } from './demo-apps-view'
import { DemoBriefingView } from './demo-briefing-view'
import {
  DEMO_APPS,
  DEMO_EMAILS,
  DEMO_MEETINGS,
  DEMO_TASKS,
  demoHelpers,
  type DemoBriefingHighlight,
  type DemoEmail,
  type DemoMeeting,
  type DemoMeetingActionItem,
  type DemoTabId,
  type DemoTask,
} from './demo-data'
import { DemoEmailForm } from './demo-email-form'
import { DemoHeader } from './demo-header'
import { DemoInboxView } from './demo-inbox-view'
import { DemoMeetingsView } from './demo-meetings-view'
import { DemoOverviewView } from './demo-overview-view'
import { DemoSidebar } from './demo-sidebar'
import { DemoTasksView } from './demo-tasks-view'

export default function DemoPage() {
  const { t } = useTranslation()
  const location = useLocation()
  const navigate = useNavigate()

  const stateEmail = demoHelpers.getDemoEmailFromState(location.state)
  const [demoEmail, setDemoEmail] = useState<string | null>(stateEmail)
  const [isWorkspaceLoading, setIsWorkspaceLoading] = useState(stateEmail !== null)
  const [activeTab, setActiveTab] = useState<DemoTabId>('overview')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  const [emails, setEmails] = useState<DemoEmail[]>(DEMO_EMAILS)
  const [selectedEmailId, setSelectedEmailId] = useState<string | null>(DEMO_EMAILS[0]?.id ?? null)
  const [repliedEmailIds, setRepliedEmailIds] = useState<string[]>([])
  const [tasks, setTasks] = useState<DemoTask[]>(DEMO_TASKS)
  const [addedActionItemIds, setAddedActionItemIds] = useState<string[]>([])
  const [enabledAppIds, setEnabledAppIds] = useState<string[]>(
    DEMO_APPS.filter((app) => app.defaultEnabled).map((app) => app.id)
  )

  useEffect(() => {
    const previousTitle = document.title
    document.title = 'Interactive Demo — InboxFM Connect'
    return () => {
      document.title = previousTitle
    }
  }, [])

  useEffect(() => {
    if (!demoEmail || !isWorkspaceLoading) {
      return
    }
    const timer = window.setTimeout(() => {
      setIsWorkspaceLoading(false)
    }, WORKSPACE_REVEAL_MS)
    return () => {
      window.clearTimeout(timer)
    }
  }, [demoEmail, isWorkspaceLoading])

  const handleEnterDemo = (submittedEmail: string) => {
    setDemoEmail(submittedEmail)
    setIsWorkspaceLoading(true)
  }

  const handleExitDemo = () => {
    navigate('/welcome')
  }

  const handleOpenEmail = (emailId: string) => {
    setSelectedEmailId(emailId)
    setEmails((previous) =>
      previous.map((item) => (item.id === emailId ? { ...item, unread: false } : item))
    )
    setActiveTab('inbox')
  }

  const handleToggleRead = (emailId: string) => {
    setEmails((previous) =>
      previous.map((item) => (item.id === emailId ? { ...item, unread: !item.unread } : item))
    )
  }

  const handleToggleStar = (emailId: string) => {
    setEmails((previous) =>
      previous.map((item) => (item.id === emailId ? { ...item, starred: !item.starred } : item))
    )
  }

  const handleToggleArchive = (emailId: string) => {
    setEmails((previous) =>
      previous.map((item) => (item.id === emailId ? { ...item, archived: !item.archived } : item))
    )
    toast.success(t('Updated sample email status'))
  }

  const handleSendSampleReply = ({ emailId }: { emailId: string; body: string }) => {
    setRepliedEmailIds((previous) => (previous.includes(emailId) ? previous : [...previous, emailId]))
    setEmails((previous) =>
      previous.map((item) => (item.id === emailId ? { ...item, unread: false } : item))
    )
    toast.success(t('Sample reply sent (demo only)'), {
      description: t('No real email was delivered. This action is simulated inside the demo.'),
    })
  }

  const handleToggleTask = (taskId: string) => {
    setTasks((previous) =>
      previous.map((item) => (item.id === taskId ? { ...item, completed: !item.completed } : item))
    )
  }

  const handleAddTask = ({ title }: { title: string }) => {
    const newTask: DemoTask = {
      id: `demo-task-${Date.now()}`,
      title,
      sourceAppId: 'gmail',
      sourceLabel: 'Demo',
      dueLabel: t('Today'),
      priority: 'medium',
      completed: false,
      context: t('Added by you during this interactive demo session'),
    }
    setTasks((previous) => [newTask, ...previous])
    toast.success(t('Sample task added'))
  }

  const handleDeleteTask = (taskId: string) => {
    setTasks((previous) => previous.filter((item) => item.id !== taskId))
  }

  const handleAddActionItemToTasks = ({
    meeting,
    actionItem,
  }: {
    meeting: DemoMeeting
    actionItem: DemoMeetingActionItem
  }) => {
    if (addedActionItemIds.includes(actionItem.id)) {
      return
    }
    const newTask: DemoTask = {
      id: `meeting-task-${actionItem.id}`,
      title: actionItem.text,
      sourceAppId: meeting.sourceAppId,
      sourceLabel: meeting.sourceLabel,
      dueLabel: t('From meeting recap'),
      priority: 'high',
      completed: false,
      context: t('Extracted from "{{title}}" (sample meeting)', { title: meeting.title }),
    }
    setAddedActionItemIds((previous) => [...previous, actionItem.id])
    setTasks((previous) => [newTask, ...previous])
    toast.success(t('Action item added to sample tasks'))
  }

  const handleToggleAppPreview = (appId: string) => {
    setEnabledAppIds((previous) =>
      previous.includes(appId) ? previous.filter((id) => id !== appId) : [...previous, appId]
    )
  }

  const handleOpenHighlight = (highlight: DemoBriefingHighlight) => {
    if (highlight.targetTab === 'inbox') {
      handleOpenEmail(highlight.targetId)
      return
    }
    setActiveTab(highlight.targetTab)
  }

  if (!demoEmail) {
    return (
      <div className="relative flex min-h-screen flex-col items-center justify-center bg-background p-4">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_hsl(var(--primary)/0.12),_transparent_60%)]"
        />

        <div className="relative w-full max-w-md space-y-5">
          <div className="flex items-center justify-between">
            <Link
              to="/welcome"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>{t('Back to website')}</span>
            </Link>
            <Badge variant="outline" className="border-primary/30 bg-primary/5 text-primary">
              <Sparkles className="h-3 w-3" />
              <span>{t('Demo mode')}</span>
            </Badge>
          </div>

          <Card className="shadow-lg">
            <CardHeader className="space-y-3 text-center">
              <div className="mx-auto">
                <LogoMark className="h-11 w-11" />
              </div>
              <div className="space-y-1">
                <CardTitle className="text-xl font-bold tracking-tight">
                  {t('Explore InboxFM in seconds')}
                </CardTitle>
                <CardDescription className="text-xs leading-relaxed">
                  {t(
                    'Enter your email to open a personalized interactive workspace with sample emails, tasks, meetings, and an audio daily briefing.'
                  )}
                </CardDescription>
              </div>
            </CardHeader>
            <CardContent>
              <DemoEmailForm autoFocus onSubmitEmail={handleEnterDemo} />
            </CardContent>
          </Card>
        </div>

        <Toaster position="bottom-right" richColors />
      </div>
    )
  }

  const unreadCount = emails.filter((item) => !item.archived && item.unread).length
  const openTaskCount = tasks.filter((item) => !item.completed).length

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-background text-foreground">
      <DemoSidebar
        email={demoEmail}
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        onExitDemo={handleExitDemo}
        unreadCount={unreadCount}
        openTaskCount={openTaskCount}
        meetingCount={DEMO_MEETINGS.length}
        appCount={DEMO_APPS.length}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      <div className="flex flex-1 flex-col overflow-hidden min-w-0">
        <DemoHeader
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          onExitDemo={handleExitDemo}
        />

        <main className="flex-1 overflow-y-auto bg-background/50 p-4 sm:p-6">
          <div className="mx-auto max-w-7xl">
            {isWorkspaceLoading ? (
              <div className="space-y-5" data-testid="demo-loading-skeleton">
                <Skeleton className="h-28 w-full rounded-lg" />
                <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                  <Skeleton className="h-24 w-full rounded-lg" />
                  <Skeleton className="h-24 w-full rounded-lg" />
                  <Skeleton className="h-24 w-full rounded-lg" />
                  <Skeleton className="h-24 w-full rounded-lg" />
                </div>
                <div className="grid grid-cols-1 gap-5 xl:grid-cols-5">
                  <Skeleton className="h-72 w-full rounded-lg xl:col-span-3" />
                  <Skeleton className="h-72 w-full rounded-lg xl:col-span-2" />
                </div>
              </div>
            ) : (
              <>
                {activeTab === 'overview' && (
                  <DemoOverviewView
                    email={demoEmail}
                    emails={emails}
                    tasks={tasks}
                    meetings={DEMO_MEETINGS}
                    apps={DEMO_APPS}
                    enabledAppIds={enabledAppIds}
                    repliedEmailIds={repliedEmailIds}
                    onSelectTab={setActiveTab}
                    onOpenEmail={handleOpenEmail}
                    onToggleTask={handleToggleTask}
                    onExitDemo={handleExitDemo}
                  />
                )}
                {activeTab === 'briefing' && (
                  <DemoBriefingView email={demoEmail} onOpenHighlight={handleOpenHighlight} />
                )}
                {activeTab === 'inbox' && (
                  <DemoInboxView
                    emails={emails}
                    selectedEmailId={selectedEmailId}
                    repliedEmailIds={repliedEmailIds}
                    searchQuery={searchQuery}
                    onSelectEmail={setSelectedEmailId}
                    onToggleRead={handleToggleRead}
                    onToggleStar={handleToggleStar}
                    onToggleArchive={handleToggleArchive}
                    onSendSampleReply={handleSendSampleReply}
                  />
                )}
                {activeTab === 'tasks' && (
                  <DemoTasksView
                    tasks={tasks}
                    searchQuery={searchQuery}
                    onToggleTask={handleToggleTask}
                    onAddTask={handleAddTask}
                    onDeleteTask={handleDeleteTask}
                  />
                )}
                {activeTab === 'meetings' && (
                  <DemoMeetingsView
                    meetings={DEMO_MEETINGS}
                    searchQuery={searchQuery}
                    addedActionItemIds={addedActionItemIds}
                    onAddActionItemToTasks={handleAddActionItemToTasks}
                  />
                )}
                {activeTab === 'apps' && (
                  <DemoAppsView
                    apps={DEMO_APPS}
                    enabledAppIds={enabledAppIds}
                    searchQuery={searchQuery}
                    onToggleAppPreview={handleToggleAppPreview}
                  />
                )}
              </>
            )}
          </div>
        </main>
      </div>

      <Toaster position="bottom-right" richColors />
    </div>
  )
}

const WORKSPACE_REVEAL_MS = 350
