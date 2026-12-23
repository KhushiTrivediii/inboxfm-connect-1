import {
  Blocks,
  Briefcase,
  Calendar,
  FileText,
  GitPullRequest,
  Kanban,
  Mail,
  MessageSquare,
  Video,
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils/cn'

function getAppIcon(appId: string): React.ComponentType<{ className?: string }> {
  switch (appId) {
    case 'gmail':
      return Mail
    case 'google-calendar':
      return Calendar
    case 'slack':
      return MessageSquare
    case 'notion':
      return FileText
    case 'linear':
      return Kanban
    case 'github':
      return GitPullRequest
    case 'zoom':
      return Video
    case 'hubspot':
      return Briefcase
    default:
      return Blocks
  }
}

export function DemoAppIcon({ appId, className }: DemoAppIconProps) {
  const Icon = getAppIcon(appId)
  return <Icon className={cn('h-3.5 w-3.5', className)} />
}

export function DemoAppChip({ appId, label, className }: DemoAppChipProps) {
  return (
    <Badge
      variant="outline"
      className={cn(
        'gap-1 rounded-md border-border/80 bg-muted/40 px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground',
        className
      )}
    >
      <DemoAppIcon appId={appId} className="h-3 w-3 text-primary" />
      <span>{label}</span>
    </Badge>
  )
}

export interface DemoAppIconProps {
  appId: string
  className?: string
}

export interface DemoAppChipProps {
  appId: string
  label: string
  className?: string
}
