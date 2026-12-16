import { sanityClient } from "./sanity";
import { PROJECTS_QUERY, PROJECT_BY_SLUG_QUERY } from "./queries";
import { getPayloadProjects, getPayloadProjectBySlug } from "./payload";
import type { Project, ProjectStatus } from "./types";

const provider = process.env.NEXT_PUBLIC_CMS ?? 'sanity';

type SanityProjectDoc = {
  title: string | null;
  slug: string;
  description: string | null;
  status: ProjectStatus;
};

function toProject(doc: SanityProjectDoc): Project {
  return {
    title: doc.title ?? 'Untitled',
    slug: doc.slug,
    description: doc.description ?? null,
    status: doc.status,
  };
}

export async function getProjects(): Promise<Project[]> {
  if (provider === 'payload') return getPayloadProjects();
  const docs = await sanityClient.fetch<SanityProjectDoc[]>(PROJECTS_QUERY);
  return docs.map(toProject);
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  if (provider === 'payload') return getPayloadProjectBySlug(slug);
  const doc = await sanityClient.fetch<SanityProjectDoc | null>(PROJECT_BY_SLUG_QUERY, { slug });
  return doc ? toProject(doc) : null;
}