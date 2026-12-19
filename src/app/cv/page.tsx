import type { Metadata } from "next";
import { ArrowDownToLine } from "lucide-react";
import { CvDocument } from "@/components/cv/CvDocument";
import { JsonLd } from "@/components/shared/JsonLd";
import { breadcrumbLd, pageMetadata } from "@/lib/metadata";
import { CV_PDF_PATH, SITE_URL } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Academic CV",
  description: "Academic curriculum vitae of Jahid Hasan — education, research experience, publications, skills and awards.",
  path: "/cv/",
});

export default function CvPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Academic CV", path: "/cv/" }])} />
      <div className="cv-toolbar on-dark bg-forest-900 text-white print:hidden">
        <div className="container-page flex flex-wrap items-center justify-between gap-4 pb-8 pt-28">
          <div>
            <p className="label label-plain text-lime">Curriculum vitae</p>
            <p className="mt-1 text-sm text-on-dark-muted">Generated from the same content as this website. Last updated December 2026.</p>
          </div>
          <a href={CV_PDF_PATH} download className="btn btn-lime"><ArrowDownToLine aria-hidden className="h-4 w-4" /> Download PDF</a>
        </div>
      </div>
      <div className="bg-paper py-10 print:bg-white print:py-0 sm:py-14">
        <CvDocument siteUrl={SITE_URL} />
      </div>
    </>
  );
}
