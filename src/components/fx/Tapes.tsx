import { Marquee } from "./Marquee";

/**
 * Two running strips crossed like tape: a lime one and an ink one, tilted in
 * opposite directions and running opposite ways.
 */
export function Tapes({ a, b }: { a: readonly string[]; b: readonly string[] }) {
  return (
    <div className="relative h-[clamp(12rem,24vw,22rem)] overflow-hidden">
      <div className="absolute inset-x-[-6%] top-[38%] -translate-y-1/2 -rotate-[4deg]">
        <Marquee items={b} reverse speed={0.6} className="bg-ink text-paper" starClass="text-lime" />
      </div>
      <div className="absolute inset-x-[-6%] top-[60%] -translate-y-1/2 rotate-[3deg]">
        <Marquee items={a} speed={0.7} className="bg-lime text-ink shadow-[0_18px_40px_-18px_rgb(0_0_0/0.45)]" starClass="text-ink" />
      </div>
    </div>
  );
}
