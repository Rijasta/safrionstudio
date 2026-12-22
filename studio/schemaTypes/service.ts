import { defineField, defineType } from "sanity";

export const service = defineType({
  name: "service",
  title: "Service",
  type: "document",
  fields: [
    defineField({ name: "number", type: "string", description: "Display order, e.g. 01", validation: (r) => r.required() }),
    defineField({ name: "title", type: "string", validation: (r) => r.required() }),
    defineField({ name: "slug", type: "slug", options: { source: "title" }, validation: (r) => r.required() }),
    defineField({ name: "short", title: "Short description", type: "text", rows: 2 }),
    defineField({ name: "overview", title: "Detailed overview", type: "text", rows: 5 }),
    defineField({ name: "subservices", type: "array", of: [{ type: "string" }] }),
    defineField({ name: "cover", title: "Imagery", type: "cover" }),
  ],
  orderings: [{ title: "Number", name: "num", by: [{ field: "number", direction: "asc" }] }],
});
