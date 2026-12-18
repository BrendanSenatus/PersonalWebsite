import { Icon, SvgIcon } from "./icons";
import { Arrow, Mono } from "../ui";

// What connects to what, drawn from main.tf, variables.tf, .gitlab-ci.yml and the provider settings.
// Desktop: a 1152 × 804 map that scales with its column. Phones: the same content as a list.
const INK = "#0F2620";
const INK2 = "#3D5249";
const MUTED = "#55675E";
const RULE = "#C9D3CE";
const EYEBROW = "#7A5A17";

const LABEL =
  "Architecture. Outside the lab: me, my laptop running nmap, and the Entra admin center. GitLab holds the repository, " +
  "the pipeline and the Terraform state; its jobs run as a pre-existing service principal. The apply job creates and " +
  "changes one Azure resource group: a virtual network with a subnet, a network security group associated to the " +
  "subnet, a network interface with a public IP, and an Ubuntu VM on it; plus a storage account, a Key Vault and a SQL " +
  "server and database, none connected to the VM. In Entra ID: a test user and an app registration created by " +
  "Terraform, and the pipeline service principal, which receives the Key Vault role. nmap scans the public IP from my " +
  "laptop; I check the test user in the Entra admin center.";

// A line is a string, or a list of [text, isMono] segments
function Line({ x, y, line, anchor = "start", fill = INK2 }) {
  const segs = typeof line === "string" ? [[line, false]] : line;
  return (
    <text x={x} y={y} fontSize="14" fill={fill} textAnchor={anchor} className="font-sans">
      {segs.map(([t, mono], i) =>
        mono ? (
          <tspan key={i} className="font-mono" fontSize="12.5">
            {t}
          </tspan>
        ) : (
          <tspan key={i}>{t}</tspan>
        )
      )}
    </text>
  );
}

function Title({ x, y, children, anchor = "start" }) {
  return (
    <text x={x} y={y} fontSize="15" fontWeight="700" fill={INK} textAnchor={anchor} className="font-sans">
      {children}
    </text>
  );
}

function Item({ x, y, icon, title, lines = [] }) {
  return (
    <g>
      <SvgIcon name={icon} x={x} y={y + 2} />
      <Title x={x + 25} y={y + 15}>
        {title}
      </Title>
      {lines.map((line, i) => (
        <Line key={i} x={x + 25} y={y + 37 + i * 20} line={line} />
      ))}
    </g>
  );
}

function Region({ x, y, title, caption }) {
  return (
    <g>
      <text x={x} y={y + 20} fontSize="21" className="d" fill={INK}>
        {title}
      </text>
      <text x={x} y={y + 43} fontSize="14" fill={MUTED} className="font-sans">
        {caption}
      </text>
    </g>
  );
}

const link = { fill: "none", stroke: INK, strokeWidth: 1.75, strokeLinecap: "round", strokeLinejoin: "round" };

function Desktop() {
  return (
    <svg role="img" aria-label={LABEL} viewBox="0 0 1152 804" className="h-auto w-full">
      <defs>
        <marker id="arch-head" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="8" markerHeight="8" markerUnits="userSpaceOnUse" orient="auto">
          <path d="M0 0 L8 4 L0 8 Z" fill={INK} />
        </marker>
      </defs>

      {/* Outside the lab */}
      <text x="0" y="15" fontSize="15" fontWeight="600" fill={EYEBROW} className="font-sans">
        Outside the lab
      </text>
      <SvgIcon name="person" x={0} y={30} color={INK} />
      <Title x={24} y={43}>Me</Title>
      <Line x={24} y={63} line="I push changes and start the manual jobs." />
      <SvgIcon name="laptop" x={814} y={30} color={INK} />
      <Title x={806} y={43} anchor="end">My laptop</Title>
      <Line x={806} y={63} line="nmap scans the lab’s public IP from outside." anchor="end" />
      <SvgIcon name="portal" x={868} y={30} color={INK} />
      <Title x={900} y={43}>Entra admin center</Title>
      <Line x={900} y={63} line="Where I check the test" />
      <Line x={900} y={83} line="account’s status." />
      <path d="M0 104.5 H1152" stroke={RULE} strokeWidth="1" />

      {/* Regions */}
      <path d="M318.5 124 V800 M852.5 124 V800" stroke={RULE} strokeWidth="1" />
      <path d="M348 125 H341 V799 H348" fill="none" stroke={INK2} strokeWidth="2" />
      <Region x={24} y={124} title="GitLab" caption="Pipeline, repository and Terraform state" />
      <Region x={364} y={124} title="Azure · one resource group" caption="eastus2 by default; the SQL server is in westus" />
      <Region x={900} y={124} title="Microsoft Entra ID" caption="Identities" />

      {/* GitLab */}
      <Item x={24} y={196} icon="pipeline" title="Pipeline" lines={["validate, plan: run on push", "apply, destroy: manual; I start them"]} />
      <Item
        x={24}
        y={290}
        icon="repo"
        title="Repository"
        lines={[
          [["main.tf", true], [", ", false], ["variables.tf", true], [" and", false]],
          [[".gitlab-ci.yml", true]],
        ]}
      />
      <Item x={24} y={372} icon="storage" title="Terraform state" lines={["Kept in GitLab’s HTTP backend"]} />
      <Item x={24} y={436} icon="sp" title="Pipeline identity" lines={["Jobs run as a pre-existing service", "principal in Entra ID"]} />

      {/* Azure */}
      <Item x={364} y={196} icon="vnet" title="Virtual network" lines={[[["10.0.0.0/16", true]]]} />
      <Item x={388} y={252} icon="subnet" title="Subnet" lines={[[["10.0.0.0/24", true]]]} />
      <Item
        x={412}
        y={308}
        icon="nsg"
        title="Network security group"
        lines={[
          "Associated to the subnet. One inbound rule,",
          [["allow-all-inbound-traffic", true], [", with access set by", false]],
          [["var.storm_nsg_access", true]],
        ]}
      />
      <Item x={412} y={404} icon="ip" title="Network interface and public IP" lines={["Standard SKU, static"]} />
      <Item x={436} y={460} icon="vm" title="Ubuntu 22.04 VM" lines={["On that network interface"]} />
      <path d="M364 528.5 H804" stroke={RULE} strokeWidth="1" />
      <Item x={364} y={548} icon="storage" title="Storage account" lines={["Standard LRS"]} />
      <Item
        x={364}
        y={608}
        icon="key"
        title="Key Vault"
        lines={["RBAC authorization. Its role assignment, Key Vault Secrets", "Officer, goes to whoever runs Terraform."]}
      />
      <Item x={364} y={692} icon="sql" title="SQL server and Basic database" lines={["In westus"]} />
      <Line x={364} y={775} line="Nothing in main.tf connects the VM to storage, Key Vault or SQL." fill={MUTED} />

      {/* Entra ID */}
      <Item
        x={900}
        y={196}
        icon="user"
        title="Test user"
        lines={["Created by Terraform. Its", [["account_enabled", true], [" setting", false]], "comes from a variable."]}
      />
      <Item x={900} y={304} icon="app" title="App registration" lines={["And its service principal, both", "created by Terraform"]} />
      <Item
        x={900}
        y={608}
        icon="sp"
        title="Pipeline service principal"
        lines={["Pre-existing, not in main.tf.", "GitLab jobs run as it, so the", "Key Vault role lands here."]}
      />

      {/* Links */}
      <path d="M8 52 V206 H20" {...link} markerEnd="url(#arch-head)" />
      <text x="284" y="198" fontSize="13" fontWeight="700" fill={INK} className="font-sans">
        apply
      </text>
      <path d="M266 206 H337" {...link} markerEnd="url(#arch-head)" />
      <path d="M822 52 V414 H704" {...link} markerEnd="url(#arch-head)" />
      <path d="M876 52 V206 H895" {...link} markerEnd="url(#arch-head)" />
      <path d="M462 618 H895" {...link} markerEnd="url(#arch-head)" />
    </svg>
  );
}

function PhoneRegion({ title, caption, items }) {
  return (
    <section className="mt-6">
      <h3 className="d text-[20px] leading-[25px]">{title}</h3>
      <p className="cap mt-0.5">{caption}</p>
      <ul className="mt-2">
        {items.map(({ icon, title: t, detail, link: l, indent = 0 }) => (
          <li key={t} className="flex gap-[9px] border-t border-[#E3E8E5] py-2.5" style={{ paddingLeft: indent * 18 }}>
            <Icon name={icon} />
            <div className="min-w-0">
              <p className="text-[15px] font-bold leading-5">{t}</p>
              <p className="mt-0.5 text-[14px] leading-5 text-ink-2">{detail}</p>
              {l && (
                <p className="mt-1 flex items-center text-[14px] font-semibold leading-5 text-green">
                  <Arrow direction="right" className="mr-1.5 h-3 w-3" />
                  {l}
                </p>
              )}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Phone() {
  return (
    <div>
      <PhoneRegion
        title="Outside the lab"
        caption="Where I act and check from"
        items={[
          { icon: "person", title: "Me", detail: "I push changes and start the manual jobs.", link: "GitLab pipeline" },
          { icon: "laptop", title: "My laptop", detail: "nmap scans from outside.", link: "the public IP" },
          { icon: "portal", title: "Entra admin center", detail: "Where I check the account.", link: "the test user" },
        ]}
      />
      <PhoneRegion
        title="GitLab"
        caption="Pipeline, repository and Terraform state"
        items={[
          {
            icon: "pipeline",
            title: "Pipeline",
            detail: "validate, plan: run on push. apply, destroy: manual; I start them.",
            link: "apply creates and changes the Azure resource group",
          },
          {
            icon: "repo",
            title: "Repository",
            detail: (
              <>
                <Mono nowrap>main.tf</Mono>, <Mono nowrap>variables.tf</Mono> and <Mono nowrap>.gitlab-ci.yml</Mono>
              </>
            ),
          },
          { icon: "storage", title: "Terraform state", detail: "Kept in GitLab’s HTTP backend" },
          { icon: "sp", title: "Pipeline identity", detail: "Jobs run as a pre-existing service principal in Entra ID" },
        ]}
      />
      <PhoneRegion
        title="Azure · one resource group"
        caption="eastus2 by default; the SQL server is in westus"
        items={[
          { icon: "vnet", title: "Virtual network", detail: <Mono nowrap>10.0.0.0/16</Mono> },
          { icon: "subnet", title: "Subnet", detail: <Mono nowrap>10.0.0.0/24</Mono>, indent: 1 },
          {
            icon: "nsg",
            title: "Network security group",
            detail: (
              <>
                Associated to the subnet. One inbound rule, <Mono>allow-all-inbound-traffic</Mono>, with access set by{" "}
                <Mono>var.storm_nsg_access</Mono>
              </>
            ),
            indent: 2,
          },
          { icon: "ip", title: "Network interface and public IP", detail: "Standard SKU, static", indent: 2 },
          { icon: "vm", title: "Ubuntu 22.04 VM", detail: "On that network interface", indent: 3 },
          { icon: "storage", title: "Storage account", detail: "Standard LRS" },
          {
            icon: "key",
            title: "Key Vault",
            detail: "RBAC authorization. Its role assignment, Key Vault Secrets Officer, goes to whoever runs Terraform.",
            link: "the pipeline service principal, when the pipeline runs",
          },
          { icon: "sql", title: "SQL server and Basic database", detail: "In westus" },
        ]}
      />
      <p className="cap mt-2.5">Nothing in main.tf connects the VM to storage, Key Vault or SQL.</p>
      <PhoneRegion
        title="Microsoft Entra ID"
        caption="Identities"
        items={[
          {
            icon: "user",
            title: "Test user",
            detail: (
              <>
                Created by Terraform. Its <Mono nowrap>account_enabled</Mono> setting comes from{" "}
                <Mono>var.storm_user_account_enabled</Mono>
              </>
            ),
          },
          { icon: "app", title: "App registration", detail: "And its service principal, both created by Terraform" },
          { icon: "sp", title: "Pipeline service principal", detail: "Pre-existing, not in main.tf. GitLab jobs run as it." },
        ]}
      />
    </div>
  );
}

const SOURCE_NOTE =
  "Drawn from main.tf, variables.tf, .gitlab-ci.yml and the provider settings. Icons are simple stand-ins, not Azure’s official set.";

export default function ArchitectureMap() {
  return (
    <>
      <figure className="mt-12 hidden lg:block">
        <figcaption className="sr-only">Architecture diagram</figcaption>
        <Desktop />
        <p className="cap mt-5 max-w-[760px]">{SOURCE_NOTE}</p>
      </figure>
      <details className="group mt-8 lg:hidden">
        <summary className="flex min-h-[64px] items-center justify-between gap-4 border-b border-t-2 border-b-rule border-t-ink py-2.5">
          <span>
            <span className="d block text-[20px] leading-7">Architecture diagram</span>
            <span className="block text-[14px] leading-5 text-ink-2">
              What connects to what: Azure, Entra ID, GitLab, and where I check from
            </span>
          </span>
          <span className="inline-flex flex-none items-center gap-1.5 text-[15px] font-[650]">
            <span className="group-open:hidden">Show</span>
            <span className="hidden group-open:inline">Hide</span>
            <svg aria-hidden="true" viewBox="0 0 16 16" className="h-[18px] w-[18px] fill-none stroke-ink stroke-[1.75] [stroke-linecap:round] [stroke-linejoin:round] group-open:rotate-180">
              <path d="M4 6l4 4 4-4" />
            </svg>
          </span>
        </summary>
        <div className="pt-1">
          <Phone />
          <p className="cap mt-5">{SOURCE_NOTE}</p>
        </div>
      </details>
    </>
  );
}
