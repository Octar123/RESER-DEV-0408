import type { CollectionConfig } from "payload";

export const Projects: CollectionConfig = {
    slug: 'projects',
    admin: { useAsTitle: 'title'},
    access: {read: () => true},
    fields: [
        {name: 'title', type: 'text', required: true},
        {name: 'slug', type: 'text', required: true, unique: true},
        {name: 'description', type: 'textarea'},
        {
            name: 'status',
            type: 'select',
            options: ['draft', 'published', 'archived'],
            defaultValue: 'draft',
        }
    ]
}