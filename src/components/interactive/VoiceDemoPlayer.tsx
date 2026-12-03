"use client";

import * as React from "react";
import { useReducedMotion } from "framer-motion";
import { Pause, Play, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

export interface TranscriptLine {
  speaker: string;
  text: string;
  startSec: number;
  endSec: number;
}

export const defaultVoiceTranscript: TranscriptLine[] = [
  {
    speaker: "AI",
    text: "Thank you for calling Bright Smile Dental, this is Ava. How can I help you today?",
    startSec: 0,
    endSec: 4.5,
  },
  {
    speaker: "Caller",
    text: "Hi, I'd like to book a cleaning for next week.",
    startSec: 4.5,
    endSec: 7.5,
  },
  {
    speaker: "AI",
    text: "Of course. Are you a new or existing patient?",
    startSec: 7.5,
    endSec: 10.5,
  },
  {
    speaker: "Caller",
    text: "New patient.",
    startSec: 10.5,
    endSec: 12.5,
  },
  {
    speaker: "AI",
    text: "Welcome! I have Tuesday at 10 AM or Wednesday at 3 PM. Which works better?",
    startSec: 12.5,
    endSec: 17.5,
  },
  {
    speaker: "Caller",
    text: "Tuesday at 10.",
    startSec: 17.5,
    endSec: 19.5,
  },
  {
    speaker: "AI",
    text: "Booked. I'll text you a confirmation and a reminder the day before. Anything else I can help with?",
    startSec: 19.5,
    endSec: 25,
  },
];

const WAVE_BARS = [
  32, 54, 42, 78, 60, 88, 48, 72, 92, 64, 46, 82, 70, 52, 86, 60, 40, 74, 58, 84,
  45, 68, 50, 36,
];

interface VoiceDemoPlayerProps {
  hasAudioFile?: boolean;
  compact?: boolean;
  title?: string;
}

export function VoiceDemoPlayer({
  hasAudioFile = false,
  compact = false,
  title = "Bright Smile Dental · After-Hours Receptionist",
}: VoiceDemoPlayerProps) {
  const audioRef = React.useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = React.useState(false);
  const [currentSec, setCurrentSec] = React.useState(0);
  const prefersReduced = useReducedMotion();
  const durationSec = 25;

  React.useEffect(() => {
    if (!isPlaying) return;
    if (hasAudioFile && audioRef.current) return;

    const timer = window.setInterval(() => {
      setCurrentSec((prev) => {
        if (prev + 0.25 >= durationSec) {
          setIsPlaying(false);
          return 0;
        }
        return prev + 0.25;
      });
    }, 250);
    return () => window.clearInterval(timer);
  }, [isPlaying, hasAudioFile]);

  const togglePlay = async () => {
    trackEvent("demo_interaction", {
      tab: "voice",
      action: isPlaying ? "pause" : "play",
    });

    if (isPlaying) {
      audioRef.current?.pause();
      setIsPlaying(false);
      return;
    }

    if (hasAudioFile && audioRef.current) {
      try {
        await audioRef.current.play();
        setIsPlaying(true);
        return;
      } catch {
        // Fall through to synchronized transcript playback
      }
    }
    setIsPlaying(true);
  };

  const activeLineIndex = defaultVoiceTranscript.findIndex(
    (line) => currentSec >= line.startSec && currentSec < line.endSec
  );

  return (
    <div className={cn("grid gap-5", compact ? "grid-cols-1" : "lg:grid-cols-12")}>
      {hasAudioFile && (
        <audio
          ref={audioRef}
          src="/demo/voice-demo.mp3"
          preload="none"
          onTimeUpdate={(e) => setCurrentSec(e.currentTarget.currentTime)}
          onEnded={() => {
            setIsPlaying(false);
            setCurrentSec(0);
          }}
        />
      )}

      {/* Player Card */}
      <div
        className={cn(
          "flex flex-col justify-between rounded-2xl border border-border bg-bg-deep/85 p-5",
          !compact && "lg:col-span-5"
        )}
      >
        <div>
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-bg-surface px-3 py-1 text-[11px] font-semibold text-orange-light">
              <span className="h-1.5 w-1.5 rounded-[2px] bg-brand-orange" />
              Demo call using sample data
            </span>
            <span className="text-xs font-mono text-text-muted">
              0:{Math.floor(currentSec).toString().padStart(2, "0")} / 0:25
            </span>
          </div>

          <h3 className="mt-4 font-heading text-lg font-bold text-text-primary">
            {title}
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-text-muted">
            Press play to follow the live call progression and synced transcript.
          </p>

          {/* Waveform Bars */}
          <div
            aria-hidden="true"
            className="mt-5 flex h-14 items-end justify-between gap-1 rounded-xl border border-border/70 bg-bg-surface/50 px-3 py-2"
          >
            {WAVE_BARS.map((height, i) => {
              const progressRatio = currentSec / durationSec;
              const barPassed = i / WAVE_BARS.length <= progressRatio;
              return (
                <span
                  key={i}
                  className={cn(
                    "w-full rounded-full transition-all duration-150",
                    barPassed ? "bg-brand-orange" : "bg-border"
                  )}
                  style={{
                    height: `${
                      isPlaying && !prefersReduced
                        ? Math.max(
                            20,
                            (height + ((i * 7 + Math.floor(currentSec * 6)) % 25)) %
                              95
                          )
                        : height
                    }%`,
                  }}
                />
              );
            })}
          </div>
        </div>

        <div className="mt-5 flex items-center gap-3">
          <Button type="button" onClick={togglePlay} size="md" className="flex-1">
            {isPlaying ? (
              <>
                <Pause className="h-4 w-4" /> Pause Demo
              </>
            ) : (
              <>
                <Play className="h-4 w-4" /> Play Sample Call
              </>
            )}
          </Button>
          <Button
            type="button"
            variant="secondary"
            size="md"
            aria-label="Restart audio demo"
            onClick={() => {
              if (audioRef.current) audioRef.current.currentTime = 0;
              setCurrentSec(0);
              setIsPlaying(false);
            }}
          >
            <RotateCcw className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Synced Transcript */}
      <div
        className={cn(
          "rounded-2xl border border-border bg-bg-deep/85 p-5",
          !compact && "lg:col-span-7"
        )}
      >
        <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-text-muted">
          Synced Call Transcript
        </p>
        <div
          className={cn(
            "space-y-2 overflow-y-auto pr-1",
            compact ? "max-h-[210px]" : "max-h-[290px]"
          )}
        >
          {defaultVoiceTranscript.map((line, index) => {
            const isActive = isPlaying && activeLineIndex === index;
            return (
              <button
                key={index}
                type="button"
                onClick={() => {
                  setCurrentSec(line.startSec);
                  if (audioRef.current && hasAudioFile) {
                    audioRef.current.currentTime = line.startSec;
                  }
                }}
                className={cn(
                  "w-full rounded-xl border px-3.5 py-2.5 text-left text-sm transition-all cursor-pointer",
                  isActive
                    ? "border-brand-orange/60 bg-bg-surface text-text-primary shadow-[0_0_16px_rgba(255,106,0,0.12)]"
                    : "border-transparent bg-bg-surface/40 text-text-secondary hover:border-border"
                )}
              >
                <span
                  className={cn(
                    "mr-2 inline-block text-xs font-bold uppercase tracking-wide",
                    line.speaker === "AI"
                      ? "text-orange-light"
                      : "text-text-muted"
                  )}
                >
                  {line.speaker}:
                </span>
                <span>&ldquo;{line.text}&rdquo;</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
