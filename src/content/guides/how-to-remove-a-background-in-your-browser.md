---
title: "How to prepare a photo for background removal"
description: "Choose and prepare a photo for a transparent cutout, then check the result against light and dark backgrounds."
excerpt: "Learn what to keep in the frame and how to inspect a transparent cutout. Automatic background removal is currently unavailable in Klipzo."
datePublished: "2026-06-20"
dateModified: "2026-12-04"
category: "Photo"
relatedTools: ["crop-image", "convert-image"]
---

Automatic subject cutouts are currently unavailable in Klipzo. You can use Klipzo to crop an input photo and prepare it for an editor that supports background removal.

## Prepare the photo

1. Choose the sharpest version of the photo you have. A clear edge and good contrast between the subject and backdrop make it easier for a cutout editor to follow the outline.
2. Open [Crop image](/crop-image) and import the photo. Drag the crop edges inward to remove distractions near the borders. Leave space around hair, fingers, and other features you want to keep.
3. Apply the crop and export a PNG if you want to avoid another round of lossy compression before making the cutout. Keep the original in case you need to bring back part of the frame.

## Inspect the cutout before sharing

Once you have a cutout from an editor that supports transparency, open it against both a light and a dark background. A white halo shows more clearly against dark colors, and dark fragments are easier to spot against white. Check fine edges and transparent objects, then export PNG to preserve the alpha channel. If the final destination requires JPEG, pick a solid backdrop before exporting because JPEG cannot preserve transparency.
