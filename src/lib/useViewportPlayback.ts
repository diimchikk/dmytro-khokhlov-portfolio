import { useCallback, useEffect, useRef } from "react";
import type { Dispatch, SetStateAction } from "react";

interface ViewportPlaybackOptions {
  stepIndex: number;
  stepCount: number;
  isPlaying: boolean;
  setIsPlaying: Dispatch<SetStateAction<boolean>>;
}

type PlaybackMode = "auto" | "manual";

/** Starts a story when it enters view, pauses automatic playback offscreen,
 * and lets any deliberate control interaction take ownership of playback. */
export function useViewportPlayback<T extends HTMLElement>({
  stepIndex,
  stepCount,
  isPlaying,
  setIsPlaying,
}: ViewportPlaybackOptions) {
  const elementRef = useRef<T>(null);
  const stateRef = useRef({ stepIndex, stepCount, isPlaying, setIsPlaying });
  const modeRef = useRef<PlaybackMode | null>(null);
  const playingRef = useRef(isPlaying);

  stateRef.current = { stepIndex, stepCount, isPlaying, setIsPlaying };
  playingRef.current = isPlaying;

  const takeManualControl = useCallback(() => {
    modeRef.current = "manual";
  }, []);

  useEffect(() => {
    const element = elementRef.current;
    if (!element || typeof IntersectionObserver === "undefined") return;

    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let isVisible = false;

    const syncPlayback = () => {
      const state = stateRef.current;
      const isComplete = state.stepIndex >= state.stepCount - 1;

      if (motionPreference.matches) {
        if (modeRef.current === "auto" && playingRef.current) {
          playingRef.current = false;
          state.setIsPlaying(false);
        }
        return;
      }

      if (isVisible && !isComplete && modeRef.current !== "manual" && !playingRef.current) {
        modeRef.current = "auto";
        playingRef.current = true;
        state.setIsPlaying(true);
      } else if (!isVisible && modeRef.current === "auto" && playingRef.current) {
        playingRef.current = false;
        state.setIsPlaying(false);
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting && entry.intersectionRatio >= 0.18;
        syncPlayback();
      },
      { threshold: [0, 0.18] },
    );

    const onMotionPreferenceChange = () => syncPlayback();
    motionPreference.addEventListener("change", onMotionPreferenceChange);
    observer.observe(element);

    return () => {
      observer.disconnect();
      motionPreference.removeEventListener("change", onMotionPreferenceChange);
    };
  }, []);

  return { elementRef, takeManualControl };
}
