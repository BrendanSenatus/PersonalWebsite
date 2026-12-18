import Image from "next/image";
import Seo from "../../components/Seo";
import SlideViewer from "../../components/SlideViewer";
import StormLifecycle from "../../components/StormLifecycle";
import { ArrowLink, ButtonLink, Label } from "../../components/ui";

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

const slides = [
  {
    src: "/storm/slide-1.png",
    alt: "Title slide: STORM, Automated Incident Response Test Environment. Deploy, Compromise, Contain, Destroy.",
    caption: "Title slide.",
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
  },
  {
    src: "/storm/slide-8.png",
    alt: "Value: fast and repeatable, consistent with fewer mistakes, no orphaned resources, safe sandbox.",
    caption: "The value I pitched.",
    lookingBack:
      "Teardown didn't always run clean, and disabling an account doesn't end its active sessions. Both are under What I'd do next.",
  },
];

function H2({ id, children }) {
  return (
    <h2 id={id} className="font-serif text-[clamp(28px,3.4vw,36px)] font-medium leading-tight">
      {children}
    </h2>
  );
}

function Code({ children }) {
  return (
    <pre className="overflow-x-auto bg-ink px-6 py-5 font-mono text-[14px] leading-[1.7] text-paper">
      <code>{children}</code>
    </pre>
  );
}

function C({ children }) {
  return <code className="font-mono text-[0.9em] [overflow-wrap:anywhere]">{children}</code>;
}

export default function Storm() {
  return (
    <>
      <Seo
        title="STORM"
        description="STORM: an Azure incident-response lab built with Terraform and GitLab CI/CD during Brendan Senatus's Centene internship. Setup cut from about three hours to about ten minutes; containment applied through the pipeline with manual approval."
        path="/projects/storm"
      />
      <div className="wrap">
        <article>
          <header className="pt-14">
            <ArrowLink href="/projects" back>All projects</ArrowLink>
            <Label className="mt-6">Centene internship · Summer 2026</Label>
            <h1 className="mt-3 max-w-[900px] font-serif text-[clamp(38px,5vw,56px)] font-medium leading-[1.08]">
              STORM: an Azure incident-response lab, built and contained with code
            </h1>
            <dl className="mt-8 flex flex-wrap gap-x-12 gap-y-4 text-[15px]">
              <div className="flex-[1_1_180px]">
                <dt className="font-mono text-[13px] text-muted">Role</dt>
                <dd className="mt-1">Designed and built it</dd>
              </div>
              <div className="flex-[1_1_180px]">
                <dt className="font-mono text-[13px] text-muted">Stack</dt>
                <dd className="mt-1">Terraform · GitLab CI/CD · Azure</dd>
              </div>
              <div className="flex-[1_1_180px]">
                <dt className="font-mono text-[13px] text-muted">Measured result</dt>
                <dd className="mt-1">Setup time cut from ~3 hours to ~10 minutes</dd>
              </div>
              <div className="flex-[1_1_180px]">
                <dt className="font-mono text-[13px] text-muted">Verified with</dt>
                <dd className="mt-1">External nmap scans and the Microsoft Entra portal</dd>
              </div>
            </dl>
          </header>

          <section aria-labelledby="short" className="mt-12 border-t border-rule pt-8">
            <Label as="h2" className="mb-2">
              <span id="short">The short version</span>
            </Label>
            <p className="max-w-[780px] font-serif text-[22px] leading-[1.55]">
              Security teams rehearse incident response in test environments. Building one by hand took about three
              hours and came out a little different depending on who built it. I automated the setup with Terraform
              and GitLab CI/CD, cutting it to about ten minutes. Containment runs through the same pipeline: I change
              two settings in code, approve the run, and it blocks new inbound connections and disables the user
              account treated as compromised.
            </p>
          </section>

          <div className="mt-12">
            <StormLifecycle />
          </div>

          <section aria-labelledby="builds" className="mt-20">
            <H2 id="builds">What it builds</H2>
            <p className="mt-3 max-w-[720px] text-ink-2">
              Everything is defined in Terraform and deployed through a GitLab pipeline that keeps its state in
              GitLab:
            </p>
            <ul className="mt-5 max-w-[720px] border-t border-rule">
              {resources.map((r) => (
                <li key={r} className="border-b border-rule py-2.5 text-[16px]">
                  {r}
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="containment" className="mt-20">
            <H2 id="containment">How containment works</H2>
            <p className="mt-3 max-w-[720px] text-ink-2">
              Containment is something I start, not something STORM detects on its own. Each action is one variable:
            </p>
            <ol className="mt-5 max-w-[760px] list-decimal space-y-2 pl-6 marker:font-mono marker:text-muted">
              <li>
                Change the variable: <C>storm_nsg_access</C> from <C>&quot;Allow&quot;</C> to <C>&quot;Deny&quot;</C>{" "}
                for the network, or <C>storm_user_account_enabled</C> from <C>true</C> to <C>false</C> for the
                account.
              </li>
              <li>Commit and push. Validate and plan run automatically.</li>
              <li>Trigger the manual apply job in GitLab.</li>
              <li>
                Check the result from outside: an external nmap scan for the network, and the account&apos;s status in
                the Microsoft Entra admin center.
              </li>
            </ol>
            <div className="mt-6 max-w-[760px]">
              <Code>{`# main.tf (excerpt)
security_rule {
  name      = "allow-all-inbound-traffic"
  access    = var.storm_nsg_access          # "Allow" → "Deny" to contain
  direction = "Inbound"
  # ...all ports, protocols and sources
}

resource "azuread_user" "storm_user" {
  account_enabled = var.storm_user_account_enabled   # true → false to contain
  # ...
}`}</Code>
            </div>
            <p className="mt-4 max-w-[720px] text-ink-2">
              Because the change is code, it&apos;s reviewable, and the commit history records what changed and when.
            </p>
          </section>

          <section aria-labelledby="evidence" className="mt-20">
            <H2 id="evidence">Evidence</H2>
            <div className="mt-6 flex flex-wrap gap-x-10 gap-y-8">
              <figure className="min-w-0 flex-[1_1_420px]">
                <div className="border border-ink bg-white">
                  <Image
                    src="/storm/slide-6.png"
                    alt="nmap before containment finds SSH open on port 22; after containment, nmap reports the host seems down."
                    width={720}
                    height={405}
                    className="h-auto w-full"
                  />
                </div>
                <figcaption className="mt-3 text-[15px] text-ink-2">
                  <b className="font-semibold text-ink">Network.</b> The same nmap scan from outside the network.
                  Before containment, port 22 (SSH) is open. After, nmap reports the host as down.
                </figcaption>
              </figure>
              <figure className="min-w-0 flex-[1_1_420px]">
                <div className="border border-ink bg-white">
                  <Image
                    src="/storm/slide-7.png"
                    alt="The Entra user's account status shows Enabled before containment and Disabled after."
                    width={720}
                    height={405}
                    className="h-auto w-full"
                  />
                </div>
                <figcaption className="mt-3 text-[15px] text-ink-2">
                  <b className="font-semibold text-ink">Identity.</b> The user account&apos;s status in Microsoft
                  Entra: Enabled before containment, Disabled after.
                </figcaption>
              </figure>
            </div>
            <div className="mt-8 max-w-[760px] border-t border-rule pt-5">
              <Label as="h3" className="mb-2">
                What this doesn&apos;t show
              </Label>
              <p className="text-ink-2">
                nmap&apos;s &ldquo;host seems down&rdquo; is also what you&apos;d see if the VM itself had stopped, and
                nmap itself notes the host may be up but blocking its probes. I didn&apos;t separately confirm the VM
                kept running after containment. Disabling the account stops new sign-ins, but it doesn&apos;t end
                sessions that are already open, and I didn&apos;t build session revocation.
              </p>
            </div>
          </section>

          <section aria-labelledby="wrong" className="mt-20">
            <H2 id="wrong">What went wrong: the vulnerable environment that wasn&apos;t</H2>
            <p className="mt-3 max-w-[720px] text-ink-2">
              STORM has to stand up an exposed target before there&apos;s anything to contain. My first deployment
              didn&apos;t.
            </p>
            <ol className="mt-6 max-w-[760px] space-y-6">
              <li>
                <Label>Stage 1 · The defect</Label>
                <p className="mt-1">
                  The network security group had a rule allowing all inbound traffic, but an external nmap scan
                  showed all 1,000 scanned ports filtered. Reading back through the Terraform, I found the group had
                  been created without being associated with the subnet or the network interface, so its rules
                  applied to nothing. Standard SKU public IPs are secure by default: with no network security group
                  attached to the subnet or network interface, Azure blocks all inbound traffic to them.
                </p>
              </li>
              <li>
                <Label>Stage 2 · The corrected baseline</Label>
                <p className="mt-1">
                  I added an <C>azurerm_subnet_network_security_group_association</C> resource, committed it, and
                  deployed through the pipeline. The next external scan showed <C>22/tcp open ssh</C>: the exposure the
                  exercise needs.
                </p>
              </li>
              <li>
                <Label>Stage 3 · Containment validated</Label>
                <p className="mt-1">
                  After switching the rule to Deny, the same external scan lost the host.
                </p>
              </li>
            </ol>
            <p className="mt-8 max-w-[760px] font-serif text-[21px] leading-[1.5]">
              The lesson: creating a security control isn&apos;t the same as enforcing it. A control can exist and look
              right in the code and the portal while applying to nothing. I verify from the outside.
            </p>
          </section>

          <section aria-labelledby="iam" className="mt-20">
            <H2 id="iam">An identity lesson: getting the pipeline&apos;s permissions right</H2>
            <p className="mt-3 max-w-[720px] text-ink-2">
              The pipeline runs as a service principal. Getting its access right took three rounds, and it still ended up
              with more than it strictly needs.
            </p>
            <ul className="mt-5 max-w-[760px] space-y-4">
              <li>
                <b className="font-semibold">Terraform hit a 403 on the Entra ID user.</b> The service principal had
                Contributor, an Azure resource role, but managing directory objects takes Microsoft Graph permissions. I granted{" "}
                <C>User.ReadWrite.All</C> and <C>Directory.Read.All</C> with admin consent, and later{" "}
                <C>Application.ReadWrite.All</C> for the app registration.
              </li>
              <li>
                <b className="font-semibold">Moving Key Vault to RBAC failed on</b>{" "}
                <C>roleAssignments/write</C>. Contributor deliberately can&apos;t create role assignments; if it could, it
                could grant itself more access. I gave the service principal User Access Administrator with Azure&apos;s
                built-in condition that blocks assigning privileged administrator roles (Owner, User Access
                Administrator, RBAC Administrator). I scoped it to the subscription because teardown destroys the
                resource group, and an assignment scoped to that group went with it. That was a lab trade-off: the
                pipeline can still assign any non-privileged role anywhere in the subscription.
              </li>
              <li>
                <b className="font-semibold">Then the role landed on my own account.</b>{" "}
                <C>azurerm_client_config.current</C> resolves to whoever runs Terraform, and I&apos;d applied locally.
                From then on, every apply went through the pipeline.
              </li>
            </ul>
          </section>

          <section aria-labelledby="reliability" className="mt-20">
            <H2 id="reliability">Reliability lessons</H2>
            <p className="mt-3 max-w-[720px] text-ink-2">
              Infrastructure as code made the environment consistent by design. Running it repeatedly showed where it
              wasn&apos;t yet:
            </p>
            <ul className="mt-5 max-w-[760px] list-disc space-y-2 pl-6 marker:text-muted">
              <li>
                Cancelled pipeline runs left stale state locks, which I cleared with <C>terraform force-unlock</C> after
                confirming nothing was running.
              </li>
              <li>VM capacity failures left half-built resources that then blocked the next destroy.</li>
              <li>
                Deleting resources by hand caused state drift; Terraform refused to recreate them until the state was
                reconciled.
              </li>
              <li>Destroys failed on resource ordering (a network interface still attached) and on non-empty resource groups.</li>
              <li>Key Vault soft delete reserved the vault&apos;s name after teardown, so the next deploy failed. It now purges on destroy.</li>
              <li>Platform limits: SQL provisioning restricted in some regions, globally unique SQL server names, VM sizes unavailable in eastus2.</li>
            </ul>
            <p className="mt-4 max-w-[760px] text-ink-2">
              Deleting the resource group in the portal became my reliable reset, which tells me the teardown path still
              needed work.
            </p>
          </section>

          <section aria-labelledby="next" className="mt-20">
            <H2 id="next">What I&apos;d do next</H2>
            <ul className="mt-5 max-w-[760px] list-disc space-y-2 pl-6 marker:text-muted">
              <li>
                Revoke active sessions through the Microsoft Graph API as part of identity containment, since disabling
                an account doesn&apos;t end sessions that are already open.
              </li>
              <li>Confirm the VM&apos;s state after containment instead of inferring it from an nmap result.</li>
              <li>Test whether switching the rule to Deny cuts connections that are already established, not just new ones.</li>
              <li>
                Narrow the pipeline&apos;s role-assignment rights: limit the condition to the one role it assigns (Key
                Vault Secrets Officer), and scope it to a resource group that outlives teardown or a subscription
                dedicated to the lab.
              </li>
              <li>Make teardown reliable enough that the portal is never the reset button.</li>
            </ul>
          </section>

          <section aria-labelledby="slides" className="mt-20">
            <H2 id="slides">The original presentation</H2>
            <p className="mt-3 max-w-[720px] text-ink-2">
              Slides from my internship demo, summer 2026, when I presented STORM to SOC analysts. Use the arrow buttons or
              thumbnails; once one has focus, the arrow keys work too.
            </p>
            <div className="mt-6 max-w-[900px]">
              <SlideViewer slides={slides} label="STORM presentation slides" />
            </div>
            <div className="mt-6">
              <ButtonLink href="/storm/STORM_Demo_Team.pptx" variant="secondary" download>
                Download the deck (.pptx)
              </ButtonLink>
            </div>
            <p className="mt-3 text-[15px] text-muted">The source repository is private.</p>
          </section>
        </article>
      </div>
    </>
  );
}
