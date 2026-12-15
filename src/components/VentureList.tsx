import { ventures } from "@/content";

const STATUS: Record<string, string> = {
  building: "Building now",
  live: "Live",
  archived: "Archived",
  "in-progress": "In progress",
};

export function VentureList() {
  return (
    <ul className="border-t border-line">
      {ventures.map((v) => {
        const body = (
          <div className="grid gap-2 py-8 md:grid-cols-[1fr_1.3fr_auto] md:items-baseline md:gap-12">
            <div>
              <h3 className="text-2xl font-semibold tracking-tight md:text-3xl">{v.name}</h3>
              <p className="mt-1 text-[15px] text-soft">
                {v.role} · {STATUS[v.status]}
              </p>
            </div>
            <p className="max-w-xl text-soft">{v.summary}</p>
            <p className="accent text-2xl text-blue md:text-right md:text-3xl">{v.metric ?? ""}</p>
          </div>
        );
        return (
          <li key={v.slug} className="border-b border-line">
            {v.href ? (
              <a href={v.href} target="_blank" rel="noopener noreferrer" className="group block [&_h3]:transition-colors hover:[&_h3]:text-blue">
                {body}
              </a>
            ) : (
              body
            )}
          </li>
        );
      })}
    </ul>
  );
}
