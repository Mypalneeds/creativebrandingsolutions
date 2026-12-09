import Link from "next/link";
import { btn } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="container-x py-32 text-center">
      <p className="eyebrow justify-center">Error 404</p>
      <h1 className="mt-4 text-5xl font-extrabold">That page isn’t here</h1>
      <p className="mx-auto mt-4 max-w-md text-lg text-ink-soft">The link may be old or mistyped. Head back to the homepage or browse our work.</p>
      <div className="mt-8 flex justify-center gap-3"><Link href="/" className={btn("primary")}>Go Home</Link><Link href="/work/" className={btn("outline")}>See Our Work</Link></div>
    </section>
  );
}
