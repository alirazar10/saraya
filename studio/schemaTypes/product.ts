import { defineArrayMember, defineField, defineType } from "sanity";

export const product = defineType({
  name: "product",
  title: "Product",
  type: "document",
  groups: [
    { name: "main", title: "Main", default: true },
    { name: "availability", title: "Availability" },
    { name: "details", title: "Details" },
  ],
  fields: [
    defineField({ name: "name", title: "Name", type: "string", group: "main", validation: (r) => r.required().max(80) }),
    defineField({
      name: "slug",
      title: "Web address",
      type: "slug",
      group: "main",
      description: "Click “Generate”. This becomes saraya…/products/<web-address>. Avoid changing it once shared.",
      options: { source: "name", maxLength: 80 },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "collection",
      title: "Collection",
      type: "reference",
      group: "main",
      to: [{ type: "collection" }],
      validation: (r) => r.required(),
    }),
    defineField({
      name: "price",
      title: "Price (AFN)",
      type: "number",
      group: "main",
      description: "Leave empty to show “Price on request”.",
      validation: (r) => r.min(0).precision(0),
    }),
    defineField({
      name: "images",
      title: "Photos",
      type: "array",
      group: "main",
      description: "The first photo is the main one. Portrait (4:5) photos look best. The second photo shows on hover.",
      of: [defineArrayMember({ type: "imageWithAlt" })],
      options: { layout: "grid" },
      validation: (r) => r.max(8),
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
      group: "main",
      rows: 4,
      validation: (r) => r.required().max(800),
    }),
    defineField({
      name: "featured",
      title: "Show on the homepage",
      type: "boolean",
      group: "main",
      description: "Featured pieces appear in “Selected pieces” on the homepage (4 look best).",
      initialValue: false,
    }),

    defineField({
      name: "availability",
      title: "Availability",
      type: "string",
      group: "availability",
      options: {
        list: [
          { title: "Made to order", value: "made_to_order" },
          { title: "In stock (ready to send)", value: "in_stock" },
        ],
        layout: "radio",
      },
      initialValue: "made_to_order",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "stock",
      title: "How many in stock",
      type: "number",
      group: "availability",
      description: "Lower this when a piece sells. At 0 the piece shows as “Made to order” again.",
      hidden: ({ document }) => document?.availability !== "in_stock",
      validation: (r) => r.min(0).integer(),
    }),
    defineField({
      name: "leadTime",
      title: "Note for made-to-order pieces",
      type: "string",
      group: "availability",
      description: "Optional, e.g. “Usually ready in about a week”. Shown on the product page.",
      hidden: ({ document }) => document?.availability === "in_stock",
      validation: (r) => r.max(120),
    }),

    defineField({
      name: "variant",
      title: "Customer choice",
      type: "object",
      group: "details",
      description: "Optional — e.g. name “Ring size” with options Small / Medium / Large.",
      fields: [
        defineField({ name: "name", title: "Name", type: "string" }),
        defineField({ name: "options", title: "Options", type: "array", of: [{ type: "string" }] }),
      ],
    }),
    defineField({
      name: "materials",
      title: "Materials",
      type: "string",
      group: "details",
      description: "Only what you can confirm. Leave empty and customers see “Ask us about the materials”.",
    }),
    defineField({
      name: "details",
      title: "Details",
      type: "array",
      group: "details",
      description: "Short facts, one per line, e.g. “Chain length 45 cm”.",
      of: [{ type: "string" }],
    }),
  ],
  orderings: [
    { title: "Newest first", name: "createdDesc", by: [{ field: "_createdAt", direction: "desc" }] },
    { title: "Name", name: "nameAsc", by: [{ field: "name", direction: "asc" }] },
  ],
  preview: {
    select: { title: "name", collection: "collection.name", price: "price", media: "images.0", availability: "availability", stock: "stock" },
    prepare: ({ title, collection, price, media, availability, stock }) => ({
      title,
      media,
      subtitle: [
        collection,
        price != null ? `AFN ${price}` : "Price on request",
        availability === "in_stock" ? `In stock: ${stock ?? 0}` : "Made to order",
      ]
        .filter(Boolean)
        .join(" · "),
    }),
  },
});
