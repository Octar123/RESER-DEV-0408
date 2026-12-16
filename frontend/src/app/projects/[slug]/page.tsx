import Link from "next/link";
import { notFound } from "next/navigation";
import StatusBadge from "@/components/StatusBadge";
import { getProjectBySlug } from "@/lib/cms";

export default async function DetailPage({params}:{params: Promise<{slug:string}>}) {
    const {slug} = await params;
    const project = await getProjectBySlug(slug);

    if(!project){
        notFound();
    }
    return (
        <div className="p-8">
            <Link href="/projects" className="text-blue-600 underline">← Projects</Link>
            <h1 className="text-2xl font-bold mt-4">{project.title}</h1>
            <p>{project.description}</p>
            <StatusBadge  status={project.status}/>
        </div>
    );
}