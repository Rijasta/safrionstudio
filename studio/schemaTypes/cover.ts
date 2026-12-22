import { defineField, defineType } from "sanity";

/** Shared cover object: a real image/video, or a generated placeholder. */
export const cover = defineType({
  name: "cover",
  title: "Cover",
  type: "object",
  fields: [
    defineField({ name: "image", type: "image", options: { hotspot: true }, description: "Real artwork. Overrides the generated placeholder." }),
    defineField({ name: "previewVideo", title: "Hover preview video", type: "file", options: { accept: "video/mp4,video/webm" }, description: "Short, muted loop (≤ 4 MB) shown on hover." }),
    defineField({ name: "tone", title: "Placeholder background", type: "string", initialValue: "#1c1c1b" }),
    defineField({ name: "accent", title: "Placeholder accent", type: "string", initialValue: "#E2BC41" }),
    defineField({ name: "ink", title: "Text colour on cover", type: "string", options: { list: ["light", "dark"], layout: "radio" }, initialValue: "light" }),
    defineField({ name: "motif", type: "string", options: { list: ["ribbon", "grid", "bloom", "petal", "track", "leaf"] }, initialValue: "ribbon" }),
  ],
});
