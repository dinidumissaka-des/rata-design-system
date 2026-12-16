import { useEffect, useState } from "react";
import {
  Badge,
  Breadcrumbs,
  Button,
  Card,
  Divider,
  Heading,
  Link,
  Notice,
  Table,
  Text,
} from "@rata/react";

import { CONTENT, LANGS, type Content, type Lang } from "./content.js";

/* ──────────────────────────────────────────────────────────────────────
 * Routing
 *
 * Three pages and no nested layouts, so a router would be more code than
 * the thing it routes — the same reasoning the playground records.
 * ────────────────────────────────────────────────────────────────────── */

type Page = "home" | "services" | "guide";

const PATHS: Record<Page, string> = {
  home: "/",
  services: "/services",
  guide: "/services/birth-certificate",
};

function pageFromPath(pathname: string): Page {
  if (pathname.startsWith("/services/")) return "guide";
  if (pathname === "/services") return "services";
  return "home";
}

/**
 * Language lives in the URL, not only in memory.
 *
 * A Sinhala speaker sending someone a link expects it to open in Sinhala. If
 * language is component state, every shared link opens in English and the
 * recipient has to find the switcher again — which on a government site is
 * the difference between a usable page and one that is nominally trilingual.
 * It also means a search engine, a screen reader and a bookmark all agree.
 */
function langFromSearch(search: string): Lang {
  const value = new URLSearchParams(search).get("lang");
  return LANGS.some((l) => l.code === value) ? (value as Lang) : "en";
}

function urlFor(page: Page, lang: Lang): string {
  return lang === "en" ? PATHS[page] : `${PATHS[page]}?lang=${lang}`;
}

/* ──────────────────────────────────────────────────────────────────────
 * Chrome
 * ────────────────────────────────────────────────────────────────────── */

function LanguageSwitcher({
  lang,
  onChange,
  label,
}: {
  lang: Lang;
  onChange: (next: Lang) => void;
  label: string;
}) {
  return (
    // There is no language-switcher component in the system yet, so this is
    // hand-built here. It is the single most recognisable affordance on a Sri
    // Lankan government site, and every department building on Ratā would
    // otherwise write its own — which is the argument for promoting it into
    // the component set.
    <nav className="gd-lang" aria-label={label}>
      <ul className="gd-lang__list">
        {LANGS.map((entry) => (
          <li key={entry.code}>
            <button
              type="button"
              className="gd-lang__button"
              // aria-current, not aria-pressed: these are three states of one
              // choice, not three independent toggles.
              aria-current={entry.code === lang ? "true" : undefined}
              // The label is in its own language, so it must be announced in
              // that language rather than in the page's.
              lang={entry.htmlLang}
              onClick={() => onChange(entry.code)}
            >
              {entry.label}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function Masthead({ c, lang, onLang }: { c: Content; lang: Lang; onLang: (l: Lang) => void }) {
  return (
    <header className="gd-masthead">
      <div className="gd-width gd-masthead__row">
        <a className="gd-masthead__name" href={PATHS.home}>
          <span className="gd-masthead__title">{c.dept}</span>
          <span className="gd-masthead__tagline">{c.tagline}</span>
        </a>
        <LanguageSwitcher lang={lang} onChange={onLang} label={c.languageLabel} />
      </div>
    </header>
  );
}

function NavBar({ c, page, go }: { c: Content; page: Page; go: (p: Page) => void }) {
  const items: Array<{ key: Page; label: string }> = [
    { key: "home", label: c.nav.home },
    { key: "services", label: c.nav.services },
  ];
  return (
    <nav className="gd-nav" aria-label={c.nav.home}>
      <div className="gd-width">
        <ul className="gd-nav__list">
          {items.map((item) => (
            <li key={item.key}>
              <a
                className="gd-nav__link"
                href={PATHS[item.key]}
                aria-current={page === item.key ? "page" : undefined}
                onClick={(event) => {
                  if (event.metaKey || event.ctrlKey || event.shiftKey) return;
                  event.preventDefault();
                  go(item.key);
                }}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}

function Footer({ c }: { c: Content }) {
  return (
    <footer className="gd-footer">
      <div className="gd-width">
        <ul className="gd-footer__links">
          {[c.footer.about, c.footer.accessibility, c.footer.privacy, c.footer.contact].map(
            (label) => (
              <li key={label}>
                <Link href="#" variant="standalone">
                  {label}
                </Link>
              </li>
            ),
          )}
        </ul>
        <Text role="supporting" tone="secondary">
          {c.footer.note}
        </Text>
      </div>
    </footer>
  );
}

/* ──────────────────────────────────────────────────────────────────────
 * Pages
 * ────────────────────────────────────────────────────────────────────── */

function ServiceGrid({ c, go }: { c: Content; go: (p: Page) => void }) {
  return (
    <ul className="gd-grid gd-grid--four" style={{ listStyle: "none", margin: 0, padding: 0 }}>
      {c.services.map((service, i) => (
        <Card key={service.title} as="li" variant="outlined">
          <div className="gd-service">
            <Heading level={3} role="heading-3">
              {i === 0 ? (
                <Link
                  href={PATHS.guide}
                  variant="standalone"
                  onClick={(event) => {
                    if (event.metaKey || event.ctrlKey || event.shiftKey) return;
                    event.preventDefault();
                    go("guide");
                  }}
                >
                  {service.title}
                </Link>
              ) : (
                service.title
              )}
            </Heading>
            <Text role="supporting" tone="secondary">
              {service.description}
            </Text>
            <div className="gd-service__meta">
              <Badge variant="neutral">{service.time}</Badge>
              <Badge variant="accent">{service.fee}</Badge>
            </div>
          </div>
        </Card>
      ))}
    </ul>
  );
}

function HomePage({ c, go }: { c: Content; go: (p: Page) => void }) {
  return (
    <div className="gd-stack gd-stack--loose">
      <section className="gd-hero gd-stack">
        <Heading level={1} role="display-3">
          {c.home.heading}
        </Heading>
        <Text role="large" tone="secondary">
          {c.home.intro}
        </Text>
        <div className="gd-hero__actions">
          <Button variant="primary" size="lg" onClick={() => go("guide")}>
            {c.home.primaryAction}
          </Button>
          <Button variant="secondary" size="lg">
            {c.home.secondaryAction}
          </Button>
        </div>
      </section>

      <Divider />

      <section className="gd-stack" aria-labelledby="gd-services-heading">
        <div className="gd-stack" style={{ gap: "var(--rata-space-1)" }}>
          <Heading level={2} role="heading-1" id="gd-services-heading">
            {c.home.servicesHeading}
          </Heading>
          <Text tone="secondary">{c.home.servicesIntro}</Text>
        </div>
        <ServiceGrid c={c} go={go} />
      </section>

      <Divider />

      <div className="gd-split">
        <section className="gd-stack" aria-labelledby="gd-notices-heading">
          <Heading level={2} role="heading-1" id="gd-notices-heading">
            {c.home.noticesHeading}
          </Heading>
          <ul className="gd-notices">
            {c.notices.map((notice) => (
              <li key={notice.title}>
                <Notice variant={notice.kind} title={notice.title}>
                  <Text as="span" role="supporting" tone="secondary" className="gd-notice__date">
                    {notice.date}
                  </Text>
                  {notice.body}
                </Notice>
              </li>
            ))}
          </ul>
          <Link href="#" variant="standalone">
            {c.home.allNotices}
          </Link>
        </section>

        <aside className="gd-aside gd-stack" aria-labelledby="gd-help-heading">
          <Heading level={2} role="heading-3" id="gd-help-heading">
            {c.home.helpHeading}
          </Heading>
          <Text role="supporting" tone="secondary">
            {c.home.helpBody}
          </Text>
          <div>
            <Text role="label">{c.home.helpPhone}</Text>
            <Text role="supporting" tone="muted">
              {c.home.helpHours}
            </Text>
          </div>
        </aside>
      </div>
    </div>
  );
}

function ServicesPage({ c, go }: { c: Content; go: (p: Page) => void }) {
  return (
    <div className="gd-stack gd-stack--loose">
      <div className="gd-stack">
        <Breadcrumbs
          items={[{ label: c.guide.breadcrumbHome, href: PATHS.home }, { label: c.nav.services }]}
        />
        <Heading level={1} role="display-3">
          {c.nav.services}
        </Heading>
        <Text role="large" tone="secondary">
          {c.home.servicesIntro}
        </Text>
      </div>
      <ServiceGrid c={c} go={go} />
    </div>
  );
}

function GuidePage({ c, go }: { c: Content; go: (p: Page) => void }) {
  return (
    <div className="gd-split">
      <article className="gd-stack gd-stack--loose">
        <div className="gd-stack">
          <Breadcrumbs
            items={[
              { label: c.guide.breadcrumbHome, href: PATHS.home },
              { label: c.guide.breadcrumbServices, href: PATHS.services },
              { label: c.guide.title },
            ]}
          />
          <Heading level={1} role="display-3">
            {c.guide.title}
          </Heading>
          <Text role="large" tone="secondary">
            {c.guide.summary}
          </Text>
        </div>

        <Notice variant="warning" title={c.guide.beforeHeading}>
          {c.guide.warning}
        </Notice>

        <section className="gd-stack" aria-labelledby="gd-before-heading">
          <Heading level={2} role="heading-1" id="gd-before-heading">
            {c.guide.beforeHeading}
          </Heading>
          <ul className="gd-stack" style={{ gap: "var(--rata-space-2)", paddingInlineStart: "var(--rata-space-5)" }}>
            {c.guide.before.map((item) => (
              <li key={item}>
                <Text as="span" tone="secondary">
                  {item}
                </Text>
              </li>
            ))}
          </ul>
        </section>

        <section className="gd-stack" aria-labelledby="gd-steps-heading">
          <Heading level={2} role="heading-1" id="gd-steps-heading">
            {c.guide.stepsHeading}
          </Heading>
          <ol className="gd-steps">
            {c.guide.steps.map((step) => (
              <li key={step.title} className="gd-step">
                <span className="gd-step__number" aria-hidden="true" />
                <div className="gd-stack" style={{ gap: "var(--rata-space-1)" }}>
                  <Heading level={3} role="heading-3">
                    {step.title}
                  </Heading>
                  <Text tone="secondary">{step.body}</Text>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="gd-stack" aria-labelledby="gd-fee-heading">
          <Heading level={2} role="heading-1" id="gd-fee-heading">
            {c.guide.feeHeading}
          </Heading>
          <Table
            caption={c.guide.feeCaption}
            columns={[
              { key: "item", header: c.guide.feeColumns.item, rowHeader: true },
              { key: "fee", header: c.guide.feeColumns.fee, align: "end" },
            ]}
            rows={c.guide.feeRows}
            getRowKey={(row) => row.item}
          />
        </section>

        <div className="gd-hero__actions">
          <Button variant="primary" size="lg">
            {c.home.primaryAction}
          </Button>
          <Button variant="tertiary" size="lg" onClick={() => go("services")}>
            {c.guide.breadcrumbServices}
          </Button>
        </div>
      </article>

      <aside className="gd-aside gd-stack" aria-labelledby="gd-guide-help">
        <Heading level={2} role="heading-3" id="gd-guide-help">
          {c.home.helpHeading}
        </Heading>
        <Text role="supporting" tone="secondary">
          {c.home.helpBody}
        </Text>
        <div>
          <Text role="label">{c.home.helpPhone}</Text>
          <Text role="supporting" tone="muted">
            {c.home.helpHours}
          </Text>
        </div>
      </aside>
    </div>
  );
}

/* ──────────────────────────────────────────────────────────────────────
 * App
 * ────────────────────────────────────────────────────────────────────── */

export function App() {
  const [lang, setLang] = useState<Lang>(() => langFromSearch(window.location.search));
  const [page, setPage] = useState<Page>(() => pageFromPath(window.location.pathname));

  // The whole point of the :lang() leading correction is that it keys off the
  // same attribute a screen reader switches voice on, so set it for real
  // rather than tracking language only in React state.
  useEffect(() => {
    const entry = LANGS.find((l) => l.code === lang)!;
    document.documentElement.lang = entry.htmlLang;
  }, [lang]);

  useEffect(() => {
    const onPop = () => {
      setPage(pageFromPath(window.location.pathname));
      setLang(langFromSearch(window.location.search));
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const changeLang = (next: Lang) => {
    // Replace rather than push: switching language is not a navigation, and
    // Back should return to the previous page, not to the previous language.
    window.history.replaceState({}, "", urlFor(page, next));
    setLang(next);
  };

  const go = (next: Page) => {
    window.history.pushState({}, "", urlFor(next, lang));
    setPage(next);
    // A single-page navigation does not move focus on its own, so a keyboard
    // or screen-reader user would stay where they were in the old page.
    document.getElementById("gd-main")?.focus();
  };

  const c = CONTENT[lang];

  return (
    <div className="gd-shell">
      <a className="gd-skip" href="#gd-main">
        {c.skipToContent}
      </a>

      <div className="gd-prototype">
        <div className="gd-width">
          <Text as="span" role="supporting">
            {c.prototypeBanner}
          </Text>
        </div>
      </div>

      <Masthead c={c} lang={lang} onLang={changeLang} />
      <NavBar c={c} page={page} go={go} />

      <main className="gd-main" id="gd-main" tabIndex={-1}>
        <div className="gd-width">
          {page === "home" && <HomePage c={c} go={go} />}
          {page === "services" && <ServicesPage c={c} go={go} />}
          {page === "guide" && <GuidePage c={c} go={go} />}
        </div>
      </main>

      <Footer c={c} />
    </div>
  );
}
