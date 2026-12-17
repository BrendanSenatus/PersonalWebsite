import Seo from "../components/Seo";
import { ButtonLink } from "../components/ui";
import { site } from "../data/site";

export default function Contact() {
  return (
    <>
      <Seo title="Contact" description={`Contact Brendan Senatus. ${site.availability}`} path="/contact" />
      <div className="wrap">
        <section className="pb-8 pt-16">
          <h1 className="font-serif text-[clamp(44px,6vw,64px)] font-medium leading-[1.05]">Let&apos;s connect.</h1>
          <p className="mt-5 max-w-[620px] text-[19px] text-ink-2">
            I&apos;m graduating in May 2027 and looking for full-time roles in cloud security engineering and incident
            response.
          </p>
          <p className="mt-6 font-mono text-[15px]">
            <a href={`mailto:${site.email}`} className="underline decoration-rule decoration-2 hover:decoration-ink">
              {site.email}
            </a>
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href={`mailto:${site.email}`}>Email me</ButtonLink>
            <ButtonLink href={site.linkedin} variant="secondary" external>
              LinkedIn
            </ButtonLink>
            <ButtonLink href={site.github} variant="secondary" external>
              GitHub
            </ButtonLink>
            <ButtonLink href={site.resume} variant="secondary" download>
              Download résumé
            </ButtonLink>
          </div>
        </section>
      </div>
    </>
  );
}
