import { defineArrayMember, defineField, defineType } from "sanity";

/** Singleton: global studio information used across the site. */
export const studioSettings = defineType({
  name: "studioSettings",
  title: "Studio settings",
  type: "document",
  fields: [
    defineField({ name: "statement", title: "Brand statement", type: "string" }),
    defineField({ name: "supporting", title: "Supporting statement", type: "text", rows: 2 }),
    defineField({ name: "location", type: "string" }),
    defineField({ name: "email", type: "string" }),
    defineField({
      name: "whatsapp",
      type: "object",
      fields: [
        { name: "display", title: "Display number", type: "string" },
        { name: "number", title: "Number for wa.me (digits only, with country code)", type: "string" },
      ],
    }),
    defineField({
      name: "socials",
      type: "array",
      of: [defineArrayMember({ type: "object", fields: [{ name: "label", type: "string" }, { name: "href", type: "url" }] })],
    }),
    defineField({ name: "heroVideo", title: "Hero background video URL", type: "url" }),
    defineField({
      name: "showreel",
      type: "object",
      fields: [
        { name: "src", title: "Video URL", type: "url" },
        { name: "poster", title: "Poster image URL", type: "url" },
      ],
    }),
    defineField({
      name: "clients",
      type: "array",
      of: [defineArrayMember({ type: "object", fields: [{ name: "name", type: "string" }, { name: "url", type: "url" }, { name: "industry", type: "string" }] })],
    }),
  ],
  preview: { prepare: () => ({ title: "Studio settings" }) },
});
