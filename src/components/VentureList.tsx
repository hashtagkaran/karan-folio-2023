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
      {ventures.map((v, i) => {
        const body = (
          <div className="grid gap-2 py-8 transition-colors duration-300 group-hover:[&_p]:text-ink md:grid-cols-[1fr_1.3fr_auto] md:items-baseline md:gap-12">
            <div>
              <h3 className="text-2xl font-semibold tracking-tight md:text-3xl">{v.name}</h3>
              <p className="mt-1 text-[15px] text-soft">
                {v.role} · {STATUS[v.status]}
              </p>
            </div>
            <p className="max-w-xl text-soft">{v.summary}</p>
            <p className="accent text-2xl md:text-right md:text-3xl">{v.metric ?? ""}</p>
          </div>
        );
        return (
          <li key={v.slug} data-rv className="up border-b border-line" style={{ "--i": i } as React.CSSProperties}>
            {v.href ? (
              <a href={v.href} target="_blank" rel="noopener noreferrer" data-cursor="Visit" className="sweep group -mx-3 block px-3 md:-mx-6 md:px-6">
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
