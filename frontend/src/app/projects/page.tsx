import Link from "next/link";
import { getProjects } from "@/lib/cms";

export default async function ProjectPage() {
    const projects = await getProjects();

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
