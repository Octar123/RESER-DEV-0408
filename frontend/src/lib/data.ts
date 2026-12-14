export type Project = {
    title: string;
    slug: string;
    description: string;
    status: 'draft' | 'published' | 'archived';
};

export const projects: Project[] = [
    { title: 'Alpha', slug: 'alpha', description: 'First project', status: 'published' },
  { title: 'Beta', slug: 'beta', description: 'Second project', status: 'published' },
  { title: 'Gamma', slug: 'gamma', description: 'Draft one', status: 'draft' },
];