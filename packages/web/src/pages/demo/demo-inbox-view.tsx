import {
  Archive,
  CheckCircle2,
  Mail,
  MailOpen,
  RotateCcw,
  Send,
  Sparkles,
  Star,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { PageHeader } from '@/components/layout/page-header'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { EmptyState } from '@/components/ui/empty-state'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { cn } from '@/lib/utils/cn'
import { DemoAppChip } from './demo-app-badge'
import type { DemoEmail, DemoReplyTone } from './demo-data'

export function DemoInboxView({
  emails,
  selectedEmailId,
  repliedEmailIds,
  searchQuery,
  onSelectEmail,
  onToggleRead,
  onToggleStar,
  onToggleArchive,
  onSendSampleReply,
}: DemoInboxViewProps) {
  const { t } = useTranslation()
  const [filter, setFilter] = useState<'all' | 'urgent' | 'unread' | 'archived'>('all')
  const [replyTone, setReplyTone] = useState<DemoReplyTone>('concise')
  const [draftText, setDraftText] = useState('')

  const normalizedQuery = searchQuery.trim().toLowerCase()

  const filteredEmails = emails.filter((item) => {
    if (filter === 'archived') {
      if (!item.archived) return false
    } else {
      if (item.archived) return false
      if (filter === 'urgent' && item.priority !== 'urgent') return false
      if (filter === 'unread' && !item.unread) return false
    }

    if (!normalizedQuery) return true
    return (
      item.subject.toLowerCase().includes(normalizedQuery) ||
      item.senderName.toLowerCase().includes(normalizedQuery) ||
      item.preview.toLowerCase().includes(normalizedQuery) ||
      item.sourceLabel.toLowerCase().includes(normalizedQuery)
    )
  })

  const selectedEmail =
    filteredEmails.find((item) => item.id === selectedEmailId) ??
    emails.find((item) => item.id === selectedEmailId && (filter === 'archived' ? item.archived : !item.archived)) ??
    filteredEmails[0] ??
    null

  useEffect(() => {
    if (selectedEmail) {
      setDraftText(selectedEmail.suggestedReplies[replyTone])
    } else {
      setDraftText('')
    }
  }, [selectedEmail?.id, replyTone])

  const isReplied = selectedEmail ? repliedEmailIds.includes(selectedEmail.id) : false

  const handleSend = () => {
    if (!selectedEmail || !draftText.trim()) {
      return
    }
    onSendSampleReply({ emailId: selectedEmail.id, body: draftText.trim() })
  }

  return (
    <div className="space-y-5">
      <PageHeader
        title={t('Smart inbox')}
        description={t(
          'Sample emails summarized by AI with editable reply suggestions. Replies are simulated in demo mode.'
        )}
        actions={
          <div className="flex flex-wrap items-center gap-1.5">
            {(['all', 'urgent', 'unread', 'archived'] as const).map((option) => (
              <Button
                key={option}
                type="button"
                size="xs"
                variant={filter === option ? 'default' : 'outline'}
                onClick={() => setFilter(option)}
              >
                {t(option === 'all' ? 'All' : option === 'urgent' ? 'Urgent' : option === 'unread' ? 'Unread' : 'Archived')}
              </Button>
            ))}
          </div>
        }
      />

      {filteredEmails.length === 0 ? (
        <EmptyState
          icon={Mail}
          title={t('No sample emails match this filter')}
          description={t('Try switching filters or clearing your search query.')}
          actionLabel={t('Show all sample emails')}
          onAction={() => setFilter('all')}
        />
      ) : (
        <div className="grid grid-cols-1 gap-4 xl:grid-cols-5">
          {/* Email List */}
          <Card className="xl:col-span-2 overflow-hidden">
            <div className="divide-y divide-border">
              {filteredEmails.map((item) => {
                const isSelected = selectedEmail?.id === item.id
                const itemReplied = repliedEmailIds.includes(item.id)
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onSelectEmail(item.id)}
                    className={cn(
                      'flex w-full flex-col gap-1.5 p-4 text-left transition-colors cursor-pointer',
                      isSelected ? 'bg-primary/5 border-l-2 border-l-primary' : 'hover:bg-muted/40'
                    )}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        {item.unread && <span className="h-2 w-2 shrink-0 rounded-full bg-primary" />}
                        <span
                          className={cn(
                            'truncate text-xs text-foreground',
                            item.unread ? 'font-semibold' : 'font-medium'
                          )}
                        >
                          {item.senderName}
                        </span>
                      </div>
                      <span className="shrink-0 text-[10px] text-muted-foreground">{item.receivedAt}</span>
                    </div>

                    <p className="truncate text-xs font-medium text-foreground">{item.subject}</p>
                    <p className="line-clamp-2 text-[11px] text-muted-foreground">{item.preview}</p>

                    <div className="flex flex-wrap items-center gap-1.5 pt-1">
                      <DemoAppChip appId={item.sourceAppId} label={item.sourceLabel} />
                      {item.priority === 'urgent' && (
                        <Badge variant="destructive" className="text-[10px]">
                          {t('Urgent')}
                        </Badge>
                      )}
                      {itemReplied && (
                        <Badge variant="success" className="text-[10px]">
                          {t('Replied (demo)')}
                        </Badge>
                      )}
                      {item.starred && <Star className="ml-auto h-3.5 w-3.5 fill-amber-400 text-amber-400" />}
                    </div>
                  </button>
                )
              })}
            </div>
          </Card>

          {/* Email Detail & Suggested Reply */}
          {selectedEmail && (
            <Card className="xl:col-span-3">
              <CardHeader className="space-y-3 border-b border-border pb-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <Avatar className="h-9 w-9 border border-border">
                      <AvatarFallback className="bg-primary/10 text-xs font-semibold text-primary">
                        {selectedEmail.initials}
                      </AvatarFallback>
                    </Avatar>
                    <div className="min-w-0">
                      <CardTitle className="text-base leading-snug">{selectedEmail.subject}</CardTitle>
                      <p className="mt-0.5 truncate text-xs text-muted-foreground">
                        {selectedEmail.senderName} ({selectedEmail.senderRole}) · {selectedEmail.senderEmail}
                      </p>
                    </div>
                  </div>
                  <Badge variant="secondary" className="text-[10px] shrink-0">
                    {t('Sample email')}
                  </Badge>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <DemoAppChip appId={selectedEmail.sourceAppId} label={selectedEmail.sourceLabel} />
                    {selectedEmail.relatedApps.map((appName) => (
                      <Badge key={appName} variant="outline" className="text-[10px] font-normal">
                        {t('Linked: {{name}}', { name: appName })}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex items-center gap-1">
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon-sm"
                      onClick={() => onToggleStar(selectedEmail.id)}
                      aria-label={selectedEmail.starred ? t('Remove star') : t('Star sample email')}
                    >
                      <Star
                        className={cn(
                          'h-4 w-4',
                          selectedEmail.starred ? 'fill-amber-400 text-amber-400' : 'text-muted-foreground'
                        )}
                      />
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon-sm"
                      onClick={() => onToggleRead(selectedEmail.id)}
                      aria-label={selectedEmail.unread ? t('Mark as read') : t('Mark as unread')}
                    >
                      {selectedEmail.unread ? (
                        <MailOpen className="h-4 w-4 text-muted-foreground" />
                      ) : (
                        <Mail className="h-4 w-4 text-muted-foreground" />
                      )}
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon-sm"
                      onClick={() => onToggleArchive(selectedEmail.id)}
                      aria-label={selectedEmail.archived ? t('Restore from archive') : t('Archive sample email')}
                    >
                      {selectedEmail.archived ? (
                        <RotateCcw className="h-4 w-4 text-muted-foreground" />
                      ) : (
                        <Archive className="h-4 w-4 text-muted-foreground" />
                      )}
                    </Button>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-5 pt-4">
                {/* AI Summary Box */}
                <div className="rounded-lg border border-primary/25 bg-primary/5 p-3.5 space-y-2">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-primary">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>{t('AI summary (sample)')}</span>
                  </div>
                  <ul className="space-y-1 text-xs text-foreground/90 list-disc pl-4">
                    {selectedEmail.aiSummary.map((point, index) => (
                      <li key={index}>{point}</li>
                    ))}
                  </ul>
                </div>

                {/* Email Body */}
                <div className="whitespace-pre-line text-sm leading-relaxed text-foreground/90">
                  {selectedEmail.body}
                </div>

                {/* Suggested Replies */}
                <div className="space-y-3 rounded-lg border border-border bg-muted/30 p-4">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-2">
                      <Sparkles className="h-3.5 w-3.5 text-primary" />
                      <span className="text-xs font-semibold text-foreground">
                        {t('Suggested AI reply')}
                      </span>
                    </div>
                    <Tabs
                      value={replyTone}
                      onValueChange={(value) => {
                        if (value === 'concise' || value === 'friendly' || value === 'detailed') {
                          setReplyTone(value)
                        }
                      }}
                    >
                      <TabsList>
                        <TabsTrigger value="concise">{t('Concise')}</TabsTrigger>
                        <TabsTrigger value="friendly">{t('Friendly')}</TabsTrigger>
                        <TabsTrigger value="detailed">{t('Detailed')}</TabsTrigger>
                      </TabsList>
                    </Tabs>
                  </div>

                  <textarea
                    rows={4}
                    value={draftText}
                    onChange={(event) => setDraftText(event.target.value)}
                    aria-label={t('Edit suggested sample reply')}
                    className="w-full resize-y rounded-md border border-input bg-card p-3 text-xs leading-relaxed text-foreground shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
                  />

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] text-muted-foreground">
                      {isReplied
                        ? t('Sample reply marked as sent in this demo session.')
                        : t('Simulated action — no real email will be sent.')}
                    </span>
                    <Button
                      type="button"
                      size="sm"
                      disabled={!draftText.trim()}
                      onClick={handleSend}
                    >
                      {isReplied ? (
                        <>
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          <span>{t('Send sample reply again')}</span>
                        </>
                      ) : (
                        <>
                          <Send className="h-3.5 w-3.5" />
                          <span>{t('Send sample reply')}</span>
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      )}
    </div>
  )
}

export interface DemoInboxViewProps {
  emails: DemoEmail[]
  selectedEmailId: string | null
  repliedEmailIds: string[]
  searchQuery: string
  onSelectEmail: (emailId: string) => void
  onToggleRead: (emailId: string) => void
  onToggleStar: (emailId: string) => void
  onToggleArchive: (emailId: string) => void
  onSendSampleReply: (args: { emailId: string; body: string }) => void
}
