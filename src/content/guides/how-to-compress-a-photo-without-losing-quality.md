---
title: "How to compress a photo without losing visible detail"
description: "Compare three real JPEG downloads, check a strict file size limit and decide whether to reduce quality or dimensions in Klipzo."
excerpt: "A form allows 45 KB but needs an image at least 1,000 pixels wide. Try a practice poster and see why the smallest export fails."
datePublished: "2026-06-16"
dateModified: "2026-12-28"
category: "Photo"
faqs:
  - question: "Can I keep the original pixels?"
    answer: "Use PNG at 100% Scale for a lossless encoding of the current canvas. The file may grow. JPEG changes pixel values even at high quality, so keep the original for future edits."
  - question: "Why did my smaller download fail the upload check?"
    answer: "Check the required format, minimum width and height, and exact byte limit separately. A file can pass the size check and still be too narrow."
  - question: "Why does my photo need different settings?"
    answer: "Grass, hair and sensor noise contain fine variations that take more data to encode than a smooth sky. Repeat the test on your own image at its intended display size."
relatedTools: ["compress-image", "resize-image", "convert-image", "png-to-jpg"]
---

For a photo that has to fit an upload limit, start with **JPEG at 80% Quality and 100% Scale**. Download a copy and compare it with the original. Lowering Quality keeps the dimensions, while lowering Scale removes pixels. Check the form’s minimum dimensions before you change both.

## Try a 45 KB upload limit

<a href="/examples/ridge-walk.png" download>Download the Ridge Walk practice PNG</a> (1,200 × 800 pixels, 94,540 bytes). We made this illustration with a gradient sky, small trail lettering, thin lines and a transparent border so you can check several kinds of detail in one file.

Imagine an event listing that accepts a JPEG up to **45,000 bytes** and requires **at least 1,000 pixels of width**.

1. Open [Compress image](/compress-image), select **Open in the editor** and load the PNG. If the **Export image** dialog is closed, choose **Export**.
2. Select **JPEG**. Leave **Quality** at 92% and **Scale** at 100%. Choose **Download**. Check the file properties for the exact size because the **Saved** message rounds it.
3. Keep the same original open. Lower Quality to 80%, download again and compare the copies. Give each download a distinct name if your browser asks.
4. Keep Quality at 80% and set Scale to 50%. Check **Output** before downloading. Would this version meet both rules?

Here are our downloads in desktop Chromium 149. Results can vary by browser and device.

| Quality / Scale | Dimensions | Bytes | Upload check |
| --- | --- | ---: | --- |
| 92% / 100% | 1,200 × 800 | 54,236 | Too large |
| 80% / 100% | 1,200 × 800 | 38,212 | Passes both |
| 80% / 50% | 600 × 400 | 16,950 | Too narrow |

The middle export saved 16,024 bytes over the first while keeping the full width. At half scale the file has only a quarter as many pixels. Even if that copy looks sharp on a phone, it fails the listing’s width requirement.

## Check the downloaded copy

Open the original and the JPEG side by side at 100% zoom. Look around the letters in **EAST TRAIL** for speckles, check whether the fine lines at the bottom still separate, and look for bands in the sky. The transparent frame turns white in JPEG. If you need transparency, keep PNG or try [WebP](/webp-converter) where accepted.

For a real photo, inspect hair, foliage and smooth shadows, then view it at the size people will actually see. If detail smears, raise Quality and export from the original again. Repeatedly saving a downloaded JPEG adds another round of compression.

If you still exceed the limit, use [Resize image](/resize-image) to set an exact width within the permitted range. Keep the aspect ratio and check the height too. If no setting meets both requirements with acceptable detail, check whether the form allows another format before sacrificing more resolution.
