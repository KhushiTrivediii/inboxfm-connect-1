import { CalendarDays, Check, Clock, Plus, Sparkles } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { PageHeader } from '@/components/layout/page-header'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { EmptyState } from '@/components/ui/empty-state'
import { DemoAppChip } from './demo-app-badge'
import type { DemoMeeting, DemoMeetingActionItem } from './demo-data'

export function DemoMeetingsView({
  meetings,
  searchQuery,
  addedActionItemIds,
  onAddActionItemToTasks,
}: DemoMeetingsViewProps) {
  const { t } = useTranslation()
  const normalizedQuery = searchQuery.trim().toLowerCase()

  const filteredMeetings = meetings.filter((meeting) => {
    if (!normalizedQuery) return true
    return (
      meeting.title.toLowerCase().includes(normalizedQuery) ||
      meeting.summary.toLowerCase().includes(normalizedQuery) ||
      meeting.sourceLabel.toLowerCase().includes(normalizedQuery)
    )
  })

  return (
    <div className="space-y-5">
      <PageHeader
        title={t('Meeting summaries')}
        description={t(
          'Sample call recaps, key decisions, and upcoming meeting pre-reads pulled across your tools.'
        )}
        actions={
          <Badge variant="secondary" className="text-[11px]">
            {t('Sample calendar data')}
          </Badge>
        }
      />

      {filteredMeetings.length === 0 ? (
        <EmptyState
          icon={CalendarDays}
          title={t('No sample meetings match your search')}
          description={t('Clear the search bar to see all sample meeting summaries.')}
        />
      ) : (
        <div className="space-y-4">
          {filteredMeetings.map((meeting) => (
            <Card key={meeting.id}>
              <CardHeader className="space-y-3 border-b border-border pb-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <CardTitle className="text-base">{meeting.title}</CardTitle>
                      <Badge variant={meeting.status === 'recap' ? 'success' : 'outline'} className="text-[10px]">
                        {meeting.status === 'recap' ? t('Recap ready (sample)') : t('Pre-read ready (sample)')}
                      </Badge>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        <span>
                          {meeting.timeRange} ({meeting.duration})
                        </span>
                      </span>
                      <DemoAppChip appId={meeting.sourceAppId} label={meeting.sourceLabel} />
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5">
                    {meeting.attendees.map((attendee) => (
                      <Avatar
                        key={attendee.name}
                        title={attendee.name}
                        className="h-7 w-7 border border-border"
                      >
                        <AvatarFallback className="bg-primary/10 text-[10px] font-semibold text-primary">
                          {attendee.initials}
                        </AvatarFallback>
                      </Avatar>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  {meeting.linkedApps.map((appName) => (
                    <Badge key={appName} variant="outline" className="text-[10px] font-normal">
                      {t('Context: {{name}}', { name: appName })}
                    </Badge>
                  ))}
                </div>
              </CardHeader>

              <CardContent className="grid grid-cols-1 gap-5 pt-4 lg:grid-cols-2">
                <div className="space-y-3">
                  <div className="rounded-md border border-primary/20 bg-primary/5 p-3 space-y-1.5">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-primary">
                      <Sparkles className="h-3.5 w-3.5" />
                      <span>{t('AI summary (sample)')}</span>
                    </div>
                    <p className="text-xs leading-relaxed text-foreground/90">{meeting.summary}</p>
                  </div>

                  <div className="space-y-1.5">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                      {t('Key notes & decisions')}
                    </p>
                    <ul className="space-y-1 text-xs text-foreground/90 list-disc pl-4">
                      {meeting.decisions.map((decision, index) => (
                        <li key={index}>{decision}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="space-y-2.5">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                    {t('Extracted action items')}
                  </p>
                  <div className="space-y-2">
                    {meeting.actionItems.map((item) => {
                      const isAdded = addedActionItemIds.includes(item.id)
                      return (
                        <div
                          key={item.id}
                          className="flex flex-col gap-2 rounded-md border border-border bg-muted/30 p-3 sm:flex-row sm:items-center sm:justify-between"
                        >
                          <div className="min-w-0">
                            <p className="text-xs font-medium text-foreground">{item.text}</p>
                            <p className="text-[11px] text-muted-foreground">
                              {t('Owner: {{owner}}', { owner: item.owner })}
                            </p>
                          </div>
                          <Button
                            type="button"
                            size="xs"
                            variant={isAdded ? 'secondary' : 'outline'}
                            disabled={isAdded}
                            onClick={() => onAddActionItemToTasks({ meeting, actionItem: item })}
                            className="shrink-0"
                          >
                            {isAdded ? (
                              <>
                                <Check className="h-3 w-3" />
                                <span>{t('Added to tasks')}</span>
                              </>
                            ) : (
                              <>
                                <Plus className="h-3 w-3" />
                                <span>{t('Add to tasks')}</span>
                              </>
                            )}
                          </Button>
                        </div>
                      )
                    })}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}

export interface DemoMeetingsViewProps {
  meetings: DemoMeeting[]
  searchQuery: string
  addedActionItemIds: string[]
  onAddActionItemToTasks: (args: { meeting: DemoMeeting; actionItem: DemoMeetingActionItem }) => void
}
