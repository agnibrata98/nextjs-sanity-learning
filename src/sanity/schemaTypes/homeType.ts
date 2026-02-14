import { defineField, defineType } from "sanity"

export default defineType({
    name: "homePage",
    title: "Home Page",
    type: "document",

    fields: [

        /* ================= HERO SECTION ================= */
        defineField({
            name: "hero",
            title: "Hero Section",
            type: "object",
            fields: [

                defineField({
                    name: "badge",
                    title: "Badge Text",
                    type: "string",
                }),

                defineField({
                    name: "heading",
                    title: "Main Heading",
                    type: "string",
                }),

                defineField({
                    name: "subheading",
                    title: "Subheading",
                    type: "text",
                }),

                defineField({
                    name: "primaryButtonText",
                    title: "Primary Button Text",
                    type: "string",
                }),

                defineField({
                    name: "primaryButtonLink",
                    title: "Primary Button Link",
                    type: "string",
                }),

                defineField({
                    name: "secondaryButtonText",
                    title: "Secondary Button Text",
                    type: "string",
                }),

                defineField({
                    name: "secondaryButtonLink",
                    title: "Secondary Button Link",
                    type: "string",
                }),

                defineField({
                    name: "heroImage",
                    title: "Hero Image",
                    type: "image",
                    options: { hotspot: true },
                }),

            ],
        }),

        /* ================= FEATURES SECTION ================= */
        defineField({
            name: "features",
            title: "Features Section",
            type: "object",
            fields: [

                defineField({
                    name: "heading",
                    title: "Section Heading",
                    type: "string",
                }),

                defineField({
                    name: "subheading",
                    title: "Section Subheading",
                    type: "text",
                }),

                defineField({
                    name: "items",
                    title: "Features List",
                    type: "array",
                    of: [
                        {
                            type: "object",
                            fields: [
                                { name: "title", type: "string" },
                                { name: "description", type: "text" },
                            ],
                        },
                    ],
                }),

            ],
        }),

        /* ================= ABOUT PREVIEW ================= */
        defineField({
            name: "aboutPreview",
            title: "About Preview Section",
            type: "object",
            fields: [

                defineField({
                    name: "heading",
                    title: "Heading",
                    type: "string",
                }),

                defineField({
                    name: "description",
                    title: "Description",
                    type: "text",
                }),

                defineField({
                    name: "buttonText",
                    title: "Button Text",
                    type: "string",
                }),

                defineField({
                    name: "buttonLink",
                    title: "Button Link",
                    type: "string",
                }),

                defineField({
                    name: "image",
                    title: "Preview Image",
                    type: "image",
                    options: { hotspot: true },
                }),

            ],
        }),

        /* ================= STATS SECTION ================= */
        defineField({
            name: "stats",
            title: "Stats Section",
            type: "array",
            of: [
                {
                    type: "object",
                    fields: [
                        { name: "value", title: "Stat Value (e.g. 50+)", type: "string" },
                        { name: "label", title: "Stat Label", type: "string" },
                    ],
                },
            ],
        }),

        /* ================= CTA SECTION ================= */
        defineField({
            name: "cta",
            title: "CTA Section",
            type: "object",
            fields: [

                defineField({
                    name: "heading",
                    title: "Heading",
                    type: "string",
                }),

                defineField({
                    name: "description",
                    title: "Description",
                    type: "text",
                }),

                defineField({
                    name: "buttonText",
                    title: "Button Text",
                    type: "string",
                }),

                defineField({
                    name: "buttonLink",
                    title: "Button Link",
                    type: "string",
                }),

            ],
        }),

    ],
})
