import type { ToolContent } from "../toolTypes";

const content: ToolContent = {
  slug: "webp-converter",
  intro:
    "To convert images to and from WebP for free without uploading anything, open Klipzo, drop in your file, and export as WebP for smaller, faster-loading web images — or convert an existing .webp back to PNG or JPEG. It all runs in your browser on your own device, with no account and no watermark.",
  body:
    "If an upload form rejects a WebP, changing the filename to .jpg won’t change how the image is encoded. Open the WebP here and download a JPEG for an opaque photo or a PNG for artwork with a transparent background. Going the other way, compare the WebP download with the original before swapping it into a website.",
  howTo: {
    title: "How to convert to and from WebP online",
    description: "Encode images as WebP or decode WebP back to PNG or JPEG, entirely in your browser.",
    totalTime: "PT1M",
    steps: [
      { name: "Load your file", text: "Choose a photo or WebP image. Select Export if the dialog is closed." },
      { name: "Pick the target", text: "Choose WebP if enabled. To open a WebP in an older app, choose PNG for transparency or JPEG for an opaque photo." },
      { name: "Set Quality", text: "JPEG and WebP show a Quality slider. Keep Scale at 100% to compare formats at equal dimensions." },
      { name: "Download and compare", text: "Check the saved size and open the file in the target app. Inspect transparent edges over a contrasting color." },
    ],
  },
  faqs: [
    {
      question: "Does converting to WebP cost anything?",
      answer:
        "No. The WebP converter is free with no account, no watermark, and no daily limit. Ads on the surrounding guide pages keep it running, not fees for the tool itself.",
    },
    {
      question: "Are my images sent to a server to be converted?",
      answer:
        "Never. Both encoding to WebP and decoding from WebP happen in your browser using the Canvas API, so your files stay on your device the entire time.",
    },
    {
      question: "Can I convert a WebP back into a JPG or PNG?",
      answer:
        "Yes. Load any .webp and export it as JPEG or PNG. This is handy when a program or upload form rejects WebP files.",
    },
    {
      question: "Will WebP look worse than my original JPEG or PNG?",
      answer:
        "Encoding a JPEG again can soften fine detail. Compare edges and lettering at 100% zoom, especially if the original already has compression artifacts.",
    },
    {
      question: "Does WebP support transparency?",
      answer:
        "Yes. WebP keeps an alpha channel, so a transparent PNG converts to a transparent WebP without a background being added.",
    },
  ],
  tips: [
    "For photos on a website, WebP at around 80% quality is a strong default that cuts file size sharply with little visible loss.",
    "Converting a transparent PNG? Check the WebP over both a dark and a light background.",
    "If a CMS or upload form rejects .webp, convert it to JPEG here first, then upload.",
    "If the download is too large, adjust Quality on the original and download again.",
    "Keep a copy of the original PNG if you might need to re-edit later, since re-encoding always discards some detail.",
  ],
  related: ["convert-image", "compress-image", "png-to-jpg", "jpg-to-png"],
};

export default content;
