import type { CollectionConfig } from "payload";

export const TeamMembers: CollectionConfig = {
    slug: 'team-members',
    admin: { useAsTitle: 'name'},
    access: {read: ({req: { user }}) => {
        if(user) return true;
        return { status: { equals: 'published'}};
    }},
    fields: [
        {name: 'name', type: 'text', required: true},
        {name: 'role', type: 'text', required: true},
        {name: 'bio', type: 'textarea'},
        {name: 'order', type: 'number'},
        {
            name: 'status',
            type: 'select',
            options: ['draft', 'published', 'archived'],
            defaultValue: 'draft',
        }
    ]
}
