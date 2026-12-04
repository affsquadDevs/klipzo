---
title: "How to add captions to a video automatically (on-device AI)"
description: "Generate captions from a practice clip, correct words and timing, and choose between a subtitle file and captions burned into the video."
excerpt: "Try a short synthetic speech clip, correct a transcript in the Text tool, and check the timing before downloading subtitles or an exported video."
datePublished: "2026-07-02"
dateModified: "2026-12-04"
category: "Video"
relatedTools: ["auto-caption-video", "add-text-to-video", "trim-video"]
---

The [auto-caption tool](/auto-caption-video) runs Whisper in your browser and turns speech in your video clips into timed text. The first run downloads model files. Your media stays on the device, and a cleared or evicted browser cache can require another download.

## Generate and correct a practice transcript

<a href="/examples/caption-speech-sample.mp4" download>Download the practice MP4</a>. It shows a solid color and uses synthetic speech. The reference line is **Close the blue door. The train leaves at nine.**

1. Open the [Captions editor](/editor?tool=captions), then choose the downloaded MP4. Play it to hear both sentences.
2. In **Auto-captions**, choose **Generate captions**. Keep the tab open while the editor prepares audio, loads the model, and transcribes. The model can mishear synthetic speech. In one run it combined both sentences and misheard “The train leaves at nine.”
3. Read the result against the reference line. Select the caption bar under the timeline, then open **Text** to edit its wording. Correct any missed words, then use **Start (s)** and **End (s)** to adjust where it appears and disappears. You can also drag the bar's ends on the timeline.
4. Play the clip through. Check the first and last words against the appearance and disappearance of the caption. Use the **Text** controls to adjust placement if subtitles cover something viewers need to see.
5. Return to **Captions** and choose **Export .srt**. Open the file in a text editor. Each cue has a number, a start and end timestamp, and the corrected words. The cue end should follow its start and stay within the clip.
6. To make captions visible in every player, use the editor's video **Export** instead. Play the resulting video to check placement and timing. For platforms with a separate subtitle track, upload the SRT alongside a video without captions burned in to avoid showing two copies.

## If generation stalls or captions are missing

- **Loading model** can take time on the first run. Allow model downloads from Hugging Face and try a reliable connection. If generation fails on a phone, try the same short clip in desktop Chrome or Edge.
- **This timeline has no audio to caption** means the video clips have no detectable audio tracks. Play the source clip and confirm that it contains speech. Audio added as a separate music track is excluded from transcription.
- **Couldn’t read audio from the clips** means the browser couldn't decode the audio. Try an MP4 with AAC audio or another format your browser can decode.
- **Words or timings are wrong** is common with overlapping speakers, music, or unusual names. Listen to the relevant part and edit the cue by hand. Generating again replaces the existing generated captions.
- **The video won't export** can be a browser encoding limitation. Once captions exist, try the SRT download separately. It does not need a video encoder.
- **The exported MP4 has captions but no sound** can occur when the browser can encode video but lacks AAC encoding. If **WebM** is available under **Clips**, try that format and play the downloaded file to check for sound.
