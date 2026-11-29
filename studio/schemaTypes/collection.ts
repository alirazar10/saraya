import { defineField, defineType } from "sanity";

export const collection = defineType({
  name: "collection",
  title: "Collection",
  type: "document",
  fieldsets: [
    {
      name: "dari",
      title: "دری (Dari)",
      description: "Optional. Anything left empty shows the English text on the Dari site.",
      options: { collapsible: true, collapsed: false },
    },
  ],
  fields: [
    defineField({ name: "name", title: "Name", type: "string", validation: (r) => r.required().max(40) }),
    defineField({
      name: "slug",
      title: "Web address",
      type: "slug",
      description: "Click “Generate”. This becomes saraya…/collections/<web-address>.",
      options: { source: "name", maxLength: 40 },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "summary",
      title: "Short line",
      type: "string",
      description: "Shown under the name, e.g. “Pendants & chains”.",
      validation: (r) => r.max(60),
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
      rows: 3,
      description: "A sentence or two at the top of the collection page.",
      validation: (r) => r.max(300),
    }),
    defineField({
      name: "nameFa",
      title: "Name (Dari)",
      type: "string",
      fieldset: "dari",
      validation: (r) => r.max(40),
    }),
    defineField({ name: "summaryFa", title: "Short line (Dari)", type: "string", fieldset: "dari", validation: (r) => r.max(60) }),
    defineField({
      name: "descriptionFa",
      title: "Description (Dari)",
      type: "text",
      rows: 3,
      fieldset: "dari",
      validation: (r) => r.max(300),
    }),
    defineField({
      name: "image",
      title: "Cover photo",
      type: "imageWithAlt",
      description: "Optional. Without one, the first product photo in the collection is used.",
    }),
    defineField({
      name: "order",
      title: "Position",
      type: "number",
      description: "Lower numbers appear first (1, 2, 3…).",
      validation: (r) => r.integer().min(0),
    }),
  ],
  orderings: [{ title: "Position", name: "orderAsc", by: [{ field: "order", direction: "asc" }] }],
  preview: { select: { title: "name", subtitle: "summary", media: "image" } },
});
