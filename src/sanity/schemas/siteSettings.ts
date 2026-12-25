import { defineField, defineType } from "sanity";

export default defineType({
  name: "siteSettings",
  title: "Site Settings",
  type: "document",
  fields: [
    defineField({
      name: "siteName",
      title: "Site Name",
      type: "string",
      initialValue: "Limo Sweden",
    }),
    defineField({
      name: "logo",
      title: "Logo",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "phone",
      title: "Phone Number",
      type: "string",
      initialValue: "+4610 17 17 117",
    }),
    defineField({
      name: "whatsapp",
      title: "WhatsApp Number (international format)",
      type: "string",
      initialValue: "+46101717117",
    }),
    defineField({
      name: "email",
      title: "Contact Email",
      type: "string",
      initialValue: "info@limoswe.se",
    }),
    defineField({
      name: "heroBrandName",
      title: "Hero Brand Name",
      type: "string",
      description: "Large brand name displayed above the headline e.g. 'Limousine Sweden'",
      initialValue: "Limousine Sweden",
    }),
    defineField({
      name: "heroHeadline",
      title: "Hero Headline",
      type: "string",
      initialValue: "Your Private Chauffeur Service In Stockholm",
    }),
    defineField({
      name: "heroTagline",
      title: "Hero Tagline",
      type: "string",
      initialValue: "Luxury · Safety · Service",
    }),
    defineField({
      name: "heroMediaType",
      title: "Hero Background Type",
      type: "string",
      options: {
        list: [
          { title: "Image", value: "image" },
          { title: "Video (upload MP4)", value: "video" },
          { title: "Video (external URL)", value: "videoUrl" },
        ],
        layout: "radio",
      },
      initialValue: "image",
    }),
    defineField({
      name: "heroImage",
      title: "Hero Background Image",
      type: "image",
      options: { hotspot: true },
      hidden: ({ document }) => document?.heroMediaType !== "image" && document?.heroMediaType !== undefined,
    }),
    defineField({
      name: "heroVideo",
      title: "Hero Background Video (MP4 upload)",
      type: "file",
      options: { accept: "video/mp4,video/webm" },
      hidden: ({ document }) => document?.heroMediaType !== "video",
    }),
    defineField({
      name: "heroVideoUrl",
      title: "Hero Background Video URL",
      type: "url",
      description: "Direct link to an MP4 file (e.g. from a CDN or cloud storage)",
      hidden: ({ document }) => document?.heroMediaType !== "videoUrl",
    }),
    // ── About Section ──────────────────────────────────────────
    defineField({
      name: "aboutHeadline",
      title: "About — Headline",
      type: "string",
      initialValue: "Stockholm's Premier Private Chauffeur",
      group: undefined,
    }),
    defineField({
      name: "aboutBody1",
      title: "About — First Paragraph",
      type: "array",
      of: [{ type: "block" }],
    }),
    defineField({
      name: "aboutBody2",
      title: "About — Second Paragraph",
      type: "array",
      of: [{ type: "block" }],
    }),
    defineField({
      name: "aboutPillars",
      title: "About — Pillars (3 items)",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            defineField({ name: "title", title: "Title", type: "string" }),
            defineField({
              name: "body",
              title: "Body",
              type: "array",
              of: [{ type: "block" }],
            }),
          ],
          preview: { select: { title: "title" } },
        },
      ],
    }),

    // ── Concierge Section ──────────────────────────────────────
    defineField({
      name: "conciergHeadline",
      title: "Concierge — Headline",
      type: "string",
      initialValue: "Beyond the Journey",
    }),
    defineField({
      name: "conciergBody",
      title: "Concierge — Body",
      type: "array",
      of: [{ type: "block" }],
    }),
    defineField({
      name: "conciergOfferings",
      title: "Concierge — Offerings List",
      type: "array",
      of: [{ type: "string" }],
      initialValue: [
        "Private jet & yacht arrangements",
        "Exclusive event planning",
        "Fine dining reservations",
        "Personal errands & shopping",
        "Entertainment & ticketing",
        "Guided Stockholm experiences",
      ],
    }),

    // ── SEO & Contact ──────────────────────────────────────────
    defineField({
      name: "googleBusinessUrl",
      title: "Google Business Profile URL",
      type: "url",
      description: "Link to your Google Maps business listing — used for 'Read all reviews' button",
    }),
    defineField({
      name: "metaTitle",
      title: "Default Meta Title",
      type: "string",
    }),
    defineField({
      name: "metaDescription",
      title: "Default Meta Description",
      type: "text",
      rows: 2,
    }),
  ],
  preview: {
    select: { title: "siteName" },
  },
});
