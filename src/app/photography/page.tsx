import type { Metadata } from "next";
import { images } from "@/content";
import { contact } from "@/content/contact";
import { photographer, photographyGroups, photographyIntro } from "@/content/photography";
import { PageHeader } from "@/components/shared/PageHeader";
import { Gallery } from "@/components/gallery/Gallery";
import { JsonLd } from "@/components/shared/JsonLd";
import { breadcrumbLd, pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Photography",
  description: "Nature and wildlife photography by Jahid Hasan: insects, birds, reptiles, landscapes and weather.",
  path: "/photography/",
});

export default function PhotographyPage() {
  const flickr = contact.profiles.find((p) => p.id === "flickr");
  const all = Object.values(images).filter((i) => i.category === "photography");
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Photography", path: "/photography/" }])} />
      <PageHeader eyebrow="Photography" title="Field notes in pictures" intro={photographyIntro}>
        <nav aria-label="Photo groups" className="mt-10">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-white">
            {photographyGroups.map((g) => (<li key={g}><a className="underline-offset-4 hover:underline" href={`#${g.toLowerCase().replace(/\W+/g, "-")}`}>{g}</a></li>))}
            {flickr && (<li><a className="underline-offset-4 hover:underline text-lime" href={flickr.href} target="_blank" rel="me noopener">More on Flickr<span className="sr-only"> (opens in a new tab)</span></a></li>)}
          </ul>
        </nav>
      </PageHeader>
      <div className="container-page py-12 md:py-16">
        {photographyGroups.map((g) => {
          const items = all.filter((i) => i.group === g);
          if (!items.length) return null;
          const id = g.toLowerCase().replace(/\W+/g, "-");
          return (
            <section key={g} id={id} aria-labelledby={`${id}-h`} className="scroll-mt-24 border-t border-line py-10">
              <h2 id={`${id}-h`} className=" text-3xl text-ink">{g}</h2>
              <div className="mt-8"><Gallery items={items} label={g} layout="masonry" attribution={`Photograph: ${photographer}`} /></div>
            </section>
          );
        })}
        <p className="meta mt-6">All photographs © {photographer}. Species are not identified here, and locations are deliberately omitted.</p>
      </div>
    </>
  );
}
