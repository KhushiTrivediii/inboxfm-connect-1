import { ArrowRight, Blocks, Info } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { PageHeader } from '@/components/layout/page-header'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { EmptyState } from '@/components/ui/empty-state'
import { Switch } from '@/components/ui/switch'
import { cn } from '@/lib/utils/cn'
import { DemoAppIcon } from './demo-app-badge'
import type { DemoApp, DemoAppCategory } from './demo-data'

export function DemoAppsView({
  apps,
  enabledAppIds,
  searchQuery,
  onToggleAppPreview,
}: DemoAppsViewProps) {
  const { t } = useTranslation()
  const [category, setCategory] = useState<'All' | DemoAppCategory>('All')
  const normalizedQuery = searchQuery.trim().toLowerCase()

  const filteredApps = apps.filter((app) => {
    if (category !== 'All' && app.category !== category) return false
    if (!normalizedQuery) return true
    return (
      app.name.toLowerCase().includes(normalizedQuery) ||
      app.description.toLowerCase().includes(normalizedQuery) ||
      app.category.toLowerCase().includes(normalizedQuery)
    )
  })

  return (
    <div className="space-y-5">
      <PageHeader
        title={t('Supported apps (demo preview)')}
        description={t(
          'Toggle which sample integrations appear in your demo stream. None of these apps are actually connected.'
        )}
        actions={
          <Button size="sm" asChild>
            <Link to="/login">
              <span>{t('Create Your Account')}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </Button>
        }
      />

      {/* Explicit disclaimer banner */}
      <div className="flex items-start gap-2.5 rounded-lg border border-amber-500/25 bg-amber-500/10 p-3.5">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
        <p className="text-xs leading-relaxed text-foreground/90">
          {t(
            'Demo notice: All integrations below are shown in preview mode only and are NOT connected to any live account. Create an InboxFM account to securely connect Gmail, Slack, Google Calendar, and other supported integrations.'
          )}
        </p>
      </div>

      {/* Category filters */}
      <div className="flex flex-wrap items-center gap-1.5">
        {APP_CATEGORIES.map((item) => (
          <Button
            key={item}
            type="button"
            size="xs"
            variant={category === item ? 'default' : 'outline'}
            onClick={() => setCategory(item)}
          >
            {t(item)}
          </Button>
        ))}
      </div>

      {filteredApps.length === 0 ? (
        <EmptyState
          icon={Blocks}
          title={t('No sample apps match this filter')}
          description={t('Try another category or clear your search query.')}
          actionLabel={t('Show all apps')}
          onAction={() => setCategory('All')}
        />
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filteredApps.map((app) => {
            const isPreviewEnabled = enabledAppIds.includes(app.id)
            return (
              <Card
                key={app.id}
                className={cn(
                  'flex h-full flex-col justify-between transition-colors',
                  isPreviewEnabled && 'border-primary/35'
                )}
              >
                <CardHeader className="space-y-3 pb-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-primary/10 text-primary">
                        <DemoAppIcon appId={app.id} className="h-4 w-4" />
                      </div>
                      <div className="min-w-0">
                        <CardTitle className="truncate text-sm">{app.name}</CardTitle>
                        <p className="text-[11px] text-muted-foreground">{t(app.category)}</p>
                      </div>
                    </div>
                    <Badge variant="outline" className="shrink-0 text-[10px] border-border bg-muted/40 text-muted-foreground">
                      {t('Not connected')}
                    </Badge>
                  </div>

                  <CardDescription className="text-xs leading-relaxed">
                    {app.description}
                  </CardDescription>

                  <div className="flex flex-wrap gap-1">
                    {app.capabilities.map((capability) => (
                      <Badge key={capability} variant="secondary" className="text-[10px] font-normal">
                        {capability}
                      </Badge>
                    ))}
                  </div>
                </CardHeader>

                <CardContent className="pt-0">
                  <div className="flex items-center justify-between gap-3 border-t border-border pt-3">
                    <div className="min-w-0">
                      <p className="text-[11px] font-medium text-foreground">
                        {t('Include in sample feed')}
                      </p>
                      <p className="text-[10px] text-muted-foreground">
                        {t('{{count}} sample updates', { count: app.sampleItemsCount })}
                      </p>
                    </div>
                    <Switch
                      checked={isPreviewEnabled}
                      onCheckedChange={() => onToggleAppPreview(app.id)}
                      aria-label={t('Toggle {{name}} sample preview', { name: app.name })}
                    />
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      )}
    </div>
  )
}

const APP_CATEGORIES: ('All' | DemoAppCategory)[] = [
  'All',
  'Email',
  'Calendar',
  'Chat',
  'Docs',
  'Engineering',
  'CRM',
]

export interface DemoAppsViewProps {
  apps: DemoApp[]
  enabledAppIds: string[]
  searchQuery: string
  onToggleAppPreview: (appId: string) => void
}
