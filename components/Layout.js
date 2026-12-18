import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import { site } from "../data/site";

const nav = [
  { label: "Projects", href: "/projects" },
  { label: "Experience", href: "/experience" },
  { label: "About", href: "/about" },
];

const footerLinks = [
  { label: "Email", href: `mailto:${site.email}` },
  { label: "LinkedIn", href: site.linkedin, external: true },
  { label: "GitHub", href: site.github, external: true },
  { label: "Résumé", href: site.resume, external: true, pdf: true },
];

export default function Layout({ children }) {
  const { pathname } = useRouter();
  const isActive = (href) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#0F2620" />
        <link rel="icon" href="/favicon.ico" sizes="32x32" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta property="og:site_name" content={site.name} key="og:site_name" />
        <meta property="og:type" content="website" key="og:type" />
        <meta name="twitter:card" content="summary_large_image" key="twitter:card" />
      </Head>

      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-on-field focus:px-4 focus:py-3 focus:text-ink"
      >
        Skip to content
      </a>

      <header className="bg-field text-on-field">
        <div className="wrap flex flex-wrap items-center justify-between gap-x-6 py-1.5 lg:min-h-[72px]">
          <Link href="/" className="d-small py-2 text-[19px] leading-6 text-on-field no-underline sm:text-[22px] sm:leading-7">
            {site.name}
          </Link>
          <nav aria-label="Main">
            <ul className="flex flex-wrap items-center gap-x-5 sm:gap-x-1">
              {nav.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={isActive(href) ? "page" : undefined}
                    className={`inline-flex min-h-[44px] items-center text-[15px] font-medium sm:px-3 ${
                      isActive(href)
                        ? "text-on-field underline decoration-brass decoration-2 underline-offset-[9px]"
                        : "text-on-field-2 no-underline hover:text-on-field hover:underline hover:decoration-on-field-2 hover:underline-offset-[9px]"
                    }`}
                  >
                    {label}
                  </Link>
                </li>
              ))}
              <li className="sm:ml-2">
                <a
                  href={site.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center border-[1.5px] border-brass px-3 text-[15px] font-[650] text-brass no-underline transition-colors hover:bg-brass hover:text-ink sm:px-4"
                >
                  Résumé
                  <span className="sr-only"> (PDF, opens in a new tab)</span>
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      <main id="main">{children}</main>

      <footer className="bg-field text-on-field-2">
        <div className="wrap">
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 border-t border-on-field/20 pb-6 pt-3 text-[15px] sm:pb-7 sm:pt-4">
            <p>
              © {new Date().getFullYear()} {site.name}
            </p>
            <ul className="flex flex-wrap gap-x-6">
              {footerLinks.map(({ label, href, external, pdf }) => (
                <li key={label}>
                  <a
                    href={href}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="inline-flex min-h-[44px] items-center text-on-field-2 no-underline hover:text-on-field hover:underline"
                  >
                    {label}
                    {external && <span className="sr-only">{pdf ? " (PDF, opens in a new tab)" : " (opens in a new tab)"}</span>}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </footer>
    </>
  );
}
