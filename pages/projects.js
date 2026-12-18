import Seo from "../components/Seo";
import { ArrowLink, Label } from "../components/ui";
import { projects } from "../data/site";

export default function Projects() {
  return (
    <>
      <Seo
        title="Projects"
        description="Cloud security projects by Brendan Senatus: STORM, an Azure incident-response lab built during his Centene internship; BLAST RADIUS, a Kubernetes security lab; a security monitoring home lab; and a Microsoft Sentinel lab."
        path="/projects"
      />
      <div className="wrap">
        <header className="pb-12 pt-16">
          <h1 className="font-serif text-[clamp(44px,6vw,64px)] font-medium leading-[1.05]">Projects</h1>
          <p className="mt-4 max-w-[640px] text-[19px] text-ink-2">
            Cloud security work from my Centene internship and my own labs.
          </p>
        </header>
        <ul>
          {projects.map((p, i) => (
            <li
              key={p.slug}
              className={`border-t border-ink py-8 ${i === projects.length - 1 ? "border-b border-b-rule" : ""}`}
            >
              <Label>{p.context}</Label>
              <h2 className="mt-2 max-w-[820px] font-serif text-[30px] font-medium leading-tight">{p.title}</h2>
              <p className="mt-3 max-w-[720px] text-ink-2">{p.summary}</p>
              {p.credit && <p className="mt-2 text-[15px] text-muted">{p.credit}</p>}
              <Label className="mt-3">{p.stack}</Label>
              <div className="mt-1">
                <ArrowLink href={p.href} external={p.external}>
                  {p.external ? "View on GitHub" : "Read the walkthrough"}
                </ArrowLink>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
