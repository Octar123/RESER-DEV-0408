import { defineType, defineField } from "sanity";

export const project = defineType({
    name:'project',
    title: 'Project',
    type: 'document',
    fields: [
        defineField({
            name: 'title',
            title: 'Title',
            type: 'string',
            validation: (rule) => rule.required(),
        }),
        defineField({
            name: 'slug',
            title: 'Slug',
            type: 'slug',
            options: {source: 'title'},
            validation: (rule) => rule.required()
        }),
        defineField({
            name: 'description',
            title: 'Description',
            type: 'text',
            rows: 3
        }),
        defineField({
            name: 'status',
            title: 'Status',
            type: 'string',
            options: { list: ['draft', 'published', 'archived']}
        })
    ],
    preview: {
        select: {
            title: 'title',
            subtitle: 'status'
        },
    }
})