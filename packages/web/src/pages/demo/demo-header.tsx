import { ArrowRight, LogOut, Menu, Search } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

export function DemoHeader({
  searchQuery,
  onSearchChange,
  onOpenMobileMenu,
  onExitDemo,
}: DemoHeaderProps) {
  const { t } = useTranslation()

  return (
    <header className="sticky top-0 z-20 flex h-14 shrink-0 items-center justify-between gap-3 border-b border-border bg-card/80 px-4 backdrop-blur-xs sm:px-6">
      <div className="flex items-center gap-2.5 flex-1 min-w-0 max-w-md">
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          onClick={onOpenMobileMenu}
          aria-label={t('Open demo menu')}
          className="lg:hidden shrink-0"
        >
          <Menu className="h-4 w-4" />
        </Button>

        <Input
          thin
          icon={<Search className="h-3.5 w-3.5" />}
          placeholder={t('Search sample emails, tasks, apps...')}
          aria-label={t('Search sample emails, tasks, apps...')}
          value={searchQuery}
          onChange={(event) => onSearchChange(event.target.value)}
        />
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <Badge variant="warning" dot className="hidden sm:inline-flex text-[11px] font-medium py-0.5">
          {t('Demo mode · Sample data')}
        </Badge>

        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={onExitDemo}
          className="hidden sm:inline-flex"
        >
          <LogOut className="h-3.5 w-3.5" />
          <span>{t('Exit demo')}</span>
        </Button>

        <Button size="sm" asChild className="font-semibold">
          <Link to="/login">
            <span>{t('Create Your Account')}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </Button>
      </div>
    </header>
  )
}

export interface DemoHeaderProps {
  searchQuery: string
  onSearchChange: (value: string) => void
  onOpenMobileMenu: () => void
  onExitDemo: () => void
}
