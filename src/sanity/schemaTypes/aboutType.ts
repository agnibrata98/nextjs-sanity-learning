import { defineField, defineType } from "sanity"

export default defineType({
    name: "about",
    title: "About Page",
    type: "document",

    fields: [
        defineField({
            name: "title",
            title: "Page Title",
            type: "string",
        }),

        defineField({
            name: "heroImage",
            title: "Hero Image",
            type: "image",
            options: { hotspot: true },
        }),

        defineField({
            name: "description",
            title: "Main Description",
            type: "array",
            of: [{ type: "block" }],
        }),

        defineField({
            name: "mission",
            title: "Mission Statement",
            type: "text",
        }),

        defineField({
            name: "teamMembers",
            title: "Team Members",
            type: "array",
            of: [
                {
                    type: "object",
                    fields: [
                        { name: "name", type: "string" },
                        { name: "role", type: "string" },
                        { name: "image", type: "image" },
                    ],
                },
            ],
        }),
    ],
})
