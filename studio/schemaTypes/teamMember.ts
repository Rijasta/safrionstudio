import { defineField, defineType } from "sanity";

export const teamMember = defineType({
  name: "teamMember",
  title: "Team member",
  type: "document",
  fields: [
    defineField({ name: "name", type: "string", validation: (r) => r.required() }),
    defineField({ name: "role", type: "string" }),
    defineField({ name: "photo", type: "image", options: { hotspot: true } }),
    defineField({ name: "order", type: "number" }),
    defineField({ name: "isPlaceholder", type: "boolean", initialValue: false }),
  ],
  preview: { select: { title: "name", subtitle: "role", media: "photo" } },
});
