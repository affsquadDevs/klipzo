/** SubRip (.srt) export from caption segments (Batch 4). */
import type { CaptionSegment } from "./whisper";

function srtTime(seconds: number): string {
  const totalMs = Math.round(Math.max(0, seconds) * 1000);
  const h = Math.floor(totalMs / 3_600_000);
  const m = Math.floor(totalMs / 60_000) % 60;
  const sec = Math.floor(totalMs / 1000) % 60;
  const ms = totalMs % 1000;
  const p2 = (n: number) => n.toString().padStart(2, "0");
  return `${p2(h)}:${p2(m)}:${p2(sec)},${ms.toString().padStart(3, "0")}`;
}

export function segmentsToSrt(segments: CaptionSegment[]): string {
  return segments
    .map((seg, i) => `${i + 1}\n${srtTime(seg.start)} --> ${srtTime(seg.end)}\n${seg.text}\n`)
    .join("\n");
}
