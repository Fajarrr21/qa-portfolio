import Link from 'next/link';
import { ArrowUpRight, Lock } from 'lucide-react';
import type { Project } from '@/lib/types';
import { ui } from '@/content/ui';
import { type Locale, localePath, t } from '@/lib/i18n';

export function ProjectCard({
  project,
  lang,
  large = false,
}: {
  project: Project;
  lang: Locale;
  /** Kartu utama di Home: judul lebih besar dan semua metrik tampil. */
  large?: boolean;
}) {
  const href = localePath(`/work/${project.slug}`, lang);
  const github = project.links.find((l) => l.label === 'GitHub');
  const isProfessional = project.label === 'Professional work';
  const metrics = large ? project.metrics : project.metrics.slice(0, 3);

  return (
    <article
      className={`group relative flex h-full flex-col rounded-sm border border-border bg-surface transition-colors duration-150 hover:border-accent ${
        large ? 'p-6 sm:p-8' : 'p-6'
      }`}
    >
      <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted">
        {isProfessional && <Lock size={12} aria-hidden />}
        {isProfessional && project.professionalOrg
          ? `${t(ui.project.professional, lang)}, ${project.professionalOrg}`
          : t(isProfessional ? ui.project.professional : ui.project.personal, lang)}
      </span>

      <h3
        className={`mt-3 font-semibold tracking-tight ${large ? 'text-2xl sm:text-3xl' : 'text-lg'}`}
      >
        <Link href={href} className="transition-colors group-hover:text-accent">
          <span className="absolute inset-0" aria-hidden />
          {t(project.title, lang)}
        </Link>
      </h3>
      <p className={`mt-1 text-muted ${large ? 'max-w-2xl' : 'text-sm'}`}>
        {t(project.subtitle, lang)}
      </p>

      {metrics.length > 0 && (
        <dl
          className={`mt-5 grid gap-x-6 gap-y-3 ${large ? 'grid-cols-2 sm:grid-cols-4' : 'grid-cols-1'}`}
        >
          {metrics.map((m, i) => {
            const label = t(m.label, lang);
            return (
              <div key={i} className={large ? 'flex flex-col-reverse' : 'flex flex-row-reverse items-baseline justify-end gap-2'}>
                <dt className="text-sm text-muted">{label}</dt>
                <dd
                  className={`font-mono font-semibold text-accent ${large ? 'text-2xl' : 'text-sm'}`}
                >
                  {m.value}
                </dd>
              </div>
            );
          })}
        </dl>
      )}

      <div className="relative mt-auto flex items-center gap-4 pt-6">
        <span className="text-sm font-medium text-accent">{t(ui.project.viewCaseStudy, lang)}</span>
        {github && (
          <a
            href={github.href}
            target="_blank"
            rel="noopener noreferrer"
            className="relative z-10 inline-flex items-center gap-1 text-sm font-medium text-muted transition-colors hover:text-text"
          >
            GitHub
            <ArrowUpRight size={15} aria-hidden />
          </a>
        )}
      </div>
    </article>
  );
}
