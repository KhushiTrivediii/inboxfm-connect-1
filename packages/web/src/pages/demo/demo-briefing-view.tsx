import { ArrowUpRight, Clock, Sparkles } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { PageHeader } from '@/components/layout/page-header'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { DemoAppChip } from './demo-app-badge'
import { DemoAudioBriefing } from './demo-audio-briefing'
import {
  DEMO_BRIEFING_HIGHLIGHTS,
  demoHelpers,
  type DemoBriefingHighlight,
  type DemoBriefingMode,
} from './demo-data'

export function DemoBriefingView({ email, onOpenHighlight }: DemoBriefingViewProps) {
  const { t } = useTranslation()
  const [mode, setMode] = useState<DemoBriefingMode>('executive')
  const name = demoHelpers.deriveDisplayName(email)

  const summaryByMode: Record<DemoBriefingMode, string[]> = {
    executive: [
      t(
        'Good morning, {{name}}. Across 6 sample apps, InboxFM surfaced 2 urgent items requiring decisions before 3:30 PM and prepared pre-reads for your 11:30 AM customer check-in.',
        { name }
      ),
      t(
        'Engineering momentum is strong: dynamic options caching reduced latency by 38% and 4 pull requests are green in CI. Only one minor SSO copy check remains before enterprise enablement.'
      ),
    ],
    'action-first': [
      t('1. Before 11:15 AM: Review webhook retry example for the Northwind check-in.'),
      t('2. Before 2:00 PM: Confirm Q2 launch rollout window with Maya Patel.'),
      t('3. Before 3:30 PM: Verify SSO domain verification warning copy for David Chen.'),
    ],
    detailed: [
      t(
        'Email & Launch: Maya Patel confirmed MCP webhook triggers pass staging checks and documentation is ready. She needs final rollout confirmation by 2:00 PM to notify Customer Success. Related context is linked from Notion and Linear ENG-248.'
      ),
      t(
        'Security & Compliance: David Chen completed the SSO audit. Redirect validation and token rotation passed; the sole open request is reviewing domain warning text posted in Slack #sec-reviews.'
      ),
      t(
        'Customers & Meetings: Northwind sent two pre-meeting questions regarding webhook retries and audit log exports. Account history from HubSpot and last week’s Zoom recap are attached inside the Meetings tab.'
      ),
    ],
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title={t('AI daily work briefing')}
        description={t(
          'Sample morning digest synthesizing priority emails, Slack threads, meetings, and engineering tasks.'
        )}
        actions={
          <Badge variant="outline" className="gap-1.5 border-primary/30 bg-primary/5 text-primary">
            <Sparkles className="h-3 w-3" />
            <span>{t('Sample AI output')}</span>
          </Badge>
        }
      />

      <DemoAudioBriefing email={email} />

      <Card>
        <CardHeader className="pb-3">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <CardTitle>{t('Written summary')}</CardTitle>
              <CardDescription className="mt-1 flex items-center gap-1.5">
                <Clock className="h-3 w-3" />
                <span>{t('Estimated reading time: ~1 min · Demo preview')}</span>
              </CardDescription>
            </div>
            <Tabs
              value={mode}
              onValueChange={(value) => {
                if (value === 'executive' || value === 'action-first' || value === 'detailed') {
                  setMode(value)
                }
              }}
            >
              <TabsList>
                <TabsTrigger value="executive">{t('Executive')}</TabsTrigger>
                <TabsTrigger value="action-first">{t('Action-first')}</TabsTrigger>
                <TabsTrigger value="detailed">{t('Detailed')}</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          {summaryByMode[mode].map((paragraph, index) => (
            <p key={index} className="text-sm leading-relaxed text-foreground/90">
              {paragraph}
            </p>
          ))}
        </CardContent>
      </Card>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
            {t('Source-linked highlights (sample)')}
          </h2>
          <span className="text-[11px] text-muted-foreground">
            {t('Click any highlight to inspect it')}
          </span>
        </div>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {DEMO_BRIEFING_HIGHLIGHTS.map((highlight) => (
            <button
              key={highlight.id}
              type="button"
              onClick={() => onOpenHighlight(highlight)}
              className="group flex flex-col justify-between gap-2 rounded-lg border border-border bg-card p-4 text-left shadow-xs transition-colors hover:border-primary/40 hover:bg-muted/30 cursor-pointer"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <DemoAppChip appId={highlight.sourceAppId} label={highlight.sourceLabel} />
                  <span className="text-[10px] font-medium text-primary">{highlight.category}</span>
                </div>
                <p className="text-sm font-semibold text-foreground">{highlight.title}</p>
                <p className="text-xs leading-relaxed text-muted-foreground">{highlight.detail}</p>
              </div>
              <div className="inline-flex items-center gap-1 pt-1 text-xs font-medium text-primary">
                <span>{t('Open in workspace')}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export interface DemoBriefingViewProps {
  email: string
  onOpenHighlight: (highlight: DemoBriefingHighlight) => void
}
