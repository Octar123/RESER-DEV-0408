import { getTeamMembers } from "@/lib/cms";

export default async function TeamPage() {
    const members = await getTeamMembers();

    return (
        <main className="p-8">
            <h1 className="text-2xl font-bold mb-4">Team</h1>
            <ul className="space-y-2">
                {members.map((m) => (
                    <li key={`${m.order ?? ''}-${m.name}`}>
                        <span className="font-semibold">{m.name}</span>
                        <span className="text-gray-600"> — {m.role}</span>
                    </li>
                ))}
            </ul>
        </main>
    )
}
