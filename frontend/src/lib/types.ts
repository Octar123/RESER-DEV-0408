export type ProjectStatus = 'draft' | 'published' | 'archived';

export type Project = {
    title: string;
    slug: string;
    description: string | null;
    status: ProjectStatus;
}