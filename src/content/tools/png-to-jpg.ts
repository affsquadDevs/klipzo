import type { ToolContent } from "../toolTypes";

const content: ToolContent = {
  slug: "png-to-jpg",
  intro:
    "Open your PNG and choose JPEG in Export image. Transparent areas become white. If a white logo sits on a transparent background, it may disappear completely in the JPG.",
  body:
    "Try a copy before sending a logo to print. Inspect the edges on the white background and compare small lettering at full size. Keep the original PNG if the artwork needs to sit on different colors.",
  howTo: {
    title: "How to convert PNG to JPG online",
    description: "Turn a PNG into a compact JPG in your browser, flattening transparency, with nothing uploaded.",
    totalTime: "PT1M",
    steps: [
      { name: "Load the PNG", text: "Choose your file. If Export image is closed, select Export." },
      { name: "Select JPEG", text: "JPEG and JPG are the same format. The editor fills transparent pixels with white automatically." },
      { name: "Protect small type", text: "Leave Scale at 100% and start with the default 92% Quality for a graphic with text." },
      { name: "Download and inspect", text: "Open the JPG on a dark page to see the white rectangle around the artwork. Check the size against the PNG before replacing it." },
    ],
  },
  faqs: [
    {
      question: "Is converting PNG to JPG free?",
      answer:
        "Yes, it’s free with no account and no watermark on the output. You can convert as many PNG files to JPG as you want at no cost.",
    },
    {
      question: "Does my PNG get uploaded anywhere?",
      answer:
        "No. The PNG is decoded and re-saved as JPG entirely within your browser, so it never leaves your device. That’s why the conversion happens right away.",
    },
    {
      question: "What happens to the transparent parts of my PNG?",
      answer:
        "JPG can’t store transparency, so the editor fills transparent pixels with white. Keep PNG if you need the background to show through.",
    },
    {
      question: "Will the JPG be smaller than the PNG?",
      answer:
        "Usually, yes — often dramatically so for photos and detailed images, because JPG uses lossy compression while PNG is lossless. Lower the quality slider for even smaller files.",
    },
    {
      question: "Is any image quality lost in the conversion?",
      answer:
        "JPG is a lossy format, so some fine detail is discarded to save space. At high quality settings the difference is hard to see, so inspect the download to pick a level you’re happy with.",
    },
  ],
  tips: [
    "For a colored background, flatten the artwork onto that color before importing it.",
    "Keep quality around 80% for a big size drop with detail that still looks sharp.",
    "If your PNG has crisp text or a transparent logo you need to preserve, keep it as PNG or use WebP instead.",
    "Resize the image down before converting to shrink the JPG even further.",
    "Flat graphics can grow as JPGs. Compare the actual files.",
  ],
  related: ["jpg-to-png", "convert-image", "compress-image", "webp-converter"],
};

export default content;
