import React, { useEffect, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'

const AUDIO_SRC = '/assets/audio/wedding-music.m4a'

export default function BackgroundMusic({ startTrigger = false }) {
  const audioRef = useRef(null)
  const fadeTimerRef = useRef(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [audioFailed, setAudioFailed] = useState(false)

  const clearFade = () => {
    if (fadeTimerRef.current) {
      clearInterval(fadeTimerRef.current)
      fadeTimerRef.current = null
    }
  }

  const fadeVolume = (audio, targetVol, onDone) => {
    clearFade()
    const step = targetVol > audio.volume ? 0.045 : -0.05
    fadeTimerRef.current = setInterval(() => {
      const next = Math.max(0, Math.min(0.6, audio.volume + step))
      audio.volume = next
      if ((step > 0 && next >= targetVol) || (step < 0 && next <= targetVol)) {
        clearFade()
        if (onDone) onDone()
      }
    }, 55)
  }

  const startPlayback = async () => {
    const audio = audioRef.current
    if (!audio || audioFailed) return
    try {
      audio.volume = 0
      await audio.play()
      setIsPlaying(true)
      fadeVolume(audio, 0.52)
    } catch {
      setIsPlaying(false)
    }
  }

  const pausePlayback = () => {
    const audio = audioRef.current
    if (!audio) return
    fadeVolume(audio, 0, () => {
      audio.pause()
      setIsPlaying(false)
    })
  }

  useEffect(() => {
    if (startTrigger && !isPlaying && !audioFailed) {
      startPlayback()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [startTrigger])

  useEffect(() => {
    return () => clearFade()
  }, [])

  const togglePlay = () => {
    if (audioFailed) return
    if (isPlaying) {
      pausePlayback()
    } else {
      startPlayback()
    }
  }

  return (
    <>
      <audio
        ref={audioRef}
        src={AUDIO_SRC}
        loop
        preload="none"
        onError={() => {
          setAudioFailed(true)
          setIsPlaying(false)
        }}
      />

      {!audioFailed && (
        <button
          type="button"
          onClick={togglePlay}
          aria-label={isPlaying ? 'Pause wedding music' : 'Play wedding music'}
          title={isPlaying ? 'Pause music' : 'Play music'}
          className="fixed bottom-4 right-4 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-gold-300/75 bg-maroon-950/90 text-gold-200 shadow-[0_8px_24px_rgba(0,0,0,0.45)] backdrop-blur-md transition hover:scale-105 hover:border-gold-200 hover:bg-maroon-900"
        >
          {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="ml-0.5 h-4 w-4" />}
        </button>
      )}
    </>
  )
}
