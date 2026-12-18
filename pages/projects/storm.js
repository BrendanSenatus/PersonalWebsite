import Seo from "../../components/Seo";
import SlideViewer from "../../components/SlideViewer";
import ArchitectureMap from "../../components/storm/ArchitectureMap";
import ContainmentDiagram from "../../components/storm/ContainmentDiagram";
import Ledger from "../../components/storm/Ledger";
import Lifecycle from "../../components/storm/Lifecycle";
import { BackLink, Bullets, ButtonLink, Eyebrow, H2, Mono, Shot } from "../../components/ui";
import { evidence, irLab } from "../../data/site";

// Resources from main.tf
const resources = [
  "Resource group, virtual network and subnet",
  "Network security group, plus its association to the subnet",
  "Public IP (Standard SKU) and network interface",
  "Ubuntu 22.04 virtual machine",
  "Storage account",
  "Key Vault with RBAC authorization, and a role assignment",
  "Microsoft Entra ID user",
  "App registration and its service principal",
  "Azure SQL server and database",
];

// The original deck, slide by slide. "Looking back" notes mark where it claims more than I verified.
const slides = [
  {
    src: "/storm/slide-1.png",
    alt: "Title slide: STORM, Automated Incident Response Test Environment. Deploy, Compromise, Contain, Destroy.",
    caption: "Title slide. STORM was my team's name at Centene.",
  },
  {
    src: "/storm/slide-2.png",
    alt: "The Problem: about 3 hours per environment set up manually, builds vary by who does it, forgotten resources keep running.",
    caption: "The problem: building an IR test environment by hand.",
  },
  {
    src: "/storm/slide-3.png",
    alt: "The Solution: one automated system for Deploy, Compromise, Contain, Destroy, built with Terraform, GitLab CI/CD and Azure.",
    caption: "The solution: one pipeline for the whole lifecycle.",
    lookingBack:
      "Terraform made builds consistent by design, but partial applies and state drift still needed manual cleanup.",
  },
  {
    src: "/storm/slide-4.png",
    alt: "How It Works: GitLab pipeline with validate, plan, apply and destroy stages; apply and destroy are manual.",
    caption: "How it works: apply and destroy wait for manual approval.",
  },
  {
    src: "/storm/slide-5.png",
    alt: "In the Template: two Terraform variables, storm_nsg_access defaulting to Deny and storm_user_account_enabled defaulting to false.",
    caption: "In the template: two variables control the two containment actions.",
  },
  {
    src: "/storm/slide-6.png",
    alt: "Containment in Action: nmap before containment finds SSH open on port 22; after, nmap reports the host seems down.",
    caption: "Network containment: the same external scan, before and after.",
  },
  {
    src: "/storm/slide-7.png",
    alt: "Containment in Action: the user's account status shows Enabled before containment and Disabled after.",
    caption: "Identity containment: the account shows Disabled after the run.",
    lookingBack:
      "I verified the account's disabled status in Entra. I didn't test a rejected sign-in or revoke existing sessions.",
  },
  {
    src: "/storm/slide-8.png",
    alt: "Value: fast and repeatable, consistent with fewer mistakes, no orphaned resources, safe sandbox.",
    caption: "The value I pitched.",
    lookingBack:
      "Teardown didn't always run clean, and disabling an account may leave sessions that were already signed in active. Both are under What I'd do next.",
  },
];

const jump = [
  { id: "overview", label: "Overview" },
  { id: "containment", label: "Containment" },
  { id: "evidence", label: "Evidence" },
  { id: "architecture", label: "Architecture" },
  { id: "lessons", label: "Lessons" },
  { id: "presentation", label: "Presentation" },
];

const muted = (t) => <span className="text-muted">{t}</span>;
const note = (t) => <span className="text-green">{t}</span>;

// Phones: comments sit above their lines. The longest line is 50 characters; the block runs edge to edge
// and its font scales so that line fits at 390px and up.
const CODE_PHONE = (
  <>
    {muted("# main.tf (excerpt)")}
    {"\nsecurity_rule {\n"}
    {'  name      = "allow-all-inbound-traffic"\n  '}
    {note('# "Allow" → "Deny" to contain')}
    {"\n  access    = var.storm_nsg_access\n"}
    {'  direction = "Inbound"\n  '}
    {muted("# ...all ports, protocols and sources")}
    {'\n}\n\nresource "azuread_user" "storm_user" {\n  '}
    {note("# true → false to contain")}
    {"\n  account_enabled = var.storm_user_account_enabled\n  "}
    {muted("# ...")}
    {"\n}"}
  </>
);

const CODE_DESKTOP = (
  <>
    {muted("# main.tf (excerpt)")}
    {"\nsecurity_rule {\n"}
    {'  name      = "allow-all-inbound-traffic"\n'}
    {"  access    = var.storm_nsg_access          "}
    {note('# "Allow" → "Deny" to contain')}
    {'\n  direction = "Inbound"\n  '}
    {muted("# ...all ports, protocols and sources")}
    {'\n}\n\nresource "azuread_user" "storm_user" {\n'}
    {"  account_enabled = var.storm_user_account_enabled   "}
    {note("# true → false to contain")}
    {"\n  "}
    {muted("# ...")}
    {"\n}"}
  </>
);

function Section({ id, title, children }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-6 pt-[72px] lg:pt-28">
      <H2 id={`${id}-title`} className="max-w-[900px]">
        {title}
      </H2>
      {children}
    </section>
  );
}

function P({ children, className = "" }) {
  return (
    <p className={`mt-3.5 max-w-[760px] text-[17px] leading-[27px] text-ink-2 lg:text-[18px] lg:leading-[29px] ${className}`}>
      {children}
    </p>
  );
}

function FullShotLink({ href }) {
  return (
    <a href={href} className="cap inline-flex min-h-[44px] items-center underline sm:hidden">
      Open the full screenshot
    </a>
  );
}

export default function Storm() {
  return (
    <>
      <Seo
        title={irLab.title}
        description="An Azure incident-response test environment that Brendan Senatus designed and built alone during a Centene internship, using Terraform and GitLab CI/CD. Containment runs through the same pipeline behind manual approval."
        path="/projects/storm"
        image="/og-storm.png"
        imageAlt="Automated Incident Response Test Environment: an Azure lab Brendan Senatus designed and built during a Centene internship, with Terraform and GitLab CI/CD."
      />

      <section aria-labelledby="page-title" className="bg-field text-on-field">
        <div className="wrap pb-9 pt-2 lg:pb-10 lg:pt-6">
          <BackLink href="/projects">All projects</BackLink>
          <Eyebrow className="mt-3.5 lg:mt-5">Centene internship · Summer 2026</Eyebrow>
          <h1
            id="page-title"
            className="d mt-2.5 max-w-[900px] text-[36px] leading-10 tracking-[-0.018em] lg:text-[60px] lg:leading-[64px]"
          >
            {irLab.title}
          </h1>
          <p className="mt-3.5 max-w-[760px] text-[18px] leading-[27px] text-on-field-2 lg:text-[21px] lg:leading-[31px]">
            An Azure incident-response lab, built and contained with code.
          </p>
          <p className="mt-3.5 max-w-[760px] text-[16px] leading-6 text-on-field">{irLab.teamNote}</p>
          <dl className="mt-6 lg:mt-10 lg:grid lg:grid-cols-4 lg:gap-8">
            {[
              ["Role", "Designed and built it on my own"],
              ["Stack", "Terraform · GitLab CI/CD · Azure"],
              ["Setup time", "~10 min through the pipeline, demonstrated. By hand, ~3 hrs, estimated."],
              ["Verified with", "An external nmap scan for the network, and the Microsoft Entra admin center for the account"],
            ].map(([term, detail]) => (
              <div key={term} className="border-t border-on-field/20 py-3 lg:pb-0 lg:pt-3.5">
                <dt className="text-[14px] font-semibold leading-5 text-brass">{term}</dt>
                <dd className="mt-0.5 text-[15px] leading-[22px] text-on-field lg:mt-1 lg:text-[15.5px] lg:leading-[23px]">
                  {detail}
                </dd>
              </div>
            ))}
          </dl>
          <nav aria-label="On this page" className="mt-6 border-t border-on-field/20 pt-2 lg:mt-10">
            <ul className="flex flex-wrap gap-x-6">
              {jump.map(({ id, label }) => (
                <li key={id}>
                  <a href={`#${id}`} className="al text-[15px]">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      <div className="wrap pb-24 lg:pb-32">
        <section id="overview" aria-labelledby="short" className="scroll-mt-6 pt-10 lg:pt-[72px]">
          <h2 id="short" className="eb">
            The short version
          </h2>
          <p className="mt-2.5 max-w-[820px] text-[20px] leading-[31px] lg:text-[24px] lg:leading-[37px]">
            Security teams rehearse incident response in test environments. Building one by hand was estimated at about
            three hours, and it came out a little different depending on who built it. I automated the setup with
            Terraform and GitLab CI/CD, and it deploys in about ten minutes, as I demonstrated. I start containment
            through the same pipeline. Each action is one setting in code: after I approve the apply job, Terraform
            switches the inbound network rule from Allow to Deny, or disables the Microsoft Entra ID test account treated
            as compromised.
          </p>
          <h2 id="run" className="d mt-14 text-[30px] leading-[35px] lg:mt-[88px] lg:text-[40px] lg:leading-[46px]">
            One run of the exercise
          </h2>
          <div className="mt-6 lg:mt-9">
            <Lifecycle />
          </div>
        </section>

        <Section id="containment" title="How containment works">
          <P>
            Containment is something I start, not something the lab detects on its own. Each action is one variable,
            applied through the same pipeline:
          </P>
          <div className="mt-7 lg:mt-11">
            <ContainmentDiagram />
          </div>
          <div className="mt-7 max-w-[760px] lg:mt-14">
            <ol className="space-y-3 text-[17px] leading-[27px] text-ink-2 lg:text-[18px] lg:leading-[29px]">
              {[
                <>
                  Change the variable in <Mono nowrap>variables.tf</Mono>: <Mono nowrap>storm_nsg_access</Mono> from{" "}
                  <Mono nowrap>&quot;Allow&quot;</Mono> to <Mono nowrap>&quot;Deny&quot;</Mono> for the network, or{" "}
                  <Mono>storm_user_account_enabled</Mono> from <Mono nowrap>true</Mono> to <Mono nowrap>false</Mono> for
                  the account.
                </>,
                "Commit and push. Validate and plan run automatically.",
                "Trigger the manual apply job in GitLab.",
                "Check the result from outside: an external nmap scan for the network, and the account's status in the Microsoft Entra admin center.",
              ].map((step, i) => (
                <li key={i} className="flex gap-3.5">
                  <span aria-hidden="true" className="d w-[18px] flex-none text-brass-text">
                    {i + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
            <pre
              tabIndex={0}
              aria-label="main.tf excerpt"
              className="-mx-[clamp(20px,5vw,64px)] mt-6 overflow-x-auto bg-panel px-3 py-4 font-mono text-[length:min(12px,calc((100vw_-_24px)/30))] leading-5 text-ink sm:mx-0 sm:px-4 sm:text-[12.5px] lg:mt-7 lg:px-[26px] lg:py-[22px] lg:text-[14px] lg:leading-[23px]"
            >
              <code className="lg:hidden">{CODE_PHONE}</code>
              <code className="hidden lg:inline">{CODE_DESKTOP}</code>
            </pre>
            <P className="mt-4">
              Because the change is code, it&apos;s reviewable, and the commit history records what changed and when.
            </P>
          </div>
          <div className="mt-10 max-w-[760px] lg:mt-14">
            <figure>
              <Shot
                src="/storm/evidence/pipeline.png"
                width={1548}
                height={305}
                phone={{ src: "/storm/evidence/pipeline-manual-crop.png", width: 700, height: 124 }}
                alt="GitLab pipeline: validate, plan, apply and destroy jobs, all passed; apply and destroy have manual play buttons."
              />
              <figcaption className="cap mt-2">
                The pipeline, from my demo slides: validate and plan run on push; apply and destroy wait for a manual
                start (the play buttons).
              </figcaption>
            </figure>
            <figure className="mt-8">
              <div className="space-y-3">
                <Shot
                  src="/storm/evidence/variable-nsg.png"
                  width={1250}
                  height={200}
                  maxWidth={625}
                  phone={{ src: "/storm/evidence/variable-nsg-crop.png", width: 800, height: 200 }}
                  alt='Terraform variable storm_nsg_access, description "NSG Inbound Rule Access: Allow = Vulnerable Deny = Contained", default "Deny".'
                />
                <Shot
                  src="/storm/evidence/variable-user.png"
                  width={1052}
                  height={194}
                  maxWidth={526}
                  phone={{ src: "/storm/evidence/variable-user-crop.png", width: 800, height: 194 }}
                  alt="Terraform variable storm_user_account_enabled, default false."
                />
              </div>
              <figcaption className="cap mt-2">
                The two variables in <Mono nowrap>variables.tf</Mono>, from my demo slides, set to their contained values:{" "}
                <Mono nowrap>&quot;Deny&quot;</Mono> and <Mono nowrap>false</Mono>. Containing the lab means changing each
                default to that value.
              </figcaption>
            </figure>
          </div>
        </Section>

        <Section id="evidence" title="Evidence">
          <P>
            Each side of containment has its own check, and neither covers the other. nmap tells me about the network;
            the Entra admin center tells me about the account.
          </P>
          <h3 className="d mt-8 text-[19px] leading-[25px] lg:mt-10 lg:text-[21px] lg:leading-[27px]">
            Network: the same nmap scan, from my laptop outside the lab
          </h3>
          <div className="mt-3 lg:mt-4">
            <figure>
              <Shot {...evidence.nmapBefore} maxWidth={845} />
              <figcaption className="cap mt-2">
                Before containment, 29 June 2026, 13:20: the host is up and <Mono nowrap>22/tcp open ssh</Mono>.
              </figcaption>
              <FullShotLink href={evidence.nmapBefore.src} />
            </figure>
            <figure className="mt-4 sm:mt-6">
              <Shot {...evidence.nmapAfter} maxWidth={646} />
              <figcaption className="cap mt-2">After containment, 16:36 the same day: “Host seems down … (0 hosts up)”.</figcaption>
              <FullShotLink href={evidence.nmapAfter.src} />
            </figure>
            <p className="cap mt-3 max-w-[760px]">
              Screenshots from my demo slides. I covered the lab&apos;s public IP and cropped out the terminal prompt.
            </p>
          </div>
          <h3 className="d mt-10 text-[19px] leading-[25px] lg:mt-12 lg:text-[21px] lg:leading-[27px]">
            Identity: the test account in the Microsoft Entra admin center
          </h3>
          <div className="mt-3 grid max-w-[840px] gap-5 sm:grid-cols-2 sm:gap-8 lg:mt-4">
            <figure>
              <Shot
                src="/storm/evidence/entra-enabled.png"
                width={509}
                height={167}
                maxWidth={407}
                alt="Entra admin center, account status: Enabled."
              />
              <figcaption className="cap mt-2">Before containment: Enabled.</figcaption>
            </figure>
            <figure>
              <Shot
                src="/storm/evidence/entra-disabled.png"
                width={507}
                height={226}
                maxWidth={406}
                alt="Entra admin center, account status: Disabled."
              />
              <figcaption className="cap mt-2">After: Disabled.</figcaption>
            </figure>
          </div>
          <h3 className="d mt-12 text-[21px] leading-[27px] lg:mt-16 lg:text-[24px] lg:leading-[30px]">
            What I verified, observed, and haven&apos;t tested
          </h3>
          <div className="mt-4 max-w-[1000px]">
            <Ledger />
          </div>
        </Section>

        <Section id="architecture" title="What it builds">
          <P>
            I defined the infrastructure resources in <Mono nowrap>main.tf</Mono> and controlled containment through
            variables in <Mono nowrap>variables.tf</Mono>. GitLab CI/CD runs Terraform and stores its remote state.
          </P>
          <ul className="mt-5 max-w-[1000px] border-t border-rule lg:columns-2 lg:gap-14">
            {resources.map((r) => (
              <li
                key={r}
                className="break-inside-avoid border-b border-rule py-[11px] text-[15px] leading-[23px] lg:text-[16px] lg:leading-[25px]"
              >
                {r}
              </li>
            ))}
          </ul>
          <ArchitectureMap />
        </Section>

        <Section id="lessons" title="What went wrong: the vulnerable environment that wasn't">
          <P>The lab has to stand up an exposed target before there&apos;s anything to contain. My first deployment didn&apos;t.</P>
          <ol className="mt-7 max-w-[780px] space-y-[26px]">
            {[
              [
                "Stage 1 · The defect",
                "The network security group had a rule allowing all inbound traffic, but an external nmap scan showed all 1,000 scanned ports filtered. Reading back through the Terraform, I found the group had been created without being associated with the subnet or the network interface, so its rules applied to nothing. Standard SKU public IPs are secure by default: with no network security group attached to the subnet or network interface, Azure blocks all inbound traffic to them.",
              ],
              [
                "Stage 2 · The corrected baseline",
                <>
                  I added an <Mono>azurerm_subnet_network_security_group_association</Mono> resource, committed it, and
                  deployed through the pipeline. The next external scan showed <Mono nowrap>22/tcp open ssh</Mono>: the
                  exposure the exercise needs.
                </>,
              ],
              ["Stage 3 · The containment check", "After switching the rule to Deny, the same external scan lost the host."],
            ].map(([label, text]) => (
              <li key={label}>
                <p className="text-[15px] font-semibold leading-5 text-brass-text">{label}</p>
                <p className="mt-1.5 text-[17px] leading-[27px] text-ink-2 lg:text-[18px] lg:leading-[29px]">{text}</p>
              </li>
            ))}
          </ol>
          <p className="d-quote mt-9 max-w-[880px] text-[23px] leading-[30px] lg:text-[30px] lg:leading-10">
            The lesson: creating a security control isn&apos;t the same as enforcing it. A control can exist and look right
            in the code and the portal while applying to nothing. I verify from the outside.
          </p>
        </Section>

        <Section id="iam" title="An identity lesson: getting the pipeline's permissions right">
          <P>
            The pipeline runs as a service principal. Getting its access right took three rounds, and it still ended up
            with more than it strictly needs.
          </P>
          <ul className="mt-6 max-w-[800px] divide-y divide-rule text-[17px] leading-[27px] text-ink-2 lg:text-[18px] lg:leading-[29px]">
            <li className="pb-[18px]">
              <b className="font-bold text-ink">Terraform hit a 403 on the Entra ID user.</b> The service principal had
              Contributor, an Azure resource role, but managing directory objects takes Microsoft Graph permissions. I
              granted <Mono nowrap>User.ReadWrite.All</Mono> and <Mono nowrap>Directory.Read.All</Mono> with admin
              consent, and later <Mono nowrap>Application.ReadWrite.All</Mono> for the app registration.
            </li>
            <li className="py-[18px]">
              <b className="font-bold text-ink">Moving Key Vault to RBAC failed on</b>{" "}
              <Mono nowrap>roleAssignments/write</Mono>. Contributor deliberately can&apos;t create role assignments; if it
              could, it could grant itself more access. I gave the service principal User Access Administrator with
              Azure&apos;s built-in condition that blocks assigning privileged administrator roles (Owner, User Access
              Administrator, RBAC Administrator). I scoped it to the subscription because teardown destroys the resource
              group, and an assignment scoped to that group went with it. That was a lab trade-off: the pipeline can still
              assign any non-privileged role anywhere in the subscription.
            </li>
            <li className="pt-[18px]">
              <b className="font-bold text-ink">Then the role landed on my own account.</b>{" "}
              <Mono>azurerm_client_config.current</Mono> resolves to whoever runs Terraform, and I&apos;d applied locally.
              From then on, every apply went through the pipeline.
            </li>
          </ul>
        </Section>

        <Section id="reliability" title="Reliability lessons">
          <P>
            Infrastructure as code made the environment consistent by design. Running it repeatedly showed where it
            wasn&apos;t yet:
          </P>
          <Bullets
            className="mt-[18px] max-w-[780px] text-[17px] leading-[27px] text-ink-2 lg:text-[18px] lg:leading-[29px]"
            items={[
              <>
                Cancelled pipeline runs left stale state locks, which I cleared with{" "}
                <Mono nowrap>terraform force-unlock</Mono> after confirming nothing was running.
              </>,
              "VM capacity failures left half-built resources that then blocked the next destroy.",
              "Deleting resources by hand left Terraform's state out of sync with Azure, and deployments failed until I reconciled it.",
              "Destroys failed on resource ordering (a network interface still attached) and on non-empty resource groups.",
              "Key Vault soft delete reserved the vault's name after teardown, so the next deploy failed. It now purges on destroy.",
              "Platform limits: SQL provisioning restricted in some regions, globally unique SQL server names, VM sizes unavailable in eastus2.",
            ]}
          />
          <P className="mt-[18px]">
            Deleting the resource group in the portal became my reliable reset, which tells me the teardown path still
            needed work.
          </P>
        </Section>

        <Section id="next" title="What I'd do next">
          <P>Planned, not built. Each one closes a gap listed under Evidence or in the lessons above.</P>
          <Bullets
            className="mt-[18px] max-w-[780px] text-[17px] leading-[27px] text-ink-2 lg:text-[18px] lg:leading-[29px]"
            items={[
              "Add Microsoft Graph session revocation to identity containment and test how existing sessions respond. Account disablement alone may leave previously authenticated sessions active.",
              "Confirm the VM's state after containment instead of inferring it from an nmap result.",
              "Validate Azure's documented stateful NSG behavior by checking whether an established SSH session persists after the rule changes to Deny.",
              "Narrow the pipeline's role-assignment rights: limit the condition to the one role it assigns (Key Vault Secrets Officer), and scope it to a resource group that outlives teardown or a subscription dedicated to the lab.",
              "Make teardown reliable enough that the portal is never the reset button.",
            ]}
          />
        </Section>

        <Section id="presentation" title="The original presentation">
          <P>
            This is my original internship presentation from summer 2026, when I presented the environment to SOC
            analysts. The deck is titled STORM, my team&apos;s name at Centene. Some conclusions reflect my understanding
            at the time of the demo. The walkthrough above documents what I verified, what remained untested and where
            teardown still required manual intervention.
          </P>
          <p className="mt-3 max-w-[760px] text-[15px] leading-[23px] text-muted">
            Use the arrow buttons or thumbnails; once one has focus, the arrow keys work too.
          </p>
          <div className="mt-7 max-w-[720px]">
            <SlideViewer slides={slides} label="Original presentation slides" />
          </div>
          <div className="mt-6">
            <ButtonLink href="/storm/STORM_Demo_Team.pptx" variant="dark-outline" download>
              Download the original deck (.pptx)
            </ButtonLink>
          </div>
          <p className="mt-3 text-[15px] leading-[22px] text-muted">The source repository is private.</p>
        </Section>
      </div>
    </>
  );
}
