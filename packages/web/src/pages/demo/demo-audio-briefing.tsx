import { Headphones, Pause, Play, RotateCcw, Volume2, VolumeX } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils/cn'
import {
  DEMO_AUDIO_DURATION_SECONDS,
  DEMO_WAVEFORM_BARS,
  demoHelpers,
  type DemoAudioChapter,
} from './demo-data'

function stopSpeechSynthesis(): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return
  }
  try {
    window.speechSynthesis.cancel()
  } catch {
    // Ignore synthesis cancellation errors in restricted environments
  }
}

function speakChaptersFrom({
  chapters,
  startSeconds,
  rate,
}: {
  chapters: DemoAudioChapter[]
  startSeconds: number
  rate: number
}): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return
  }
  try {
    window.speechSynthesis.cancel()
    const remaining = chapters.filter((chapter) => chapter.endSec > startSeconds)
    const combinedText = remaining.map((chapter) => chapter.text).join(' ')
    if (!combinedText) {
      return
    }
    const utterance = new SpeechSynthesisUtterance(combinedText)
    utterance.rate = rate
    utterance.pitch = 1
    utterance.lang = 'en-US'
    window.speechSynthesis.speak(utterance)
  } catch {
    // Gracefully fall back to visual playback when speech synthesis is unavailable
  }
}

export function DemoAudioBriefing({ email, compact = false }: DemoAudioBriefingProps) {
  const { t } = useTranslation()
  const chapters = useMemo(() => demoHelpers.buildAudioTranscript({ email }), [email])

  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [playbackRate, setPlaybackRate] = useState<number>(1)
  const [isMuted, setIsMuted] = useState(false)

  const currentTimeRef = useRef(0)
  currentTimeRef.current = currentTime

  const activeChapter = useMemo(() => {
    return (
      chapters.find((chapter) => currentTime >= chapter.startSec && currentTime < chapter.endSec) ??
      chapters[chapters.length - 1]
    )
  }, [chapters, currentTime])

  useEffect(() => {
    if (!isPlaying) {
      return
    }

    const tickMs = 200
    const timer = window.setInterval(() => {
      setCurrentTime((previous) => {
        const next = previous + (tickMs / 1000) * playbackRate
        if (next >= DEMO_AUDIO_DURATION_SECONDS) {
          stopSpeechSynthesis()
          setIsPlaying(false)
          return DEMO_AUDIO_DURATION_SECONDS
        }
        return next
      })
    }, tickMs)

    return () => {
      window.clearInterval(timer)
    }
  }, [isPlaying, playbackRate])

  useEffect(() => {
    return () => {
      stopSpeechSynthesis()
    }
  }, [])

  const progressRatio = Math.min(1, Math.max(0, currentTime / DEMO_AUDIO_DURATION_SECONDS))

  const handleTogglePlay = () => {
    if (isPlaying) {
      stopSpeechSynthesis()
      setIsPlaying(false)
      return
    }

    const startFrom = currentTime >= DEMO_AUDIO_DURATION_SECONDS - 0.1 ? 0 : currentTime
    setCurrentTime(startFrom)
    setIsPlaying(true)
    if (!isMuted) {
      speakChaptersFrom({ chapters, startSeconds: startFrom, rate: playbackRate })
    }
  }

  const handleSeek = (targetSeconds: number) => {
    const clamped = Math.min(DEMO_AUDIO_DURATION_SECONDS, Math.max(0, targetSeconds))
    setCurrentTime(clamped)
    if (isPlaying) {
      if (!isMuted) {
        speakChaptersFrom({ chapters, startSeconds: clamped, rate: playbackRate })
      } else {
        stopSpeechSynthesis()
      }
    }
  }

  const handleRestart = () => {
    handleSeek(0)
    if (!isPlaying) {
      setIsPlaying(true)
      if (!isMuted) {
        speakChaptersFrom({ chapters, startSeconds: 0, rate: playbackRate })
      }
    }
  }

  const handleToggleMute = () => {
    const nextMuted = !isMuted
    setIsMuted(nextMuted)
    if (nextMuted) {
      stopSpeechSynthesis()
    } else if (isPlaying) {
      speakChaptersFrom({ chapters, startSeconds: currentTimeRef.current, rate: playbackRate })
    }
  }

  const handleCycleSpeed = () => {
    const currentIndex = SPEED_OPTIONS.indexOf(playbackRate)
    const nextRate = SPEED_OPTIONS[(currentIndex + 1) % SPEED_OPTIONS.length]
    setPlaybackRate(nextRate)
    if (isPlaying && !isMuted) {
      speakChaptersFrom({ chapters, startSeconds: currentTimeRef.current, rate: nextRate })
    }
  }

  return (
    <div className="rounded-lg border border-primary/25 bg-primary/5 p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <Headphones className="h-4 w-4" />
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <p className="text-sm font-semibold text-foreground truncate">
                {t('Morning Audio Briefing')}
              </p>
              <Badge variant="outline" className="text-[10px] border-primary/30 bg-card text-primary">
                {t('Sample audio')}
              </Badge>
            </div>
            <p className="text-[11px] text-muted-foreground truncate">
              {t('Simulated AI voice preview · {{duration}} total', {
                duration: demoHelpers.formatDuration(DEMO_AUDIO_DURATION_SECONDS),
              })}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <Button
            type="button"
            variant="outline"
            size="xs"
            onClick={handleCycleSpeed}
            aria-label={t('Change playback speed')}
            className="font-mono text-[11px] bg-card"
          >
            {playbackRate}x
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            onClick={handleToggleMute}
            aria-label={isMuted ? t('Unmute audio briefing') : t('Mute audio briefing')}
          >
            {isMuted ? (
              <VolumeX className="h-4 w-4 text-muted-foreground" />
            ) : (
              <Volume2 className="h-4 w-4 text-foreground" />
            )}
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            onClick={handleRestart}
            aria-label={t('Restart audio briefing')}
          >
            <RotateCcw className="h-3.5 w-3.5 text-muted-foreground" />
          </Button>
        </div>
      </div>

      {/* Controls + Waveform */}
      <div className="flex items-center gap-3 rounded-md border border-border/80 bg-card p-3">
        <Button
          type="button"
          size="icon"
          onClick={handleTogglePlay}
          aria-label={isPlaying ? t('Pause sample audio briefing') : t('Play sample audio briefing')}
          className="h-10 w-10 shrink-0 rounded-full"
        >
          {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
        </Button>

        <div className="flex-1 min-w-0 space-y-2">
          <div
            className="flex h-9 items-end gap-[2px] overflow-hidden cursor-pointer"
            aria-hidden="true"
            onClick={(event) => {
              const rect = event.currentTarget.getBoundingClientRect()
              if (rect.width > 0) {
                const ratio = (event.clientX - rect.left) / rect.width
                handleSeek(ratio * DEMO_AUDIO_DURATION_SECONDS)
              }
            }}
          >
            {DEMO_WAVEFORM_BARS.map((heightPct, index) => {
              const barRatio = index / DEMO_WAVEFORM_BARS.length
              const isPlayed = barRatio <= progressRatio
              return (
                <div
                  key={index}
                  className={cn(
                    'flex-1 rounded-full transition-colors duration-150',
                    isPlayed ? 'bg-primary' : 'bg-muted-foreground/25',
                    isPlaying && isPlayed && 'animate-pulse'
                  )}
                  style={{ height: `${heightPct}%` }}
                />
              )
            })}
          </div>

          <div className="flex items-center gap-2">
            <span className="w-9 text-[11px] font-mono text-muted-foreground">
              {demoHelpers.formatDuration(currentTime)}
            </span>
            <input
              type="range"
              min={0}
              max={DEMO_AUDIO_DURATION_SECONDS}
              step={1}
              value={Math.floor(currentTime)}
              aria-label={t('Seek audio briefing')}
              onChange={(event) => handleSeek(Number(event.target.value))}
              className="h-1.5 flex-1 cursor-pointer accent-primary"
            />
            <span className="w-9 text-right text-[11px] font-mono text-muted-foreground">
              {demoHelpers.formatDuration(DEMO_AUDIO_DURATION_SECONDS)}
            </span>
          </div>
        </div>
      </div>

      {/* Chapter buttons */}
      <div className="flex flex-wrap items-center gap-1.5">
        {chapters.map((chapter) => {
          const isActive = activeChapter?.id === chapter.id
          return (
            <button
              key={chapter.id}
              type="button"
              onClick={() => handleSeek(chapter.startSec)}
              className={cn(
                'inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer',
                isActive
                  ? 'border-primary/40 bg-primary/10 text-primary'
                  : 'border-border bg-card text-muted-foreground hover:bg-muted hover:text-foreground'
              )}
            >
              <span className="font-mono text-[10px] opacity-80">
                {demoHelpers.formatDuration(chapter.startSec)}
              </span>
              <span>{t(chapter.title)}</span>
            </button>
          )
        })}
      </div>

      {!compact && activeChapter && (
        <div
          role="status"
          aria-live="polite"
          className="rounded-md border border-border/80 bg-card p-3 text-xs leading-relaxed text-muted-foreground"
        >
          <span className="font-semibold text-foreground">{t(activeChapter.title)}: </span>
          {activeChapter.text}
        </div>
      )}
    </div>
  )
}

const SPEED_OPTIONS = [1, 1.25, 1.5, 2]

export interface DemoAudioBriefingProps {
  email: string
  compact?: boolean
}
