import { experience } from "@/content";
import { formatMonth } from "@/lib/format";

export function ExperienceList() {
  return (
    <ol className="border-t border-line">
      {experience.map((role) => (
        <li key={role.company} className="grid gap-4 border-b border-line py-10 md:grid-cols-[1fr_1.6fr] md:gap-12">
          <div>
            <h3 className="text-2xl font-semibold tracking-tight">{role.company.replace(/ (Pvt\. )?Ltd\.$/, "")}</h3>
            <p className="mt-1">{role.title}</p>
            <p className="mt-1 text-[15px] text-soft">
              {formatMonth(role.start)} to {formatMonth(role.end)} · {role.location}
            </p>
          </div>
          <ul className="max-w-2xl space-y-2 text-soft">
            {role.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  );
}
