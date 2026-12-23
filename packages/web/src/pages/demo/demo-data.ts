function deriveDisplayName(email: string): string {
  const localPart = email.split('@')[0] ?? ''
  const cleaned = localPart.replace(/[._+-]+/g, ' ').trim()
  if (!cleaned) {
    return 'there'
  }
  const firstWord = cleaned.split(/\s+/)[0] ?? ''
  if (!firstWord) {
    return 'there'
  }
  return firstWord.charAt(0).toUpperCase() + firstWord.slice(1).toLowerCase()
}

function deriveInitials(email: string): string {
  const localPart = email.split('@')[0] ?? ''
  const parts = localPart.split(/[._+-]+/).filter((part) => part.length > 0)
  if (parts.length >= 2) {
    return `${parts[0].charAt(0)}${parts[1].charAt(0)}`.toUpperCase()
  }
  return (localPart.slice(0, 2) || 'DM').toUpperCase()
}

function formatDuration(seconds: number): string {
  const safeSeconds = Math.max(0, Math.floor(seconds))
  const mins = Math.floor(safeSeconds / 60)
  const secs = safeSeconds % 60
  return `${mins}:${secs.toString().padStart(2, '0')}`
}

function getDemoEmailFromState(state: unknown): string | null {
  if (typeof state !== 'object' || state === null || !('email' in state)) {
    return null
  }
  const candidate = state.email
  if (typeof candidate !== 'string') {
    return null
  }
  const trimmed = candidate.trim()
  return trimmed.length > 0 ? trimmed : null
}

function buildAudioTranscript({ email }: { email: string }): DemoAudioChapter[] {
  const name = deriveDisplayName(email)
  return [
    {
      id: 'overview',
      title: 'Overview',
      startSec: 0,
      endSec: 18,
      text: `Good morning, ${name}. Here is your sample InboxFM daily briefing. We scanned 18 sample updates across Gmail, Slack, Google Calendar, Linear, Notion, and GitHub. Three threads need your attention today, and you have three meetings scheduled.`,
    },
    {
      id: 'emails',
      title: 'Emails',
      startSec: 18,
      endSec: 38,
      text: 'Top priority email: Maya Patel asked for final sign-off on the Q2 launch timeline before 2 PM. David Chen shared updated security review notes for the SSO rollout, and the Billing Team sent an invoice receipt needing confirmation.',
    },
    {
      id: 'tasks',
      title: 'Tasks',
      startSec: 38,
      endSec: 56,
      text: 'You have five open sample action items. Two are urgent: approving the launch checklist and confirming the enterprise onboarding agenda. Completing these before your afternoon sync will unblock both engineering and design.',
    },
    {
      id: 'meetings',
      title: 'Meetings',
      startSec: 56,
      endSec: 76,
      text: 'First meeting summary: Q2 Product Roadmap Sync aligned on shipping MCP webhooks next week. Up next is the Enterprise Customer Check-in with Northwind, followed by the Weekly Engineering Standup. Suggested replies are ready for your review.',
    },
  ]
}

export const demoHelpers = {
  deriveDisplayName,
  deriveInitials,
  formatDuration,
  getDemoEmailFromState,
  buildAudioTranscript,
}

export const DEMO_AUDIO_DURATION_SECONDS = 76

export const DEMO_WAVEFORM_BARS = [
  28, 42, 65, 48, 80, 56, 38, 72, 92, 64, 44, 70, 52, 86, 62, 36,
  54, 78, 90, 68, 46, 74, 58, 84, 40, 66, 82, 50, 76, 60, 42, 68,
  88, 54, 46, 72, 62, 38, 56, 74, 48, 66, 80, 44, 58, 70, 36, 52,
]

export const DEMO_APPS: DemoApp[] = [
  {
    id: 'gmail',
    name: 'Gmail',
    category: 'Email',
    description: 'Summarize priority threads, flag urgent requests, and draft contextual replies.',
    sampleItemsCount: 6,
    defaultEnabled: true,
    capabilities: ['Thread summaries', 'Suggested replies', 'Priority triage'],
  },
  {
    id: 'google-calendar',
    name: 'Google Calendar',
    category: 'Calendar',
    description: 'Combine upcoming meetings with attendee context and pre-read summaries.',
    sampleItemsCount: 3,
    defaultEnabled: true,
    capabilities: ['Daily agenda', 'Prep briefs', 'Conflict alerts'],
  },
  {
    id: 'slack',
    name: 'Slack',
    category: 'Chat',
    description: 'Pull key mentions, decisions, and action items from noisy channels into one digest.',
    sampleItemsCount: 5,
    defaultEnabled: true,
    capabilities: ['Mention digest', 'Channel recaps', 'Task extraction'],
  },
  {
    id: 'notion',
    name: 'Notion',
    category: 'Docs',
    description: 'Link product specs and meeting notes directly to your morning briefing.',
    sampleItemsCount: 2,
    defaultEnabled: true,
    capabilities: ['Doc summaries', 'Linked specs', 'Action sync'],
  },
  {
    id: 'linear',
    name: 'Linear',
    category: 'Engineering',
    description: 'Track blockers, review assignments, and release milestones alongside emails.',
    sampleItemsCount: 4,
    defaultEnabled: true,
    capabilities: ['Blocker alerts', 'Issue updates', 'Sprint status'],
  },
  {
    id: 'github',
    name: 'GitHub',
    category: 'Engineering',
    description: 'Surface pull requests waiting on your review and failing CI checks.',
    sampleItemsCount: 3,
    defaultEnabled: false,
    capabilities: ['PR digests', 'Review nudges', 'Release notes'],
  },
  {
    id: 'zoom',
    name: 'Zoom',
    category: 'Calendar',
    description: 'Generate structured meeting summaries, key decisions, and follow-up tasks.',
    sampleItemsCount: 3,
    defaultEnabled: true,
    capabilities: ['Call recaps', 'Decision log', 'Next steps'],
  },
  {
    id: 'hubspot',
    name: 'HubSpot',
    category: 'CRM',
    description: 'Attach deal context and renewal dates to customer email threads automatically.',
    sampleItemsCount: 2,
    defaultEnabled: false,
    capabilities: ['Deal context', 'Renewal alerts', 'Contact notes'],
  },
]

export const DEMO_EMAILS: DemoEmail[] = [
  {
    id: 'email-1',
    senderName: 'Maya Patel',
    senderRole: 'Head of Product',
    senderEmail: 'maya.patel@example.com',
    initials: 'MP',
    subject: 'Final sign-off needed: Q2 launch timeline',
    preview: 'Sharing the updated launch milestones before we lock the release notes at 2:00 PM today...',
    body: 'Hi there,\n\nSharing the updated Q2 launch milestones before we lock the release notes at 2:00 PM today.\n\n1. MCP webhook triggers are passing staging tests.\n2. Docs and quick-start examples are ready for final review.\n3. Onboarding webinar slides are scheduled for tomorrow.\n\nCould you confirm the target rollout window so we can notify the customer success team?\n\nThanks,\nMaya',
    receivedAt: '9:14 AM',
    priority: 'urgent',
    unread: true,
    starred: true,
    archived: false,
    sourceAppId: 'gmail',
    sourceLabel: 'Gmail',
    relatedApps: ['Notion', 'Linear'],
    aiSummary: [
      'Requests final sign-off on Q2 launch window before 2:00 PM.',
      'MCP webhook triggers and documentation are reported ready.',
      'Linked to Linear milestone ENG-248 and Notion launch spec.',
    ],
    suggestedReplies: {
      concise:
        'Hi Maya — confirmed for the Q2 rollout window. The docs and staging results look good from my side. Go ahead and notify CS.',
      friendly:
        'Hi Maya, thanks for pulling all of this together so cleanly! Everything looks great on the staging tests and docs. Let us lock the rollout window and give CS the green light.',
      detailed:
        'Hi Maya,\n\nThanks for the update. I reviewed the staging summary for MCP webhook triggers and the updated quick-start docs — everything looks ready.\n\nPlease proceed with locking the release notes for 2:00 PM and let Customer Success know we are on track for the planned rollout window.\n\nBest,',
    },
  },
  {
    id: 'email-2',
    senderName: 'David Chen',
    senderRole: 'Security Lead',
    senderEmail: 'david.chen@example.com',
    initials: 'DC',
    subject: 'SSO rollout security checklist & open items',
    preview: 'Completed the audit for SAML redirect validation. One minor note on domain verification...',
    body: 'Hello,\n\nI completed the security audit for the upcoming SSO rollout. Redirect validation and token rotation both look solid.\n\nThere is one remaining item: please double-check the domain verification warning copy before we enable self-serve SSO for enterprise workspaces.\n\nI also dropped the full report in #sec-reviews on Slack.\n\nBest,\nDavid',
    receivedAt: '8:42 AM',
    priority: 'urgent',
    unread: true,
    starred: false,
    archived: false,
    sourceAppId: 'gmail',
    sourceLabel: 'Gmail',
    relatedApps: ['Slack', 'GitHub'],
    aiSummary: [
      'SAML redirect validation and token rotation passed review.',
      'Asks to verify domain warning copy prior to enterprise enablement.',
      'Full report linked in Slack channel #sec-reviews.',
    ],
    suggestedReplies: {
      concise:
        'Thanks David — I will check the domain verification copy today and confirm in #sec-reviews once updated.',
      friendly:
        'Thanks so much for the thorough review, David! Great to hear redirect validation and token rotation passed. I will review the warning copy right after standup and ping you in #sec-reviews.',
      detailed:
        'Hi David,\n\nAppreciate the fast turnaround on the SSO security audit. Glad to see redirect validation and token rotation cleared.\n\nI will review the domain verification warning copy this morning and share the update in #sec-reviews before we flip the enterprise flag.\n\nBest,',
    },
  },
  {
    id: 'email-3',
    senderName: 'Sofia Morales',
    senderRole: 'Customer Success',
    senderEmail: 'sofia.morales@example.com',
    initials: 'SM',
    subject: 'Northwind check-in prep — agenda & questions',
    preview: 'Ahead of our 11:30 AM call, Northwind asked about webhook retry policies and audit logs...',
    body: 'Hi,\n\nAhead of our 11:30 AM check-in, Northwind sent over two questions they want to cover:\n\n- How webhook retry backoff works during third-party outages\n- Exporting execution audit logs for their quarterly compliance review\n\nI added their account notes in HubSpot and linked last week’s call recap from Zoom.\n\nBest,\nSofia',
    receivedAt: '8:05 AM',
    priority: 'normal',
    unread: true,
    starred: false,
    archived: false,
    sourceAppId: 'gmail',
    sourceLabel: 'Gmail',
    relatedApps: ['HubSpot', 'Zoom', 'Google Calendar'],
    aiSummary: [
      'Northwind wants to discuss webhook retries and audit log exports at 11:30 AM.',
      'Account context attached from HubSpot and previous Zoom summary.',
    ],
    suggestedReplies: {
      concise:
        'Thanks Sofia! I will bring a quick walkthrough of retry backoff settings and CSV audit log exports to the 11:30 AM call.',
      friendly:
        'Awesome prep, Sofia — thank you! I will pull together examples of our retry policy and audit log export flow so we can address both questions smoothly at 11:30 AM.',
      detailed:
        'Hi Sofia,\n\nThanks for sharing Northwind’s agenda ahead of time. For the 11:30 AM call, I will cover:\n1. Exponential retry backoff and dead-letter handling during outages\n2. Filtering and exporting execution audit logs for compliance reviews\n\nSee you on the call!',
    },
  },
  {
    id: 'email-4',
    senderName: 'Alex Kim',
    senderRole: 'Engineering Manager',
    senderEmail: 'alex.kim@example.com',
    initials: 'AK',
    subject: 'Weekly engineering digest: 4 PRs ready to review',
    preview: 'Two integration schema fixes and the connection health check improvement are green in CI...',
    body: 'Hey team,\n\nQuick summary before standup:\n\n- 4 pull requests passed CI and are waiting on review\n- Dynamic options caching cut API latency by 38%\n- No P1 regressions reported overnight\n\nLinks are pinned in Linear sprint 14.\n\nCheers,\nAlex',
    receivedAt: 'Yesterday',
    priority: 'low',
    unread: false,
    starred: false,
    archived: false,
    sourceAppId: 'github',
    sourceLabel: 'GitHub',
    relatedApps: ['Linear', 'Slack'],
    aiSummary: [
      '4 PRs are green in CI and ready for review.',
      'Dynamic options caching reduced API latency by 38%.',
      'Zero overnight P1 regressions reported.',
    ],
    suggestedReplies: {
      concise: 'Thanks Alex — I will review the two integration schema PRs before lunch.',
      friendly:
        'Nice win on the 38% latency drop! I will jump into reviewing the schema PRs right after my morning sync.',
      detailed:
        'Hi Alex,\n\nGreat progress this week — especially the latency improvement on dynamic options caching.\n\nI will take the first pass on the two integration schema fixes and leave feedback in GitHub before lunch.\n\nCheers,',
    },
  },
  {
    id: 'email-5',
    senderName: 'Billing Operations',
    senderRole: 'Finance Desk',
    senderEmail: 'billing@example.com',
    initials: 'BO',
    subject: 'Monthly cloud infrastructure summary (sample)',
    preview: 'Your sample April usage digest is ready. Compute spend remained 6% under forecast...',
    body: 'Hello,\n\nThis is a sample billing digest for demo purposes.\n\n- Total projected spend: $4,120 (6% under forecast)\n- Largest variance: reduced worker idle time after queue tuning\n- Action needed: none unless you plan to raise concurrency limits\n\nThank you,\nBilling Operations',
    receivedAt: 'Yesterday',
    priority: 'low',
    unread: false,
    starred: false,
    archived: false,
    sourceAppId: 'gmail',
    sourceLabel: 'Gmail',
    relatedApps: ['Notion'],
    aiSummary: [
      'Sample infrastructure spend is 6% under forecast.',
      'Queue tuning reduced worker idle costs; no action required.',
    ],
    suggestedReplies: {
      concise: 'Received, thank you. No concurrency limit changes planned this month.',
      friendly: 'Thanks for sending this over — great to see spend coming in under forecast!',
      detailed:
        'Hi team,\n\nThanks for the summary. Good to see queue tuning lowering worker idle costs. We have no plans to adjust concurrency limits this cycle.\n\nBest,',
    },
  },
]

export const DEMO_TASKS: DemoTask[] = [
  {
    id: 'task-1',
    title: 'Confirm Q2 launch rollout window with Maya',
    sourceAppId: 'gmail',
    sourceLabel: 'Gmail',
    dueLabel: 'Today, 2:00 PM',
    priority: 'urgent',
    completed: false,
    context: 'Requested in "Final sign-off needed: Q2 launch timeline"',
  },
  {
    id: 'task-2',
    title: 'Review SSO domain verification warning copy',
    sourceAppId: 'slack',
    sourceLabel: 'Slack',
    dueLabel: 'Today, 3:30 PM',
    priority: 'urgent',
    completed: false,
    context: 'Flagged by David Chen in #sec-reviews',
  },
  {
    id: 'task-3',
    title: 'Prepare webhook retry example for Northwind call',
    sourceAppId: 'google-calendar',
    sourceLabel: 'Google Calendar',
    dueLabel: 'Today, 11:15 AM',
    priority: 'high',
    completed: false,
    context: 'Prep item for 11:30 AM Enterprise Customer Check-in',
  },
  {
    id: 'task-4',
    title: 'Review 2 integration schema PRs',
    sourceAppId: 'github',
    sourceLabel: 'GitHub',
    dueLabel: 'Tomorrow',
    priority: 'medium',
    completed: false,
    context: 'Highlighted in Alex Kim weekly engineering digest',
  },
  {
    id: 'task-5',
    title: 'Update Q2 onboarding deck link in Notion spec',
    sourceAppId: 'notion',
    sourceLabel: 'Notion',
    dueLabel: 'Thu, 5:00 PM',
    priority: 'low',
    completed: false,
    context: 'Action item from Q2 Product Roadmap Sync',
  },
  {
    id: 'task-6',
    title: 'Share staging health report with QA',
    sourceAppId: 'linear',
    sourceLabel: 'Linear',
    dueLabel: 'Completed today',
    priority: 'medium',
    completed: true,
    context: 'Auto-checked from Linear issue ENG-241',
  },
]

export const DEMO_MEETINGS: DemoMeeting[] = [
  {
    id: 'meeting-1',
    title: 'Q2 Product Roadmap Sync',
    timeRange: '10:00 AM – 10:30 AM',
    duration: '30 min',
    sourceAppId: 'zoom',
    sourceLabel: 'Zoom',
    status: 'recap',
    attendees: [
      { name: 'Maya Patel', initials: 'MP' },
      { name: 'Alex Kim', initials: 'AK' },
      { name: 'Sofia Morales', initials: 'SM' },
    ],
    summary:
      'Team aligned on shipping MCP webhook triggers first, followed by enhanced audit log export filters. Documentation and quick-start snippets are complete pending final sign-off.',
    decisions: [
      'Lock Q2 release notes by 2:00 PM today.',
      'Hold enterprise SSO default-on flag until copy check finishes.',
      'Run customer onboarding webinar next Tuesday.',
    ],
    actionItems: [
      { id: 'ai-1', text: 'Publish updated release notes checklist to Notion', owner: 'Maya Patel' },
      { id: 'ai-2', text: 'Verify staging webhook retry backoff metrics', owner: 'Alex Kim' },
    ],
    linkedApps: ['Notion', 'Linear', 'Slack'],
  },
  {
    id: 'meeting-2',
    title: 'Enterprise Customer Check-in: Northwind',
    timeRange: '11:30 AM – 12:15 PM',
    duration: '45 min',
    sourceAppId: 'google-calendar',
    sourceLabel: 'Google Calendar',
    status: 'upcoming',
    attendees: [
      { name: 'Sofia Morales', initials: 'SM' },
      { name: 'Jordan Lee', initials: 'JL' },
      { name: 'Priya Nair', initials: 'PN' },
    ],
    summary:
      'Upcoming quarterly review focusing on reliability during third-party API outages and compliance reporting requirements. Pre-read pulls context from HubSpot and last week’s Zoom notes.',
    decisions: [
      'Pre-meeting brief compiled from 2 email threads and 1 HubSpot note.',
    ],
    actionItems: [
      { id: 'ai-3', text: 'Walk through webhook retry backoff configuration', owner: 'You' },
      { id: 'ai-4', text: 'Share sample audit log CSV export format', owner: 'Sofia Morales' },
    ],
    linkedApps: ['HubSpot', 'Gmail', 'Zoom'],
  },
  {
    id: 'meeting-3',
    title: 'Weekly Engineering Standup',
    timeRange: '2:30 PM – 2:50 PM',
    duration: '20 min',
    sourceAppId: 'google-calendar',
    sourceLabel: 'Google Calendar',
    status: 'upcoming',
    attendees: [
      { name: 'Alex Kim', initials: 'AK' },
      { name: 'David Chen', initials: 'DC' },
      { name: 'Liam Brooks', initials: 'LB' },
    ],
    summary:
      'Quick status sync covering 4 pull requests waiting for review, dynamic options latency improvements (-38%), and final sign-off on SSO warning text.',
    decisions: [
      'Zero overnight P1 alerts across monitored workers.',
    ],
    actionItems: [
      { id: 'ai-5', text: 'Confirm reviewer assignments for sprint 14 PRs', owner: 'Alex Kim' },
      { id: 'ai-6', text: 'Sign off on SSO domain warning text', owner: 'David Chen' },
    ],
    linkedApps: ['GitHub', 'Linear', 'Slack'],
  },
]

export const DEMO_BRIEFING_HIGHLIGHTS: DemoBriefingHighlight[] = [
  {
    id: 'hl-1',
    category: 'Urgent Email',
    title: 'Q2 launch timeline needs sign-off before 2:00 PM',
    detail: 'Maya Patel confirmed MCP webhook triggers and docs are ready for final approval.',
    sourceAppId: 'gmail',
    sourceLabel: 'Gmail',
    targetTab: 'inbox',
    targetId: 'email-1',
  },
  {
    id: 'hl-2',
    category: 'Cross-App Alert',
    title: 'SSO audit passed with 1 copy tweak requested',
    detail: 'David Chen flagged domain verification warning copy across Gmail and Slack #sec-reviews.',
    sourceAppId: 'slack',
    sourceLabel: 'Slack',
    targetTab: 'tasks',
    targetId: 'task-2',
  },
  {
    id: 'hl-3',
    category: 'Meeting Prep',
    title: 'Northwind check-in brief ready for 11:30 AM',
    detail: 'Auto-assembled agenda covering webhook retries and audit exports from Gmail + HubSpot.',
    sourceAppId: 'google-calendar',
    sourceLabel: 'Google Calendar',
    targetTab: 'meetings',
    targetId: 'meeting-2',
  },
  {
    id: 'hl-4',
    category: 'Engineering',
    title: 'Dynamic options caching cut latency by 38%',
    detail: '4 pull requests are green in CI and linked to Linear sprint 14.',
    sourceAppId: 'linear',
    sourceLabel: 'Linear',
    targetTab: 'inbox',
    targetId: 'email-4',
  },
]

export const DEMO_UNIFIED_FEED: DemoFeedItem[] = [
  {
    id: 'feed-1',
    sourceAppId: 'gmail',
    sourceLabel: 'Gmail',
    timestamp: '9:14 AM',
    title: 'Maya Patel requested Q2 launch sign-off',
    detail: 'AI drafted 3 reply options and linked Notion launch spec.',
    targetTab: 'inbox',
  },
  {
    id: 'feed-2',
    sourceAppId: 'slack',
    sourceLabel: 'Slack',
    timestamp: '8:50 AM',
    title: 'SSO audit report shared in #sec-reviews',
    detail: 'Action item extracted: verify domain warning copy.',
    targetTab: 'tasks',
  },
  {
    id: 'feed-3',
    sourceAppId: 'zoom',
    sourceLabel: 'Zoom',
    timestamp: '8:30 AM',
    title: 'Q2 Roadmap recap generated',
    detail: '3 key decisions and 2 follow-up tasks summarized.',
    targetTab: 'meetings',
  },
  {
    id: 'feed-4',
    sourceAppId: 'google-calendar',
    sourceLabel: 'Google Calendar',
    timestamp: '8:05 AM',
    title: 'Northwind check-in pre-read assembled',
    detail: 'Merged customer email questions with HubSpot renewal note.',
    targetTab: 'meetings',
  },
  {
    id: 'feed-5',
    sourceAppId: 'linear',
    sourceLabel: 'Linear',
    timestamp: '7:48 AM',
    title: 'Sprint 14 milestone moved to In Review',
    detail: 'ENG-248 linked automatically to Maya’s launch email.',
    targetTab: 'tasks',
  },
  {
    id: 'feed-6',
    sourceAppId: 'github',
    sourceLabel: 'GitHub',
    timestamp: '7:30 AM',
    title: '4 pull requests green and awaiting review',
    detail: 'Included in your weekly engineering digest.',
    targetTab: 'inbox',
  },
  {
    id: 'feed-7',
    sourceAppId: 'notion',
    sourceLabel: 'Notion',
    timestamp: '7:15 AM',
    title: 'Q2 launch spec updated with webinar schedule',
    detail: 'Referenced in daily executive briefing.',
    targetTab: 'briefing',
  },
  {
    id: 'feed-8',
    sourceAppId: 'hubspot',
    sourceLabel: 'HubSpot',
    timestamp: '7:00 AM',
    title: 'Northwind renewal context attached',
    detail: 'Flagged for your 11:30 AM customer check-in.',
    targetTab: 'meetings',
  },
]

export type DemoTabId = 'overview' | 'briefing' | 'inbox' | 'tasks' | 'meetings' | 'apps'

export type DemoReplyTone = 'concise' | 'friendly' | 'detailed'

export type DemoBriefingMode = 'executive' | 'action-first' | 'detailed'

export type DemoPriority = 'urgent' | 'high' | 'medium' | 'normal' | 'low'

export type DemoAppCategory = 'Email' | 'Calendar' | 'Chat' | 'Docs' | 'Engineering' | 'CRM'

export interface DemoApp {
  id: string
  name: string
  category: DemoAppCategory
  description: string
  sampleItemsCount: number
  defaultEnabled: boolean
  capabilities: string[]
}

export interface DemoEmail {
  id: string
  senderName: string
  senderRole: string
  senderEmail: string
  initials: string
  subject: string
  preview: string
  body: string
  receivedAt: string
  priority: 'urgent' | 'normal' | 'low'
  unread: boolean
  starred: boolean
  archived: boolean
  sourceAppId: string
  sourceLabel: string
  relatedApps: string[]
  aiSummary: string[]
  suggestedReplies: Record<DemoReplyTone, string>
}

export interface DemoTask {
  id: string
  title: string
  sourceAppId: string
  sourceLabel: string
  dueLabel: string
  priority: 'urgent' | 'high' | 'medium' | 'low'
  completed: boolean
  context: string
}

export interface DemoMeetingActionItem {
  id: string
  text: string
  owner: string
}

export interface DemoMeeting {
  id: string
  title: string
  timeRange: string
  duration: string
  sourceAppId: string
  sourceLabel: string
  status: 'recap' | 'upcoming'
  attendees: { name: string; initials: string }[]
  summary: string
  decisions: string[]
  actionItems: DemoMeetingActionItem[]
  linkedApps: string[]
}

export interface DemoAudioChapter {
  id: string
  title: string
  startSec: number
  endSec: number
  text: string
}

export interface DemoBriefingHighlight {
  id: string
  category: string
  title: string
  detail: string
  sourceAppId: string
  sourceLabel: string
  targetTab: DemoTabId
  targetId: string
}

export interface DemoFeedItem {
  id: string
  sourceAppId: string
  sourceLabel: string
  timestamp: string
  title: string
  detail: string
  targetTab: DemoTabId
}
