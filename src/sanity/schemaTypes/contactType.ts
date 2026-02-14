import { defineField, defineType } from "sanity"

export default defineType({
    name: "contactPage",
    title: "Contact Page",
    type: "document",

    fields: [

        /* ================= HERO SECTION ================= */
        defineField({
            name: "heading",
            title: "Page Heading",
            type: "string",
        }),

        defineField({
            name: "description",
            title: "Page Description",
            type: "text",
        }),

        /* ================= CONTACT INFO ================= */
        defineField({
            name: "contactInfo",
            title: "Contact Information",
            type: "object",
            fields: [

                defineField({
                    name: "email",
                    title: "Email Address",
                    type: "string",
                }),

                defineField({
                    name: "phone",
                    title: "Phone Number",
                    type: "string",
                }),

                defineField({
                    name: "address",
                    title: "Office Address",
                    type: "text",
                }),

            ],
        }),

        /* ================= MAP ================= */
        defineField({
            name: "mapEmbedUrl",
            title: "Google Map Embed URL",
            type: "string",
            description: "Paste the Google Maps iframe src URL here",
        }),

        /* ================= SOCIAL LINKS ================= */
        defineField({
            name: "socialLinks",
            title: "Social Links",
            type: "array",
            of: [
                {
                    type: "object",
                    fields: [
                        {
                            name: "platform",
                            title: "Platform Name",
                            type: "string",
                        },
                        {
                            name: "url",
                            title: "Profile URL",
                            type: "string",
                        },
                    ],
                },
            ],
        }),

        /* ================= SEO (Optional but Recommended) ================= */
        defineField({
            name: "seo",
            title: "SEO Settings",
            type: "object",
            fields: [

                defineField({
                    name: "metaTitle",
                    title: "Meta Title",
                    type: "string",
                }),

                defineField({
                    name: "metaDescription",
                    title: "Meta Description",
                    type: "text",
                }),

                defineField({
                    name: "ogImage",
                    title: "Open Graph Image",
                    type: "image",
                    options: { hotspot: true },
                }),

            ],
        }),

    ],
})
