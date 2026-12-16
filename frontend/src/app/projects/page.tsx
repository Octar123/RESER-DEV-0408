import Link from "next/link";
import { sanityClient } from "@/lib/sanity";
import { PROJECTS_QUERY } from "@/lib/queries";
import type { PROJECTS_QUERY_RESULT } from "@/lib/sanity.types";

export default async function ProjectPage() {
    const projects = await sanityClient.fetch<PROJECTS_QUERY_RESULT>(PROJECTS_QUERY);

    return (
        <main className="p-8">
            <h1 className="text-2xl font-bold mb-4">Projects</h1>
            <ul className="space-y-2">
                {projects.map((p) => (
                    <li key={p.slug}>
                        <Link href={`/projects/${p.slug}`} className="text-blue-600 underline">
                            {p.title}
                        </Link>
                    </li>
                ))}
            </ul>
        </main>
    )
}
