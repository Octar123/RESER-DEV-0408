import Link from "next/link";
import {projects} from '@/lib/data'

export default function ProjectPage() {
    const published = projects.filter((p) => p.status === 'published');

    return (
        <main className="p-8">
            <h1 className="text-2xl font-bold mb-4">Projects</h1>
            <ul className="space-y-2">
                {published.map((p) => (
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
