import {
  Blocks,
  CalendarDays,
  CheckSquare,
  Headphones,
  Inbox,
  LayoutGrid,
  LogOut,
  Moon,
  Sun,
  X,
} from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { useTheme } from '@/lib/theme/theme-provider'
import { cn } from '@/lib/utils/cn'
import { LogoMark } from '@/pages/welcome/logo-mark'
import { demoHelpers, type DemoTabId } from './demo-data'

export function DemoSidebar({
  email,
  activeTab,
  onSelectTab,
  onExitDemo,
  unreadCount,
  openTaskCount,
  meetingCount,
  appCount,
  mobileOpen,
  onCloseMobile,
}: DemoSidebarProps) {
  const { t } = useTranslation()
  const { setTheme, isDark } = useTheme()

  const navItems: DemoNavItem[] = [
    { id: 'overview', label: t('Dashboard'), icon: LayoutGrid },
    { id: 'briefing', label: t('Daily Briefing'), icon: Headphones },
    { id: 'inbox', label: t('Smart Inbox'), icon: Inbox, count: unreadCount },
    { id: 'tasks', label: t('Tasks'), icon: CheckSquare, count: openTaskCount },
    { id: 'meetings', label: t('Meetings'), icon: CalendarDays, count: meetingCount },
    { id: 'apps', label: t('Supported Apps'), icon: Blocks, count: appCount },
  ]

  const initials = demoHelpers.deriveInitials(email)
  const displayName = demoHelpers.deriveDisplayName(email)

  const handleNavClick = (tabId: DemoTabId) => {
    onSelectTab(tabId)
    onCloseMobile()
  }

  const sidebarContent = (
    <aside className="flex h-full w-[260px] shrink-0 flex-col border-r border-border bg-card select-none">
      {/* Brand header */}
      <div className="flex h-14 items-center justify-between border-b border-border px-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <LogoMark className="h-8 w-8 shadow-xs" />
          <div className="flex flex-col min-w-0">
            <span className="truncate text-xs font-bold leading-tight text-foreground">
              InboxFM Connect
            </span>
            <span className="truncate text-[10px] leading-tight text-primary font-medium">
              {t('Interactive Demo')}
            </span>
          </div>
        </div>
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          onClick={onCloseMobile}
          aria-label={t('Close demo menu')}
          className="lg:hidden"
        >
          <X className="h-4 w-4" />
        </Button>
      </div>

      {/* Navigation */}
      <nav aria-label={t('Demo navigation')} className="flex-1 overflow-y-auto px-3 py-3 space-y-4">
        <div className="space-y-1">
          <p className="px-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground/80">
            {t('Sample workspace')}
          </p>
          <div className="space-y-0.5 pt-0.5">
            {navItems.map((item) => {
              const Icon = item.icon
              const isActive = activeTab === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={cn(
                    'flex w-full items-center gap-2.5 rounded-md px-2.5 py-2 text-xs font-medium transition-colors cursor-pointer text-left',
                    isActive
                      ? 'bg-primary/10 text-primary font-semibold dark:bg-primary/20'
                      : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                  )}
                >
                  <Icon className="h-4 w-4 shrink-0 stroke-[1.75]" />
                  <span className="flex-1 truncate">{item.label}</span>
                  {typeof item.count === 'number' && (
                    <Badge
                      variant={isActive ? 'default' : 'secondary'}
                      className="px-1.5 py-0 text-[10px] font-semibold"
                    >
                      {item.count}
                    </Badge>
                  )}
                </button>
              )
            })}
          </div>
        </div>

        <div className="rounded-lg border border-border/80 bg-muted/40 p-3 space-y-1.5">
          <p className="text-[11px] font-semibold text-foreground">{t('Sample data notice')}</p>
          <p className="text-[11px] leading-relaxed text-muted-foreground">
            {t(
              'Every email, task, meeting, and integration shown here is sample data. Nothing is sent or stored.'
            )}
          </p>
        </div>
      </nav>

      {/* Footer */}
      <div className="border-t border-border p-3 space-y-2">
        <div className="flex items-center justify-between px-2 py-1 text-xs text-muted-foreground">
          <span className="text-[11px] font-medium">{t('Theme')}</span>
          <button
            type="button"
            onClick={() => setTheme(isDark ? 'light' : 'dark')}
            aria-label={t('Toggle theme')}
            className="flex h-7 w-7 items-center justify-center rounded-md hover:bg-muted text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
          >
            {isDark ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
          </button>
        </div>

        <div className="flex items-center gap-2.5 rounded-md border border-border/80 bg-muted/30 p-2">
          <Avatar className="h-7 w-7 border border-border">
            <AvatarFallback className="bg-primary/10 text-[11px] font-semibold text-primary">
              {initials}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <p className="truncate text-xs font-medium text-foreground leading-tight">
              {displayName}
            </p>
            <p className="truncate text-[10px] text-muted-foreground leading-tight">{email}</p>
          </div>
        </div>

        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={onExitDemo}
          className="w-full justify-start text-muted-foreground hover:text-foreground"
        >
          <LogOut className="h-3.5 w-3.5" />
          <span>{t('Exit demo')}</span>
        </Button>
      </div>
    </aside>
  )

  return (
    <>
      <div className="hidden lg:flex h-screen shrink-0">{sidebarContent}</div>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/50"
            aria-hidden="true"
            onClick={onCloseMobile}
          />
          <div className="relative z-10 h-full shadow-lg">{sidebarContent}</div>
        </div>
      )}
    </>
  )
}

interface DemoNavItem {
  id: DemoTabId
  label: string
  icon: React.ComponentType<{ className?: string }>
  count?: number
}

export interface DemoSidebarProps {
  email: string
  activeTab: DemoTabId
  onSelectTab: (tab: DemoTabId) => void
  onExitDemo: () => void
  unreadCount: number
  openTaskCount: number
  meetingCount: number
  appCount: number
  mobileOpen: boolean
  onCloseMobile: () => void
}
