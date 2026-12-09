import Image from "next/image";
import clsx from "clsx";
import { WORK_BY_SLUG, workSrc } from "@/data/work";

/** Cropped photo tile. Pass the aspect/height classes you want via className. */
export function Photo({ slug, className, sizes = "(min-width:1024px) 25vw, 50vw", caption, priority, position = "center" }: { slug: string; className?: string; sizes?: string; caption?: boolean; priority?: boolean; position?: string }) {
  const w = WORK_BY_SLUG[slug];
  return (
    <figure className={clsx("group relative overflow-hidden rounded-2xl bg-mist", className)}>
      <Image src={workSrc(slug)} alt={w.title} fill sizes={sizes} priority={priority} style={{ objectPosition: position }} className="object-cover transition duration-700 group-hover:scale-105" />
      {caption && (
        <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-deep/85 to-transparent px-4 pb-3 pt-10 text-sm font-bold text-white">{w.title}</figcaption>
      )}
    </figure>
  );
}
