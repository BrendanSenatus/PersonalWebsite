import Seo from "../components/Seo";
import { ButtonLink, H2 } from "../components/ui";
import { site } from "../data/site";

const skills = [
  {
    group: "Cloud and security operations",
    items: ["Microsoft Azure", "Microsoft Entra ID", "Microsoft Sentinel and KQL", "Incident response", "Root cause analysis", "MITRE ATT&CK", "Log analysis", "Kubescape"],
  },
  {
    group: "Automation and infrastructure",
    items: ["Terraform", "GitLab CI/CD", "Docker", "Kubernetes (k3s)", "RBAC and least privilege", "Secrets management", "Python", "Bash", "PowerShell", "Java"],
  },
  {
    group: "Detection and monitoring",
    items: ["Suricata IDS", "Snort", "Falco", "Splunk", "Elasticsearch", "Kibana", "Filebeat", "Elastic Agent"],
  },
  {
    group: "Platforms and networking",
    items: ["Linux (Ubuntu)", "Windows", "VMware Fusion", "AWS (internship exposure)", "TCP/IP", "DNS", "VLANs and network segmentation", "Firewalls (Cisco ASAv)", "nmap"],
  },
];

const certifications = [
  { name: "CompTIA Security+", status: "Earned" },
  { name: "Microsoft Azure Fundamentals (AZ-900)", status: "Exam December 2026" },
  { name: "AWS Certified Cloud Practitioner", status: "Expected March 2027" },
  { name: "TestOut Security Pro", status: "Earned" },
  { name: "TestOut Network Pro", status: "Earned" },
  { name: "Microsoft Office Specialist (Word, PowerPoint)", status: "Earned" },
];

export default function About() {
  return (
    <>
      <Seo
        title="About"
        description="About Brendan Senatus: cybersecurity senior at Kennesaw State, graduating May 2027, former Centene cloud security intern."
        path="/about"
      />

      <section aria-labelledby="page-title" className="bg-field text-on-field">
        <div className="wrap pb-10 pt-7 lg:pb-16 lg:pt-14">
          <h1 id="page-title" className="d text-[42px] leading-[46px] tracking-[-0.02em] lg:text-[64px] lg:leading-[66px]">
            About
          </h1>
        </div>
      </section>

      <div className="wrap pb-24 pt-10 lg:pb-32 lg:pt-14">
        <div className="max-w-[720px] space-y-5 text-[17px] leading-[27px] text-ink-2 lg:text-[18px] lg:leading-[29px]">
          <p>
            I&apos;m a senior at Kennesaw State University, majoring in cybersecurity with a minor in computer science,
            and I graduate in May 2027. I spent summer 2026 as a Cloud &amp; AI Security Incident Response Analyst Intern
            on Centene&apos;s STORM team, where I independently built an automated Azure incident-response test
            environment. From June to October 2026, I also assessed AI agents&apos; actions for security risk and reviewed
            AI-written code for correctness in the Handshake AI Fellowship.
          </p>
          <p>
            Outside of class, I build security labs: right now that&apos;s BLAST RADIUS, a Kubernetes cluster I&apos;m
            hardening one layer at a time. From 2024 to 2025 I was Event Coordinator for the Kennesaw Society of Black
            Computing Professionals, where I helped set up a partnership with Fiserv that brought mentorship, technical
            workshops, and résumé reviews to students in our chapter.
          </p>
          <p>
            I attended the two-day Symphona Leadership Program, and I competed in CyberPatriot in high school, where my
            team reached the Platinum tier. Outside of tech, I&apos;m into basketball, music, and travel.
          </p>
        </div>

        <section aria-labelledby="education" className="pt-16 lg:pt-24">
          <H2 id="education">Education</H2>
          <div className="mt-6 border-t-2 border-ink">
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-rule py-5">
              <div className="min-w-0 flex-[1_1_480px]">
                <p className="font-bold">Kennesaw State University</p>
                <p className="text-ink-2">B.S. Cybersecurity, minor in Computer Science · Honors Program</p>
                <p className="mt-1 text-[15px] leading-[22px] text-muted">President&apos;s List, Fall 2023 and Fall 2025</p>
                <p className="mt-1 text-[15px] leading-[22px] text-muted">
                  Coursework: Computer Networks, Network Security, Perimeter Defense, Incident Response &amp; Disaster
                  Recovery, Operating Systems, Infrastructure Defense, Client Systems Security
                </p>
              </div>
              <p className="text-[15px] font-semibold text-brass-text">Expected May 2027</p>
            </div>
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-rule py-5">
              <div className="min-w-0 flex-[1_1_480px]">
                <p className="font-bold">Grayson Technical School</p>
                <p className="text-ink-2">Cybersecurity Certificate</p>
                <p className="mt-1 text-[15px] leading-[22px] text-muted">CyberPatriot: Platinum tier (top 30% nationally)</p>
              </div>
              <p className="text-[15px] font-semibold text-brass-text">August 2022 – May 2023</p>
            </div>
          </div>
        </section>

        <section aria-labelledby="skills" className="pt-16 lg:pt-24">
          <H2 id="skills">Skills</H2>
          <div className="mt-6 grid gap-x-12 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {skills.map((s) => (
              <div key={s.group} className="border-t-2 border-ink pt-4">
                <h3 className="eb mb-3">{s.group}</h3>
                <ul className="space-y-1.5 text-[16px] leading-6">
                  {s.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="certifications" className="pt-16 lg:pt-24">
          <H2 id="certifications">Certifications</H2>
          <ul className="mt-6 max-w-[720px] border-t-2 border-ink">
            {certifications.map((c) => (
              <li key={c.name} className="flex flex-wrap items-baseline justify-between gap-x-6 border-b border-rule py-3">
                <span>{c.name}</span>
                <span className={`text-[15px] ${c.status === "Earned" ? "font-semibold text-ink" : "text-muted"}`}>
                  {c.status}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <div className="mt-12">
          <ButtonLink href={site.resume} variant="dark" download>
            Download résumé
          </ButtonLink>
        </div>
      </div>
    </>
  );
}
