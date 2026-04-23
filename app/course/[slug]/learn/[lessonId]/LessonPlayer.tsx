"use client";

import { useCallback } from "react";
import { VideoPlayer } from "@/components/course/VideoPlayer";
import { saveProgressAction } from "./actions";

type Props = {
  lessonId: string;
  videoKey: string;
  initialPositionSec: number;
};

export function LessonPlayer({ lessonId, videoKey, initialPositionSec }: Props) {
  const onProgress = useCallback(
    (positionSec: number, durationSec: number) => {
      // Fire and forget; failures are non-fatal.
      saveProgressAction(lessonId, positionSec, durationSec).catch(() => {});
    },
    [lessonId],
  );

  return (
    <VideoPlayer
      videoKey={videoKey}
      initialPositionSec={initialPositionSec}
      onProgress={onProgress}
    />
  );
}
