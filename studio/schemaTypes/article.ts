import { defineArrayMember, defineField, defineType } from "sanity";

export const article = defineType({
  name: "article",
  title: "Journal article",
  type: "document",
  fields: [
    defineField({ name: "title", type: "string", validation: (r) => r.required() }),
    defineField({ name: "slug", type: "slug", options: { source: "title" }, validation: (r) => r.required() }),
    defineField({ name: "excerpt", type: "text", rows: 2, validation: (r) => r.max(200) }),
    defineField({ name: "category", type: "string", options: { list: ["Branding", "Digital Marketing", "Process", "Studio"] } }),
    defineField({ name: "date", title: "Publish date", type: "date", validation: (r) => r.required() }),
    defineField({ name: "readingTime", title: "Reading time (min)", type: "number" }),
    defineField({ name: "author", type: "string", initialValue: "Safrion Studio" }),
    defineField({ name: "cover", type: "cover" }),
    defineField({
      name: "body",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "block",
          title: "Block",
          fields: [
            { name: "type", type: "string", options: { list: [{ title: "Paragraph", value: "p" }, { title: "Heading", value: "h2" }, { title: "Pull quote", value: "quote" }] }, initialValue: "p" },
            { name: "text", type: "text", rows: 4 },
          ],
          preview: { select: { title: "text", subtitle: "type" } },
        }),
      ],
    }),
    defineField({ name: "isSample", type: "boolean", initialValue: false }),
  ],
  orderings: [{ title: "Newest", name: "dateDesc", by: [{ field: "date", direction: "desc" }] }],
});
