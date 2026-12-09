import { PageHero } from "./PageHero";

type Section = { h: string; p?: readonly string[]; list?: readonly string[] };
export function PolicyPage({ path, policy }: { path: string; policy: { title: string; lead: string; updated: string; sections: readonly Section[] } }) {
  return (
    <>
      <PageHero path={path} crumb={policy.title} title={policy.title} lead={policy.lead} />
      <article className="container-x max-w-3xl py-14">
        <p className="inline-block rounded-full bg-mist px-4 py-2 text-sm font-semibold text-ink-soft">{policy.updated}</p>
        {policy.sections.map((s) => (
          <section key={s.h} className="mt-10">
            <h2 className="text-2xl font-extrabold">{s.h}</h2>
            {s.list && <ul className="mt-3 list-disc space-y-1.5 pl-6 text-ink-soft">{s.list.map((l) => <li key={l}>{l}</li>)}</ul>}
            {s.p?.map((t) => <p key={t} className="mt-3 leading-relaxed text-ink-soft">{t}</p>)}
          </section>
        ))}
      </article>
    </>
  );
}
