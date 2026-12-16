import { Project, ProjectStatus, TeamMember } from "./types";

const PAYLOAD_URL = process.env.NEXT_PUBLIC_PAYLOAD_URL ?? 'http://localhost:3001';

type PayloadDoc = {
    id: number;
    title: string;
    slug: string;
    description: string | null;
    status: ProjectStatus;
}

function toProject(doc: PayloadDoc): Project {
    return {
        title: doc.title,
        slug: doc.slug,
        description: doc.description ?? null,
        status: doc.status,
    };
}

export async function getPayloadProjects(): Promise<Project[]> {
    const params = new URLSearchParams();
    params.set('where[status][equals]', 'published');
    params.set('sort', '-createdAt');
    params.set('limit', '100');
    params.set('depth', '0');

    const res = await fetch(`${PAYLOAD_URL}/api/projects?${params.toString()}`);
    if (!res.ok) throw new Error(`Payload fetch failed: ${res.status}`);
    const data: { docs: PayloadDoc[] } = await res.json();
    return data.docs.map(toProject);
}

export async function getPayloadProjectBySlug(slug: string): Promise<Project | null> {
    const params = new URLSearchParams();
    params.set('where[slug][equals]', slug);
    params.set('where[status][equals]', 'published');
    params.set('limit', '1');
    params.set('depth', '0');

    const res = await fetch(`${PAYLOAD_URL}/api/projects?${params.toString()}`);
    if (!res.ok) throw new Error(`Payload fetch failed: ${res.status}`);
    const data: { docs: PayloadDoc[] } = await res.json();
    const doc = data.docs[0];

    return doc ? toProject(doc) : null;
}

type PayloadTeamMemberDoc = {
    id: number;
    name: string;
    role: string;
    bio: string | null;
    order: number | null;
    status: ProjectStatus;
}

function toTeamMember(doc: PayloadTeamMemberDoc): TeamMember {
    return {
        name: doc.name,
        role: doc.role,
        bio: doc.bio ?? null,
        order: doc.order ?? null,
        status: doc.status,
    };
}

export async function getPayloadTeamMembers(): Promise<TeamMember[]> {
    const params = new URLSearchParams();
    params.set('where[status][equals]', 'published');
    params.set('sort', 'order');
    params.set('limit', '100');
    params.set('depth', '0');

    const res = await fetch(`${PAYLOAD_URL}/api/team-members?${params.toString()}`);
    if (!res.ok) throw new Error(`Payload fetch failed: ${res.status}`);
    const data: { docs: PayloadTeamMemberDoc[] } = await res.json();
    return data.docs.map(toTeamMember);
}
