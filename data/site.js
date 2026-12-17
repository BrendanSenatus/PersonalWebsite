// Single source of truth for contact details, availability and project summaries.
// Copy rules: see design.md ("Accuracy rules").

export const site = {
  name: "Brendan Senatus",
  url: "https://brendansenatus.com",
  email: "brendanj0303@gmail.com",
  linkedin: "https://www.linkedin.com/in/brendansenatus",
  github: "https://github.com/BrendanSenatus",
  resume: "/resume.pdf",
  specialization: "Cloud security & incident response",
  availability:
    "Graduating May 2027 and looking for full-time roles in cloud security engineering and incident response.",
  description:
    "Brendan Senatus builds and validates cloud security controls through infrastructure automation, threat detection and incident-response testing. Former Cloud & AI Security Incident Response Analyst Intern at Centene. Graduating May 2027.",
};

export const projects = [
  {
    slug: "storm",
    href: "/projects/storm",
    title: "STORM: an Azure incident-response lab, built and contained with code",
    shortTitle: "STORM",
    context: "Centene internship · 2026",
    summary:
      "An incident-response practice environment on Azure. I automated its setup with Terraform and GitLab CI/CD, cutting it from about three hours to about ten minutes, and containment runs through the same pipeline behind manual approval.",
    stack: "Terraform · GitLab CI/CD · Azure",
  },
  {
    slug: "home-lab",
    href: "/projects/home-lab",
    title: "Cloud security home lab",
    shortTitle: "Cloud security home lab",
    context: "Personal project · 2025",
    summary:
      "One place to watch network and host security events. Suricata flags suspicious traffic, Filebeat collects those alerts alongside Linux sign-in logs, and Elasticsearch and Kibana make them searchable. Tested with controlled IDS alerts and failed SSH logins.",
    stack: "Suricata · Filebeat · Elastic Agent · Elasticsearch · Kibana",
  },
  {
    slug: "sentinel",
    href: "https://github.com/BrendanSenatus/Azure-SOC",
    external: true,
    title: "Security operations lab on Microsoft Sentinel",
    shortTitle: "Microsoft Sentinel lab",
    context: "Guided lab · 2025",
    summary:
      "A Windows VM in Azure sends its event logs to Microsoft Sentinel, where custom detection rules raise alerts on successful RDP sign-ins.",
    credit: "Built by following Mad Hat's three-part Microsoft Sentinel tutorial.",
    stack: "Microsoft Sentinel · Log Analytics · Azure Monitor Agent",
  },
];
