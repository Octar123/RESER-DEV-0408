import { defineQuery } from "groq";

export const PROJECTS_QUERY = defineQuery(`*[_type == "project" && status == "published"]{
    title,
    "slug": slug.current,
    description,
    status
} | order(_createdAt desc)`);

export const PROJECT_BY_SLUG_QUERY = defineQuery(`*[_type == "project" && slug.current == $slug && status == "published"][0]{
    title,
    description,
    status
}`);
