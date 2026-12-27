import type { ToolContent } from "../toolTypes";

const content: ToolContent = {
  slug: "compress-image",
  intro:
    "To meet a file size limit, load your image and choose JPEG or WebP in Export image. Try 80% Quality at 100% Scale, then select Download. Check the saved file size before reducing the dimensions.",
  body:
    "A form can require both a maximum file size and a minimum width. If it needs a 1,000 px image and yours is 1,200 px wide, 80% Scale would leave just 960 px. Keep an eye on Output as you adjust Scale. PNG has no Quality slider, so use Scale or change format if the destination allows it.",
  howTo: {
    title: "How to compress an image online",
    description: "Reduce a photo’s file size with a quality slider in your browser, with nothing uploaded.",
    totalTime: "PT1M",
    steps: [
      { name: "Load the original", text: "Open the editor from this page and select your image. If the dialog is closed, choose Export." },
      { name: "Choose a format", text: "Use JPEG for an opaque photo or WebP if supported by the recipient. JPEG turns transparent areas white." },
      { name: "Set Quality", text: "Start at 80% and leave Scale at 100% to keep the width and height." },
      { name: "Measure the download", text: "Choose Download. Saved shows a rounded size. For a strict limit, check the exact byte count in the file properties." },
      { name: "Check detail", text: "Open the downloaded copy at full size. If edges look smeared, raise Quality. If the file is too large, lower Scale within the allowed dimensions and download again from the original." },
    ],
  },
  faqs: [
    {
      question: "Is the image compressor free to use?",
      answer:
        "It is — there’s no charge, no sign-up, and no watermark on the output. You can compress as many images as you like at no cost.",
    },
    {
      question: "Do my photos get uploaded to compress them?",
      answer:
        "Never. The re-encoding runs directly in your browser on your device, so the image is not sent anywhere. Export time depends on image size and your device.",
    },
    {
      question: "Which format compresses best?",
      answer:
        "For photographs, WebP typically produces the smallest file at a given quality, followed by JPEG. PNG stays larger because it’s lossless, so switch photos to JPEG or WebP for the biggest savings.",
    },
    {
      question: "Does compressing reduce image quality?",
      answer:
        "Lossy formats like JPEG and WebP discard some detail to save space, so very low quality settings can show artifacts. Compare the downloaded file with the original to find a balance that stays visually clean.",
    },
    {
      question: "Will compressing remove my photo’s metadata?",
      answer:
        "Yes. Klipzo strips EXIF data such as GPS location and camera model on export by default, so the smaller file also carries less hidden personal information.",
    },
  ],
  tips: [
    "Change one setting per download so you can tell which change affected the result.",
    "Check minimum dimensions before reducing Scale. A 50% scale leaves one quarter of the pixels.",
    "For screenshots, keep a PNG copy and compare the smallest lettering after JPEG export.",
    "Keep logos and graphics with sharp edges or transparency as PNG — lossy compression blurs their crisp lines.",
    "Zoom to 100% and check skies and skin tones, where JPEG artifacts show up first.",
  ],
  guide: {
    slug: "how-to-compress-a-photo-without-losing-quality",
    title: "Fit a trail poster under 45 KB and check the fine print",
  },
  related: ["resize-image", "convert-image", "png-to-jpg", "webp-converter"],
};

export default content;
