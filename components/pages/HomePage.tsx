import Link from 'next/link';
import { Github, Linkedin, Mail, Download } from 'lucide-react';
import { site } from '@/content/site';
import { asset } from '@/lib/basePath';
import { ui } from '@/content/ui';
import { bugs } from '@/content/bugs';
import { getProjects } from '@/lib/projects';
import { type Locale, localePath, t } from '@/lib/i18n';
import {
  Container,
  SectionHeading,
  ButtonLink,
  ButtonExternal,
  ArrowLink,
} from '@/components/primitives';
import { ProjectCard } from '@/components/ProjectCard';
import { SeverityBadge } from '@/components/case-study/BugList';

// Bug registry sudah terurut dari severity tertinggi, dan isinya hanya
// ParaBank + latihan (bukan produk kantor), jadi aman tampil di hero.
const TOP_FINDINGS = bugs.slice(0, 3);

export function HomePage({ lang }: { lang: Locale }) {
  const [lead, ...rest] = getProjects();
  const bugPage = localePath('/work/bug-hunting', lang);

  return (
    <>
      {/* 1. Hero: identitas di kiri, bukti kerja asli di kanan (titik fokus). */}
      <section className="section">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1.15fr_1fr] lg:items-center">
            <div>
              <p className="font-mono text-sm text-accent">{site.role}</p>
              <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl">
                {site.name}
              </h1>
              <p className="mt-5 max-w-xl text-xl text-text sm:text-2xl">
                {t(site.tagline, lang)}
              </p>
              <p className="mt-2 font-mono text-sm text-muted">{site.subline}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink href={`${localePath('/', lang)}#work`}>
                  {t(ui.home.heroCta, lang)}
                </ButtonLink>
                {/* Unduh CV adalah aksi nomor satu recruiter. Berkasnya mengikuti bahasa halaman. */}
                <a
                  href={asset(site.resume[lang])}
                  download
                  className="inline-flex items-center justify-center gap-2 rounded border border-border bg-surface px-4 py-2.5 text-sm font-medium text-text transition-colors duration-150 hover:border-accent hover:text-accent"
                >
                  <Download size={16} aria-hidden />
                  {t(ui.home.downloadCv, lang)}
                </a>
              </div>

              <dl className="mt-10 grid grid-cols-2 gap-x-8 gap-y-5 border-t border-border pt-6 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
                {site.stats.map((stat) => {
                  const label = t(stat.label, lang);
                  return (
                    <div key={label} className="flex flex-col-reverse justify-end">
                      <dt className="mt-1 text-sm text-muted">{label}</dt>
                      <dd className="font-mono text-2xl font-semibold text-accent">{stat.value}</dd>
                    </div>
                  );
                })}
              </dl>
            </div>

            <div className="rounded-sm border border-border bg-surface">
              <h2 className="border-b border-border px-5 py-3 font-mono text-sm text-muted">
                {t(ui.home.findingsTitle, lang)}
              </h2>
              <ul>
                {TOP_FINDINGS.map((bug) => (
                  <li key={bug.id} className="border-b border-border last:border-b-0">
                    <Link
                      href={`${bugPage}#${bug.id}`}
                      className="group block px-5 py-4 transition-colors hover:bg-bg"
                    >
                      <span className="flex items-center gap-3">
                        <span className="font-mono text-xs text-muted">{bug.id}</span>
                        <SeverityBadge severity={bug.severity} />
                      </span>
                      <span className="mt-2 block font-medium transition-colors group-hover:text-accent">
                        {t(bug.title, lang)}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="border-t border-border px-5 py-3">
                <ArrowLink href={bugPage}>
                  {t(ui.home.findingsAll, lang).replace('{n}', String(bugs.length))}
                </ArrowLink>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 2. What I do: isinya daftar teks, jadi bentuknya tabel, bukan kartu. */}
      <section className="section border-t border-border bg-surface">
        <Container>
          <SectionHeading
            index="01"
            eyebrow={t(ui.home.whatIDoEyebrow, lang)}
            title={t(ui.home.whatIDoTitle, lang)}
          />
          <dl className="mt-10 border-b border-border">
            {site.skills.map((card) => {
              const title = t(card.title, lang);
              return (
                <div
                  key={title}
                  className="grid gap-2 border-t border-border py-5 sm:grid-cols-[220px_1fr] sm:gap-8"
                >
                  <dt className="font-semibold">{title}</dt>
                  <dd>
                    <ul className="grid gap-x-8 gap-y-1.5 text-muted sm:grid-cols-2">
                      {card.items.map((item) => {
                        const text = t(item, lang);
                        return <li key={text}>{text}</li>;
                      })}
                    </ul>
                  </dd>
                </div>
              );
            })}
          </dl>
        </Container>
      </section>

      {/* 3. Semua project. Yang pertama (order terkecil) tampil besar. */}
      <section className="section">
        <Container>
          <SectionHeading
            id="work"
            index="02"
            eyebrow={t(ui.home.featuredEyebrow, lang)}
            title={t(ui.home.featuredTitle, lang)}
          />
          {lead && (
            <div className="mt-10">
              <ProjectCard project={lead} lang={lang} large />
            </div>
          )}
          <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {rest.map((project) => (
              <ProjectCard key={project.slug} project={project} lang={lang} />
            ))}
          </div>
        </Container>
      </section>

      {/* 4. Penutup: pengalaman + kontak dalam satu blok dua kolom. */}
      <section className="border-t border-border bg-surface py-16 sm:py-20">
        <Container>
          <div className="grid gap-12 md:grid-cols-2">
            <div>
              <p className="font-mono text-sm text-muted">
                <span>03 / </span>
                <span className="text-accent">{t(ui.about.experienceEyebrow, lang)}</span>
              </p>
              <h2 className="mt-3 text-xl font-semibold">{t(site.experience.role, lang)}</h2>
              <p className="mt-1 font-mono text-sm text-accent">
                {site.experience.org}, {t(site.experience.period, lang)}
              </p>
              <p className="mt-3 text-muted">{t(site.experience.context, lang)}</p>
              <div className="mt-4">
                <ArrowLink href={`${localePath('/about', lang)}#experience`}>
                  {t(ui.home.viewExperience, lang)}
                </ArrowLink>
              </div>
            </div>
            <div className="md:border-l md:border-border md:pl-12">
              <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                {t(ui.home.ctaTitle, lang)}
              </h2>
              <p className="mt-2 text-lg text-muted">{t(ui.home.ctaSubtitle, lang)}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <ButtonExternal href={site.links.linkedin} variant="primary">
                  <Linkedin size={16} aria-hidden />
                  LinkedIn
                </ButtonExternal>
                <ButtonExternal href={site.links.github}>
                  <Github size={16} aria-hidden />
                  GitHub
                </ButtonExternal>
                <a
                  href={`mailto:${site.links.email}`}
                  className="inline-flex items-center justify-center gap-2 rounded border border-border bg-bg px-4 py-2.5 text-sm font-medium text-text transition-colors duration-150 hover:border-accent hover:text-accent"
                >
                  <Mail size={16} aria-hidden />
                  Email
                </a>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
