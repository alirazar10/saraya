import { defineArrayMember, defineField, defineType } from "sanity";

/** One document holding the editable parts of the homepage. */
export const siteSettings = defineType({
  name: "siteSettings",
  title: "Site settings",
  type: "document",
  fields: [
    defineField({
      name: "announcement",
      title: "Announcement bar",
      type: "string",
      description: "The thin line at the very top of every page. Clear it to hide the bar.",
      validation: (r) => r.max(120),
    }),
    defineField({
      name: "announcementFa",
      title: "Announcement bar (Dari)",
      type: "string",
      description: "The same line for the Dari site. Leave empty to use the built-in Dari text.",
      validation: (r) => r.max(120),
    }),
    defineField({
      name: "heroImage",
      title: "Homepage photo",
      type: "imageWithAlt",
      description: "The large photo beside “Jewellery with a Personal Touch”. Portrait (4:5) works best.",
    }),
    defineField({
      name: "instagramImages",
      title: "Instagram photos",
      type: "array",
      description: "Up to 6 square photos shown in the Instagram section of the homepage.",
      of: [defineArrayMember({ type: "imageWithAlt" })],
      options: { layout: "grid" },
      validation: (r) => r.max(6),
    }),
  ],
  preview: { prepare: () => ({ title: "Site settings" }) },
});
