import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import { site } from "../data/site";

const nav = [
  { label: "Projects", href: "/projects" },
  { label: "Experience", href: "/experience" },
  { label: "About", href: "/about" },
];

export default function Layout({ children }) {
  const { pathname } = useRouter();
  const isActive = (href) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#F5F3EE" />
        <link rel="icon" href="/favicon.ico" sizes="32x32" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta property="og:site_name" content={site.name} key="og:site_name" />
        <meta property="og:type" content="website" key="og:type" />
        <meta property="og:image" content={`${site.url}/og-image.png`} key="og:image" />
        <meta property="og:image:width" content="1200" key="og:image:width" />
        <meta property="og:image:height" content="630" key="og:image:height" />
        <meta property="og:image:alt" content="Brendan Senatus, cloud security and incident response" key="og:image:alt" />
        <meta name="twitter:card" content="summary_large_image" key="twitter:card" />
      </Head>

      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-ink focus:px-4 focus:py-3 focus:text-paper"
      >
        Skip to content
      </a>

      <header className="wrap">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 border-b border-ink py-3">
          <Link href="/" className="py-2.5 font-serif text-xl font-semibold no-underline">
            {site.name}
          </Link>
          <nav aria-label="Main">
            <ul className="flex flex-wrap gap-x-7 text-[15px]">
              {nav.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={isActive(href) ? "page" : undefined}
                    className={`inline-flex min-h-[44px] items-center underline-offset-[6px] ${
                      isActive(href)
                        ? "underline decoration-signal decoration-2"
                        : "no-underline hover:underline hover:decoration-rule hover:decoration-2"
                    }`}
                  >
                    {label}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href={site.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center underline-offset-[6px] no-underline hover:underline hover:decoration-rule hover:decoration-2"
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

      <footer className="wrap">
        <div className="mt-24 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-rule pb-10 pt-4 text-[15px] text-muted">
          <span>© {new Date().getFullYear()} {site.name}</span>
          <ul className="flex flex-wrap gap-x-6">
            <li>
              <a href={`mailto:${site.email}`} className="inline-flex min-h-[44px] items-center">
                Email
              </a>
            </li>
            <li>
              <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center">
                LinkedIn
              </a>
            </li>
            <li>
              <a href={site.github} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center">
                GitHub
              </a>
            </li>
          </ul>
        </div>
      </footer>
    </>
  );
}
