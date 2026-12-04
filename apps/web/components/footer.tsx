import {
  ArrowUpRightIcon,
  GithubLogoIcon,
  XLogoIcon,
} from "@phosphor-icons/react/ssr";
import Link from "next/link";
import type { ReactNode } from "react";
import { SiteWaves } from "@/components/backgrounds/site-waves";
import { Divider } from "@/components/frame";
import { Logo } from "@/components/logo";
import { navButton } from "@/components/ui/badge";
import { repoUrl, xUrl } from "@/lib/site";

type FooterLink = { label: string; href: string };

const groups: { title: string; links: FooterLink[] }[] = [
  {
    title: "Explore",
    links: [
      { label: "Themes", href: "/#themes" },
      { label: "Live preview", href: "/#preview" },
      { label: "llms.txt", href: "/llms.txt" },
    ],
  },
  {
    title: "Contribute",
    links: [
      {
        label: "Request a theme",
        href: `${repoUrl}/issues/new?template=theme_request.yml`,
      },
      {
        label: "Report a bug",
        href: `${repoUrl}/issues/new?template=bug_report.yml`,
      },
      {
        label: "Contributing guide",
        href: `${repoUrl}/blob/main/CONTRIBUTING.md`,
      },
    ],
  },
  {
    title: "Project",
    links: [
      { label: "GitHub", href: repoUrl },
      { label: "X", href: xUrl },
      { label: "MIT License", href: `${repoUrl}/blob/main/LICENSE` },
    ],
  },
];

const isExternal = (href: string) => href.startsWith("http");

// Rendered inside the page column so the rails and corner squares carry on
// down to the bottom of the page.
export function Footer() {
  return (
    <footer className="relative isolate text-sm">
      {/* The same waves as the hero, fading upward into the page. */}
      <SiteWaves fade="top" />
      <Divider />
      <div className="grid gap-10 px-6 py-16 lg:grid-cols-[1.6fr_3fr]">
        <div className="flex flex-col items-start gap-4">
          <Link
            href="/"
            className="flex items-center gap-2 text-base font-semibold tracking-tight"
          >
            <Logo className="h-[1.1rem]" />
            Skins
          </Link>
          <p className="max-w-xs leading-relaxed text-muted">
            Color themes for Claude Code, Codex CLI, T3 Code and Ghostty. Free
            and open source.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-6">
        {groups.map((group) => (
          <nav
            key={group.title}
            aria-label={group.title}
            className="flex flex-col gap-3"
          >
            <h2 className="font-medium text-foreground">{group.title}</h2>
            <ul className="flex flex-col gap-2.5">
              {group.links.map((link) => (
                <li key={link.label}>
                  <FooterAnchor href={link.href}>{link.label}</FooterAnchor>
                </li>
              ))}
            </ul>
          </nav>
        ))}
        </div>
      </div>

      <div className="flex items-center justify-between gap-4 px-6 py-6">
        <p className="text-muted">
          © Skins. Open source under the MIT License.
        </p>
        <div className="flex gap-2">
          <a
            href={repoUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="Skins on GitHub"
            title="GitHub"
            className={navButton({ square: true })}
          >
            <GithubLogoIcon size={18} />
          </a>
          <a
            href={xUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="Skins on X"
            title="X"
            className={navButton({ square: true })}
          >
            <XLogoIcon size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}

function FooterAnchor({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  const external = isExternal(href);
  const className =
    "group inline-flex items-center gap-1 text-muted transition-colors duration-200 hover:text-foreground focus-visible:text-foreground focus-visible:outline-none";
  // Site pages go through Link; files (llms.txt) and other sites stay plain links.
  if (!external && !/\.[a-z]+$/.test(href)) {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} {...(external && { target: "_blank", rel: "noreferrer" })} className={className}>
      {children}
      {external && (
        <ArrowUpRightIcon
          size={12}
          aria-hidden
          className="opacity-0 transition-[opacity,transform] duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
        />
      )}
    </a>
  );
}
