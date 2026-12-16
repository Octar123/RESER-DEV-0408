export type ProjectStatus = 'draft' | 'published' | 'archived';

export type Project = {
    title: string;
    slug: string;
    description: string | null;
    status: ProjectStatus;
}

export type TeamMember = {
    name: string;
    role: string;
    bio: string | null;
    order: number | null;
    status: ProjectStatus;
}