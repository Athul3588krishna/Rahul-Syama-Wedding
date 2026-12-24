import React, { useEffect, useRef, useState } from 'react'
import { Pause, Play, RotateCcw } from 'lucide-react'

const AUDIO_SRC = `${import.meta.env.BASE_URL}assets/audio/wedding-music.mp3`
const MAX_PLAY_SECONDS = 30
const FADE_OUT_AT_SECONDS = 28
const TARGET_VOLUME = 0.5

export default function BackgroundMusic({ startTrigger = false }) {
  const audioRef = useRef(null)
  const fadeTimerRef = useRef(null)
  const hasAutoStartedRef = useRef(false)
  const fadingOutRef = useRef(false)

  const [status, setStatus] = useState('idle') // 'idle' | 'playing' | 'paused' | 'ended'
  const [elapsed, setElapsed] = useState(0)
  const [audioFailed, setAudioFailed] = useState(false)

  const clearFade = () => {
    if (fadeTimerRef.current) {
      clearInterval(fadeTimerRef.current)
      fadeTimerRef.current = null
    }
  }

  const fadeVolume = (audio, targetVol, durationMs = 700, onDone) => {
    clearFade()
    const steps = 14
    const stepMs = Math.max(25, Math.floor(durationMs / steps))
    const delta = (targetVol - audio.volume) / steps
    let count = 0

    fadeTimerRef.current = setInterval(() => {
      count += 1
      const next = count >= steps ? targetVol : Math.max(0, Math.min(0.6, audio.volume + delta))
      audio.volume = next
      if (count >= steps) {
        clearFade()
        if (onDone) onDone()
      }
    }, stepMs)
  }

  const finishAtLimit = () => {
    const audio = audioRef.current
    clearFade()
    fadingOutRef.current = false
    if (audio) {
      audio.pause()
      audio.currentTime = 0
      audio.volume = 0
    }
    setElapsed(MAX_PLAY_SECONDS)
    setStatus('ended')
  }

  const startPlayback = async (fromStart = false) => {
    const audio = audioRef.current
    if (!audio || audioFailed) return
    clearFade()
    fadingOutRef.current = false

    if (fromStart || status === 'ended' || audio.currentTime >= MAX_PLAY_SECONDS) {
      audio.currentTime = 0
      setElapsed(0)
    }

    try {
      audio.volume = 0
      await audio.play()
      setStatus('playing')
      fadeVolume(audio, TARGET_VOLUME, 700)
    } catch {
      setStatus('idle')
    }
  }

  const pausePlayback = () => {
    const audio = audioRef.current
    if (!audio) return
    fadingOutRef.current = false
    fadeVolume(audio, 0, 400, () => {
      audio.pause()
      setStatus('paused')
    })
  }

  const replayAudio = () => {
    startPlayback(true)
  }

  useEffect(() => {
    if (startTrigger && !hasAutoStartedRef.current && !audioFailed) {
      hasAutoStartedRef.current = true
      startPlayback(true)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [startTrigger])

  useEffect(() => {
    return () => clearFade()
  }, [])

  const handleTimeUpdate = () => {
    const audio = audioRef.current
    if (!audio || status !== 'playing') return

    const current = Math.min(MAX_PLAY_SECONDS, audio.currentTime)
    setElapsed(current)

    if (audio.currentTime >= MAX_PLAY_SECONDS) {
      finishAtLimit()
      return
    }

    if (audio.currentTime >= FADE_OUT_AT_SECONDS && !fadingOutRef.current) {
      fadingOutRef.current = true
      const remainingMs = Math.max(250, (MAX_PLAY_SECONDS - audio.currentTime) * 1000)
      fadeVolume(audio, 0, remainingMs, finishAtLimit)
    }
  }

  const handleEnded = () => {
    finishAtLimit()
  }

  const togglePlay = () => {
    if (audioFailed) return
    if (status === 'playing') {
      pausePlayback()
    } else if (status === 'ended') {
      replayAudio()
    } else {
      startPlayback(false)
    }
  }

  const progress = Math.max(0, Math.min(1, elapsed / MAX_PLAY_SECONDS))
  const circumference = 2 * Math.PI * 19
  const dashOffset = circumference * (1 - progress)

  return (
    <>
      <audio
        ref={audioRef}
        src={AUDIO_SRC}
        preload="none"
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleEnded}
        onError={() => {
          setAudioFailed(true)
          setStatus('idle')
        }}
      />

      {!audioFailed && (
        <div className="fixed bottom-3 right-3 z-50 flex items-center gap-2 sm:bottom-4 sm:right-4">
          {/* Replay Pill when finished, or subtle Replay icon anytime after starting */}
          {status === 'ended' ? (
            <button
              type="button"
              onClick={replayAudio}
              aria-label="Replay wedding audio (30 seconds)"
              className="inline-flex h-11 items-center gap-2 rounded-full border border-foil-300/85 bg-peacock-900/90 px-4 font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-foil-100 shadow-seal backdrop-blur-md transition hover:scale-105 hover:border-foil-100 hover:bg-peacock-800"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Replay Audio</span>
            </button>
          ) : (
            <>
              {(status === 'playing' || status === 'paused') && (
                <button
                  type="button"
                  onClick={replayAudio}
                  aria-label="Replay audio from start"
                  title="Replay audio"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-aqua-300/60 bg-peacock-900/90 text-aqua-50 shadow-seal backdrop-blur-md transition hover:scale-105 hover:border-foil-200 hover:text-foil-100"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
              )}

              <button
                type="button"
                onClick={togglePlay}
                aria-label={status === 'playing' ? 'Pause wedding audio' : 'Play wedding audio (30s)'}
                title={status === 'playing' ? 'Pause audio' : 'Play audio (30s)'}
                className="relative flex h-11 w-11 items-center justify-center rounded-full border border-foil-300/80 bg-peacock-900/90 text-foil-100 shadow-seal backdrop-blur-md transition hover:scale-105 hover:border-foil-100 hover:bg-peacock-800"
              >
                {/* Subtle 30s Gold Progress Ring */}
                <svg
                  viewBox="0 0 44 44"
                  className="pointer-events-none absolute inset-0 h-full w-full -rotate-90"
                  aria-hidden="true"
                >
                  <circle
                    cx="22"
                    cy="22"
                    r="19"
                    fill="none"
                    stroke="rgba(246, 216, 129, 0.22)"
                    strokeWidth="2"
                  />
                  {progress > 0 && (
                    <circle
                      cx="22"
                      cy="22"
                      r="19"
                      fill="none"
                      stroke="#f6d881"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeDasharray={circumference}
                      strokeDashoffset={dashOffset}
                    />
                  )}
                </svg>

                {status === 'playing' ? (
                  <Pause className="relative z-10 h-4 w-4" />
                ) : (
                  <Play className="relative z-10 ml-0.5 h-4 w-4" />
                )}
              </button>
            </>
          )}
        </div>
      )}
    </>
  )
}
