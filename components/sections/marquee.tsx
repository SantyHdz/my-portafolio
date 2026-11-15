import { marquee } from "@/lib/data";

function Row({ reverse = false }: { reverse?: boolean }) {
  return (
    <div className="flex overflow-hidden">
      {[0, 1].map((copy) => (
        <div
          key={copy}
          aria-hidden={copy === 1}
          className={`flex shrink-0 gap-4 pr-4 ${reverse ? "animate-marquee-reverse" : "animate-marquee"}`}
        >
          {marquee.map((item) => (
            <span
              key={item}
              className="rounded-full border border-white/10 bg-white/[0.03] px-6 py-2.5 font-mono text-sm text-slate-300"
            >
              {item}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

export function Marquee() {
  return (
    <section aria-label="Technologies" className="space-y-4 border-y border-white/10 py-10">
      <Row />
      <Row reverse />
    </section>
  );
}
