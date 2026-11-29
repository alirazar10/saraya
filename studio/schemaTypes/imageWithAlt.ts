import { defineField, defineType } from "sanity";

/** A photo with a required description, used everywhere photos appear on the site. */
export const imageWithAlt = defineType({
  name: "imageWithAlt",
  title: "Photo",
  type: "image",
  options: { hotspot: true },
  fields: [
    defineField({
      name: "alt",
      title: "Description",
      type: "string",
      description: "Describe the photo for people who can't see it, e.g. “Gold drop earrings on a cream cloth”.",
      validation: (r) => r.required().max(150),
    }),
    defineField({
      name: "altFa",
      title: "Description (Dari)",
      type: "string",
      description: "Optional. The same description in Dari.",
      validation: (r) => r.max(150),
    }),
  ],
});
