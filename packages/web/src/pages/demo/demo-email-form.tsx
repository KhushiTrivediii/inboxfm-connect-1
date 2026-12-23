import { ArrowRight, Mail, ShieldCheck } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { z } from 'zod'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils/cn'

const demoEmailSchema = z.object({
  email: z.string().trim().min(1, 'demoEmailRequired').pipe(z.email('demoEmailInvalid')),
})

export function DemoEmailForm({
  onSubmitEmail,
  initialEmail = '',
  className,
  autoFocus = false,
}: DemoEmailFormProps) {
  const { t } = useTranslation()
  const [email, setEmail] = useState(initialEmail)
  const [errorKey, setErrorKey] = useState<string | null>(null)
  const [isPreparing, setIsPreparing] = useState(false)

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const parsed = demoEmailSchema.safeParse({ email })
    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0]
      setErrorKey(firstIssue?.message ?? 'demoEmailInvalid')
      return
    }

    setErrorKey(null)
    setIsPreparing(true)

    window.setTimeout(() => {
      onSubmitEmail(parsed.data.email)
      setIsPreparing(false)
    }, DEMO_TRANSITION_MS)
  }

  return (
    <form onSubmit={handleSubmit} noValidate className={cn('space-y-4', className)}>
      <div className="space-y-1.5">
        <label htmlFor="demo-email-input" className="text-xs font-semibold text-foreground">
          {t('Work or personal email')}
        </label>
        <Input
          id="demo-email-input"
          type="email"
          autoComplete="email"
          autoFocus={autoFocus}
          icon={<Mail className="h-4 w-4" />}
          placeholder={t('you@company.com')}
          value={email}
          disabled={isPreparing}
          aria-invalid={errorKey !== null}
          aria-describedby={errorKey ? 'demo-email-error' : 'demo-email-note'}
          className={cn(errorKey && 'border-destructive focus-visible:ring-destructive/40')}
          onChange={(event) => {
            setEmail(event.target.value)
            if (errorKey) {
              setErrorKey(null)
            }
          }}
        />
        {errorKey && (
          <p id="demo-email-error" role="alert" className="text-xs font-medium text-destructive">
            {t(errorKey)}
          </p>
        )}
      </div>

      <Button type="submit" size="lg" loading={isPreparing} className="w-full font-semibold">
        {isPreparing ? (
          <span>{t('Preparing your sample workspace...')}</span>
        ) : (
          <>
            <span>{t('Experience InboxFM')}</span>
            <ArrowRight className="h-4 w-4" />
          </>
        )}
      </Button>

      <div id="demo-email-note" className="flex items-start gap-2 rounded-md border border-border/80 bg-muted/40 p-2.5">
        <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
        <p className="text-[11px] leading-relaxed text-muted-foreground">
          {t(
            'This is an interactive demo with sample data only. No account is created, no external apps are connected, and your email is only used in this session.'
          )}
        </p>
      </div>
    </form>
  )
}

const DEMO_TRANSITION_MS = 450

export interface DemoEmailFormProps {
  onSubmitEmail: (email: string) => void
  initialEmail?: string
  className?: string
  autoFocus?: boolean
}
