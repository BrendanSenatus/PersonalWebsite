import Seo from "../components/Seo";
import { ButtonLink } from "../components/ui";
import { site } from "../data/site";

export default function Contact() {
  return (
    <>
      <Seo title="Contact" description={`Contact Brendan Senatus. ${site.availability}`} path="/contact" />
      <section aria-labelledby="page-title" className="bg-field text-on-field">
        <div className="wrap pb-16 pt-10 lg:pb-24 lg:pt-16">
          <h1 id="page-title" className="d text-[42px] leading-[46px] tracking-[-0.02em] lg:text-[64px] lg:leading-[66px]">
            Let&apos;s connect.
          </h1>
          <p className="mt-4 max-w-[620px] text-[17px] leading-[27px] text-on-field-2 lg:text-[20px] lg:leading-[31px]">
            I&apos;m graduating in May 2027 and looking for full-time roles in cloud security engineering and incident
            response.
          </p>
          <p className="mt-6">
            <a
              href={`mailto:${site.email}`}
              className="font-mono text-[15px] text-on-field underline decoration-brass decoration-[1.5px] underline-offset-[5px] [overflow-wrap:anywhere]"
            >
              {site.email}
            </a>
          </p>
          <div className="mt-8 grid gap-2.5 sm:flex sm:flex-wrap sm:gap-3">
            <ButtonLink href={`mailto:${site.email}`} variant="light">
              Email me
            </ButtonLink>
            <ButtonLink href={site.linkedin} variant="light-outline" external>
              LinkedIn
            </ButtonLink>
            <ButtonLink href={site.github} variant="light-outline" external>
              GitHub
            </ButtonLink>
            <ButtonLink href={site.resume} variant="light-outline" download>
              Download résumé
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
