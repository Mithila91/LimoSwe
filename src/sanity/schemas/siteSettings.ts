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
      type: "text",
      rows: 3,
      initialValue: "For discerning clients who expect nothing less than perfection, Limo Sweden delivers a seamless luxury transportation experience across Stockholm and beyond.",
    }),
    defineField({
      name: "aboutBody2",
      title: "About — Second Paragraph",
      type: "text",
      rows: 4,
      initialValue: "Our professionally vetted, multilingual chauffeurs don't just drive — they anticipate your needs, provide local expertise, and ensure every journey is an experience in itself. Whether it's an airport transfer, corporate event, or a guided tour of Stockholm, we arrive 15 minutes early, every time.",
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
            defineField({ name: "body", title: "Body", type: "text", rows: 2 }),
          ],
          preview: { select: { title: "title" } },
        },
      ],
      initialValue: [
        { title: "Safety First", body: "All chauffeurs are professionally vetted, background-checked, and trained to the highest standards." },
        { title: "Unrivalled Luxury", body: "From Rolls Royce to Mercedes-Maybach — every vehicle in our fleet is meticulously maintained." },
        { title: "Multilingual Service", body: "Our chauffeurs speak multiple languages to ensure seamless communication for our international clients." },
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
      type: "text",
      rows: 3,
      initialValue: "Our round-the-clock concierge service extends far beyond transportation. From private jet arrangements to exclusive dining reservations — we handle every detail so you can focus on what matters.",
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
