import Seo from "../components/Seo";
import { ArrowLink, ButtonLink } from "../components/ui";

export default function NotFound() {
  return (
    <>
      <Seo title="Page not found" description="This page doesn't exist on brendansenatus.com." noindex />
      <section aria-labelledby="page-title" className="bg-field text-on-field">
        <div className="wrap pb-16 pt-10 lg:pb-24 lg:pt-16">
          <h1 id="page-title" className="d text-[42px] leading-[46px] tracking-[-0.02em] lg:text-[64px] lg:leading-[66px]">
            Page not found
          </h1>
          <p className="mt-4 max-w-[620px] text-[17px] leading-[27px] text-on-field-2 lg:text-[20px] lg:leading-[31px]">
            That address doesn&apos;t match a page on this site. It may have moved, or the link may have a typo.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2">
            <ButtonLink href="/" variant="light">
              Go to the homepage
            </ButtonLink>
            <ArrowLink href="/projects" className="text-[16px]">
              See my projects
            </ArrowLink>
          </div>
        </div>
      </section>
    </>
  );
}
