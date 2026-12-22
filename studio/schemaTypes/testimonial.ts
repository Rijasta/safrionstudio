import { defineField, defineType } from "sanity";

export const testimonial = defineType({
  name: "testimonial",
  title: "Testimonial",
  type: "document",
  fields: [
    defineField({ name: "quote", type: "text", rows: 4, validation: (r) => r.required() }),
    defineField({ name: "name", type: "string", validation: (r) => r.required() }),
    defineField({ name: "role", type: "string" }),
    defineField({ name: "company", type: "string" }),
    defineField({ name: "video", title: "Video testimonial", type: "file", options: { accept: "video/*" } }),
    defineField({ name: "poster", type: "image" }),
    defineField({ name: "approved", title: "Client approved this wording", type: "boolean", initialValue: false, validation: (r) => r.custom((v) => (v ? true : "Only publish quotes the client has approved")).warning() }),
    defineField({ name: "isPlaceholder", type: "boolean", initialValue: false }),
  ],
  preview: { select: { title: "name", subtitle: "company" } },
});
