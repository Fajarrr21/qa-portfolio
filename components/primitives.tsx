import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { ReactNode } from 'react';

/** Wadah konten dengan max-width 1100px + gutter 16px. */
export function Container({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={`container-page ${className}`}>{children}</div>;
}

/** Kepala section: label field (mono, opsional bernomor) + judul + deskripsi opsional. */
export function SectionHeading({
  eyebrow,
  index,
  title,
  description,
  id,
}: {
  eyebrow?: string;
  /** Nomor bagian ala laporan, mis. "02". */
  index?: string;
  title: string;
  description?: string;
  id?: string;
}) {
  return (
    <div id={id} className="max-w-2xl scroll-mt-24">
      {eyebrow && (
        <p className="mb-2 font-mono text-sm text-accent">
          {index && <span className="text-muted">{index} / </span>}
          {eyebrow}
        </p>
      )}
      <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h2>
      {description && <p className="mt-3 text-muted">{description}</p>}
    </div>
  );
}

/** Chip kecil (tag / nama tool). */
export function Chip({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-sm border border-border bg-surface px-2 py-0.5 font-mono text-xs text-muted">
      {children}
    </span>
  );
}

/** Link internal. Tanpa panah: panah hanya untuk link keluar situs (DESIGN.md). */
export function ArrowLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      className="text-sm font-medium text-accent underline decoration-border underline-offset-4 transition-colors hover:text-accent-hover hover:decoration-current"
    >
      {children}
    </Link>
  );
}

/** Link eksternal dengan panah keluar (aria + rel aman). */
export function ExternalLink({
  href,
  children,
  className = '',
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`group inline-flex items-center gap-1 text-sm font-medium transition-colors ${className}`}
    >
      {children}
      <ArrowUpRight
        size={16}
        className="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      />
    </a>
  );
}

type ButtonVariant = 'primary' | 'secondary';

const buttonBase =
  'inline-flex items-center justify-center gap-2 rounded border px-4 py-2.5 text-sm font-medium transition-colors duration-150';
const buttonVariants: Record<ButtonVariant, string> = {
  primary: 'border-accent bg-accent text-accent-fg hover:bg-accent-hover',
  secondary: 'border-border bg-surface text-text hover:border-accent hover:text-accent',
};

/** Tombol berbasis Link internal. */
export function ButtonLink({
  href,
  variant = 'primary',
  children,
}: {
  href: string;
  variant?: ButtonVariant;
  children: ReactNode;
}) {
  return (
    <Link href={href} className={`${buttonBase} ${buttonVariants[variant]}`}>
      {children}
    </Link>
  );
}

/** Tombol berbasis anchor eksternal. */
export function ButtonExternal({
  href,
  variant = 'secondary',
  children,
}: {
  href: string;
  variant?: ButtonVariant;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${buttonBase} ${buttonVariants[variant]}`}
    >
      {children}
    </a>
  );
}
