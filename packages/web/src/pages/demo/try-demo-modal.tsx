import { Sparkles } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { Badge } from '@/components/ui/badge'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { DemoEmailForm } from './demo-email-form'

export function TryDemoModal({ open, onOpenChange }: TryDemoModalProps) {
  const { t } = useTranslation()
  const navigate = useNavigate()

  const handleSubmitEmail = (email: string) => {
    onOpenChange(false)
    navigate('/demo', { state: { email } })
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader className="space-y-2 text-left">
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="border-primary/30 bg-primary/5 text-primary">
              <Sparkles className="h-3 w-3" />
              <span>{t('Interactive sample demo')}</span>
            </Badge>
          </div>
          <DialogTitle className="text-xl font-bold tracking-tight">
            {t('Explore InboxFM in seconds')}
          </DialogTitle>
          <DialogDescription className="text-xs leading-relaxed text-muted-foreground">
            {t(
              'Enter your email to preview a personalized sample dashboard, AI daily work briefing, audio player, and unified inbox — no signup required.'
            )}
          </DialogDescription>
        </DialogHeader>

        <DemoEmailForm autoFocus onSubmitEmail={handleSubmitEmail} />
      </DialogContent>
    </Dialog>
  )
}

export interface TryDemoModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}
