import { projects } from "@/lib/data";
import { notFound } from "next/navigation";

export default async function DetailPage({params}:{params: {slug:string}}) {
    const {slug} = await params;
    const project = projects.find((p) => p.slug === slug);

    if(!project){
        notFound();
    }
    return (
        <div>
            <h1>{project?.title}</h1>
            <p>{project?.description}</p>
        </div>
    );
}