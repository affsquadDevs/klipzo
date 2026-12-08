---
title: "How to remove GPS location data from a photo"
description: "Check a photo for GPS tags, export a clean copy, and verify it with a downloadable practice image."
excerpt: "Practice with a JPEG containing synthetic GPS and camera tags. Export a copy, reopen it, and check which details are gone before sharing a photo of your own."
datePublished: "2026-07-06"
dateModified: "2026-12-04"
category: "Privacy"
relatedTools: ["remove-exif", "blur-image", "resize-image"]
---

Use the [EXIF tool](/remove-exif) to read the GPS and camera tags in a photo, then export a newly encoded copy. Keep the original in your private library if you want to retain its capture date or camera settings.

## Practice with a JPEG containing GPS tags

<a href="/examples/exif-location-sample.jpg" download>Download the practice JPEG</a>. Its solid teal image, camera name, capture date, and coordinates were generated for this example. The coordinates are **0.00000, 0.00000**.

1. Open the [EXIF editor](/editor?tool=exif). Choose the practice JPEG from the file picker. On a phone, use your browser's download folder rather than picking a separately saved copy from the photo library.
2. Wait for **Metadata (EXIF)** to finish reading the file. Look for **Synthetic Camera** and the GPS warning with the two zero coordinates.
3. Choose **Export**, select JPEG or PNG, then choose **Download**. Keep the exported copy separate from the input.
4. Open the exported file in the EXIF editor. The camera name and GPS warning should be gone, and the panel should say **No camera or GPS metadata found in this file**. If the warning is still there, check that you selected the new copy.
5. Share the downloaded copy. Check its filename for location or personal details first.

## What changes during export

The export re-encodes the canvas, dropping the source EXIF camera, date and GPS tags. JPEG and lossy WebP can change pixel values through compression. Use PNG when you need lossless encoding of the rendered canvas. Any edits you applied before export, such as a resize or crop, also appear in the copy.

A file can still reveal a location through a sign, building, or reflection in the picture. [Blur or pixelate that area](/guides/how-to-blur-a-face-in-a-photo) before export. The EXIF panel checks supported embedded tags. Sharing services can attach their own location information after upload.

## If the panel is empty or the photo will not open

- **No camera or GPS metadata found** often means the image already lacks those tags or they were stripped by another app. Try the practice JPEG to verify that the panel can display tagged data.
- **The photo will not decode** can occur with phone formats the browser cannot read, such as some HEIC files. Create a JPEG copy on your device, then inspect that copy for tags before you share it.
- **The downloaded copy is larger than expected** can happen when exporting a photo as PNG. Try JPEG for a smaller copy, then reopen the new file and check the tags again.
